package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

var errMissingAPIKey = errors.New("missing PERFECT_API_KEY environment variable")

type perfectResponse struct {
	ResultImage string `json:"result_image"`
}

type perfectTryOnService struct {
	httpClient *http.Client
	config     config
}

func newPerfectTryOnService(cfg config) *perfectTryOnService {
	return &perfectTryOnService{
		httpClient: &http.Client{Timeout: 90 * time.Second},
		config:     cfg,
	}
}

func (s *perfectTryOnService) TryOn(ctx context.Context, personUpload, garmentUpload *fileUpload, category string) (string, error) {
	if s.config.PerfectAPIKey == "" {
		return "", errMissingAPIKey
	}

	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)

	if err := s.attachFile(writer, personUpload); err != nil {
		return "", err
	}

	if err := s.attachFile(writer, garmentUpload); err != nil {
		return "", err
	}

	if category != "" {
		if err := writer.WriteField("category", category); err != nil {
			return "", fmt.Errorf("failed to attach category field: %v", err)
		}
	}

	if err := writer.Close(); err != nil {
		return "", errors.New("failed to build perfect corp request")
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, s.config.PerfectAPIURL, body)
	if err != nil {
		return "", errors.New("failed to create upstream request")
	}

	req.Header.Set("Authorization", "Bearer "+s.config.PerfectAPIKey)
	req.Header.Set("Content-Type", writer.FormDataContentType())

	resp, err := s.httpClient.Do(req)
	if err != nil {
		return "", errors.New("failed to request Perfect Corp API")
	}
	defer resp.Body.Close()

	responseBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", errors.New("failed to read Perfect Corp response")
	}

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		message := strings.TrimSpace(string(responseBody))
		if message == "" {
			message = "Perfect Corp API returned an error"
		}

		return "", fmt.Errorf("upstream try-on failed: %s", message)
	}

	var result perfectResponse
	if err := json.Unmarshal(responseBody, &result); err != nil {
		return "", errors.New("failed to decode Perfect Corp response")
	}

	if strings.TrimSpace(result.ResultImage) == "" {
		return "", errors.New("Perfect Corp response did not contain result_image")
	}

	return result.ResultImage, nil
}

func (s *perfectTryOnService) attachFile(writer *multipart.Writer, upload *fileUpload) error {
	file, err := os.Open(upload.Path)
	if err != nil {
		return fmt.Errorf("failed to open temp file for %s", upload.FieldName)
	}
	defer file.Close()

	part, err := writer.CreateFormFile(upload.FieldName, sanitizeFileName(upload.FileName, upload.Path))
	if err != nil {
		return fmt.Errorf("failed to attach %s", upload.FieldName)
	}

	if _, err := io.Copy(part, file); err != nil {
		return fmt.Errorf("failed to stream %s", upload.FieldName)
	}

	return nil
}

func sanitizeFileName(originalName, tempPath string) string {
	fileName := filepath.Base(strings.TrimSpace(originalName))
	if fileName != "" && fileName != "." {
		return fileName
	}

	return filepath.Base(tempPath)
}
