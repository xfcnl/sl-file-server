# sl-file-server

[中文](README-zh-CN.md) | English

Generate a static HTML file browser for any directory with a preview server. Every subdirectory gets its own `index.html` — zero JavaScript, works out of the box.

```
$ sl-file-server
[sl-file-server] Generated 6 pages
[sl-file-server] Preview server started
[sl-file-server] Address: http://localhost:8080
```

## Install

```bash
npm install -g sl-file-server
```

## Usage

```bash
# Generate HTML + start preview server (default port 8080)
sl-file-server

# Generate HTML only, no server
sl-file-server --sl

# Custom port
sl-file-server --point 3000

# Custom output name + extra ignore patterns
sl-file-server --output files.html --ignore "node_modules,.git,dist"

# Sub-path deployment (e.g. https://example.com/my-app/)
sl-file-server --base /my-app/
```

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `--sl` | — | Static mode: generate HTML only, no server |
| `--point <port>` | `8080` | Preview server port |
| `--ignore <list>` | `node_modules,.git` | Comma-separated patterns to ignore |
| `--output <file>` | `index.html` | Output HTML filename |
| `--depth <number>` | infinite | Scan depth limit |
| `--base <url>` | `/` | Base URL for sub-path deployment |
| `-h, --help` | — | Show help |

## Features

- http-server style directory listing
- Each subdirectory gets its own `index.html` with full CSS
- Breadcrumb navigation + Parent Directory link
- Auto-formatted file sizes (KB/MB/GB)
- Last modified column (`DD-Mon-YYYY HH:mm`)
- File-type icons by extension
- Dark mode (follows system preference)

## License

Apache 2.0
