# sl-file-server

[English](README.md) | 中文

为任意目录生成可浏览的静态 HTML 页面，自带预览服务器。每个子目录都会生成独立的 `index.html`，零 JavaScript，开箱即用。

```
$ sl-file-server
[sl-file-server] Generated 6 pages
[sl-file-server] Preview server started
[sl-file-server] Address: http://localhost:8080
```

## 安装

```bash
npm install -g sl-file-server
```

## 使用

```bash
# 生成 HTML + 启动预览服务器（默认端口 8080）
sl-file-server

# 只生成 HTML，不启动服务器
sl-file-server --sl

# 自定义端口
sl-file-server --point 3000

# 自定义输出文件名 + 忽略更多目录
sl-file-server --output files.html --ignore "node_modules,.git,dist"

# 子路径部署（如 https://example.com/my-app/）
sl-file-server --base /my-app/
```

## 选项

| 选项 | 默认值 | 描述 |
|------|--------|------|
| `--sl` | — | 静态模式：只生成 HTML，不启动预览服务器 |
| `--point <port>` | `8080` | 预览服务器端口 |
| `--ignore <list>` | `node_modules,.git` | 忽略的文件/目录模式，逗号分隔 |
| `--output <file>` | `index.html` | 输出的 HTML 文件名 |
| `--depth <number>` | 无限 | 扫描深度限制 |
| `--base <url>` | `/` | 基础 URL 前缀，用于子路径部署 |
| `-h, --help` | — | 显示帮助信息 |

## 功能

- http-server 风格的目录列表
- 每个子目录生成独立的 `index.html`，带完整 CSS
- 面包屑导航 + 返回上级链接
- 文件大小自动格式化（KB/MB/GB）
- 修改时间列（`DD-Mon-YYYY HH:mm` 格式）
- 文件类型图标（按扩展名自动匹配）
- 暗色模式（跟随系统偏好）

## 许可

Apache 2.0
