package main

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

const defaultPerfectAPIURL = "https://api.perfectcorp.com/tryon"

type config struct {
	Port          string
	PerfectAPIKey string
	PerfectAPIURL string
	PublicBaseURL string
}

type fileUpload struct {
	FieldName string
	FileName  string
	Path      string
	Header    *multipart.FileHeader
}

type apiResponse struct {
	Code    int         `json:"code"`
	Data    interface{} `json:"data,omitempty"`
	Message string      `json:"message"`
}

func main() {
	loadDotEnv(".env")
	cfg := loadConfig()
	tryOnService := newPerfectTryOnService(cfg)
	mux := http.NewServeMux()

	mux.Handle("/public/", http.StripPrefix("/public/", http.FileServer(http.Dir("./public"))))
	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, apiResponse{
			Code:    0,
			Data:    map[string]string{"status": "ok"},
			Message: "success",
		})
	})
	mux.HandleFunc("/api/tryon", func(w http.ResponseWriter, r *http.Request) {
		handleTryOn(w, r, tryOnService)
	})

	server := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           withCORS(loggingMiddleware(mux)),
		ReadHeaderTimeout: 10 * time.Second,
	}

	log.Printf("try-on backend listening on http://localhost:%s", cfg.Port)
	log.Fatal(server.ListenAndServe())
}

func loadConfig() config {
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "8080"
	}

	perfectAPIURL := strings.TrimSpace(os.Getenv("PERFECT_API_URL"))
	if perfectAPIURL == "" {
		perfectAPIURL = defaultPerfectAPIURL
	}

	publicBaseURL := strings.TrimSpace(os.Getenv("PUBLIC_BASE_URL"))
	if publicBaseURL == "" {
		publicBaseURL = fmt.Sprintf("http://localhost:%s", port)
	}

	return config{
		Port:          port,
		PerfectAPIKey: strings.TrimSpace(os.Getenv("PERFECT_API_KEY")),
		PerfectAPIURL: perfectAPIURL,
		PublicBaseURL: publicBaseURL,
	}
}

func handleTryOn(w http.ResponseWriter, r *http.Request, service *perfectTryOnService) {
	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, apiResponse{Code: 1, Message: "method not allowed"})
		return
	}

	if err := r.ParseMultipartForm(32 << 20); err != nil {
		writeJSON(w, http.StatusBadRequest, apiResponse{Code: 1, Message: "invalid multipart form"})
		return
	}

	personUpload, err := persistUploadedFile(r, "person_image")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiResponse{Code: 1, Message: err.Error()})
		return
	}
	defer os.Remove(personUpload.Path)

	garmentUpload, err := persistUploadedFile(r, "garment_image")
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiResponse{Code: 1, Message: err.Error()})
		return
	}
	defer os.Remove(garmentUpload.Path)

	category := strings.TrimSpace(r.FormValue("category"))
	if category == "" {
		category = "full_body" // default category
	}

	resultImageURL, err := service.TryOn(r.Context(), personUpload, garmentUpload, category)
	if err != nil {
		statusCode := http.StatusBadGateway
		if errors.Is(err, errMissingAPIKey) {
			statusCode = http.StatusInternalServerError
		}

		writeJSON(w, statusCode, apiResponse{Code: 1, Message: err.Error()})
		return
	}

	writeJSON(w, http.StatusOK, apiResponse{
		Code: 0,
		Data: map[string]string{
			"imageUrl": resultImageURL,
		},
		Message: "success",
	})
}

func persistUploadedFile(r *http.Request, fieldName string) (*fileUpload, error) {
	file, header, err := r.FormFile(fieldName)
	if err != nil {
		return nil, fmt.Errorf("missing file field: %s", fieldName)
	}
	defer file.Close()

	ext := filepath.Ext(header.Filename)
	if ext == "" {
		ext = ".bin"
	}

	tempFile, err := os.CreateTemp("", fieldName+"-*"+ext)
	if err != nil {
		return nil, errors.New("failed to create temp file")
	}
	defer tempFile.Close()

	if _, err = io.Copy(tempFile, file); err != nil {
		return nil, errors.New("failed to persist upload")
	}

	return &fileUpload{
		FieldName: fieldName,
		FileName:  header.Filename,
		Path:      tempFile.Name(),
		Header:    header,
	}, nil
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func loggingMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		log.Printf("%s %s", r.Method, r.URL.Path)
		next.ServeHTTP(w, r)
	})
}

func writeJSON(w http.ResponseWriter, statusCode int, payload apiResponse) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(statusCode)
	_ = json.NewEncoder(w).Encode(payload)
}

func loadDotEnv(filePath string) {
	file, err := os.Open(filePath)
	if err != nil {
		return
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}

		parts := strings.SplitN(line, "=", 2)
		if len(parts) != 2 {
			continue
		}

		key := strings.TrimSpace(parts[0])
		value := strings.TrimSpace(parts[1])
		if key == "" {
			continue
		}

		if _, exists := os.LookupEnv(key); !exists {
			_ = os.Setenv(key, value)
		}
	}
}
