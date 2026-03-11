# AI 试衣间示例项目

该仓库包含一个前后端分离的 AI 试穿 Demo：

- frontend：基于 uni-app Vue3 的前端工程，可在 HBuilderX 中作为独立项目打开。
- backend：基于 Go 标准库实现的轻量 REST API，负责接收图片、转发到玩美移动试穿接口，并统一返回前端需要的格式。

## 项目结构

```text
perfect-tryon-demo/
├─ frontend/
│  ├─ App.vue
│  ├─ main.js
│  ├─ manifest.json
│  ├─ pages.json
│  ├─ package.json
│  ├─ services/
│  │  └─ tryon.js
│  ├─ utils/
│  │  ├─ config.js
│  │  └─ request.js
│  └─ pages/
│     └─ index/
│        └─ index.vue
├─ backend/
│  ├─ .env.example
│  ├─ go.mod
│  ├─ main.go
│  ├─ tryon_service.go
│  └─ public/
│     └─ garments/
│        ├─ city-jacket.svg
│        ├─ classic-shirt.svg
│        ├─ linen-dress.svg
│        └─ sport-set.svg
└─ README.md
```

## 前端说明

1. 用 HBuilderX 打开 frontend 目录。
2. 执行 npm install 安装 axios。
3. 如后端地址不是 http://localhost:8080，请修改 frontend/utils/config.js 中的 API_BASE_URL。
4. 运行到 H5、App 或微信小程序即可。

页面能力包括：

- 上传用户全身照。
- 选择后端提供的预设服装，或上传自定义服装图。
- 调用后端 /api/tryon 接口生成试穿图。
- 展示结果图，并在 H5 下载或在 App/小程序中保存到相册。

## 后端说明

1. 进入 backend 目录。
2. 复制 .env.example 为 .env，或直接在系统环境变量中设置以下值：

```bash
PORT=8080
PERFECT_API_KEY=你的玩美移动API密钥
PERFECT_API_URL=https://api.perfectcorp.com/tryon
PUBLIC_BASE_URL=http://localhost:8080
```

3. 运行 Go 服务：

```bash
go run .
```

后端提供：

- POST /api/tryon：接收 multipart/form-data，字段名为 person_image 和 garment_image。
- GET /api/health：健康检查。
- GET /public/garments/*：预设服装资源。

统一返回格式为：

```json
{
  "code": 0,
  "data": {
    "imageUrl": "https://example.com/output.png"
  },
  "message": "success"
}
```

## 部署建议

1. 本地联调时，先启动 backend，再运行 frontend。
2. 部署到线上时，将 backend 部署到可被 H5/小程序访问的 HTTPS 域名。
3. 将 frontend/utils/config.js 中的 API_BASE_URL 改成线上后端地址。
4. 如果微信小程序要请求线上接口，需要在小程序后台配置合法 request 域名和 download 域名。

## 说明

- backend 当前按你提供的玩美移动接口格式进行转发，请将真实参数要求与你的官方文档核对后再上线。
- backend 的 PERFECT_API_KEY 从环境变量读取，没有硬编码在代码中。
- 预设服装资源是示例素材，实际使用时建议替换为真实服装图。