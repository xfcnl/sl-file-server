const path = require('path');
const { exec } = require('child_process');
const http = require('http');
const express = require('express');

function openBrowser(url) {
  const cmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${cmd} ${url}`, () => {});
}

function startPreviewServer(cwd, port, output) {
  const app = express();
  app.use(express.static(cwd, { index: output }));

  const server = http.createServer(app);

  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log('[sl-file-server] Preview server started');
    console.log('[sl-file-server] Address: ' + url);
    console.log('[sl-file-server] Press Ctrl+C to stop');
    openBrowser(url);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error('[sl-file-server] Port ' + port + ' is already in use, use --point to specify another port');
    } else {
      console.error('[sl-file-server] Failed to start:', err.message);
    }
    process.exit(1);
  });

  return server;
}

module.exports = { startPreviewServer };
