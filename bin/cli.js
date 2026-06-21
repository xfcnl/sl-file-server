#!/usr/bin/env node

const path = require('path');
const fs = require('fs');
const { Command } = require('commander');
const { scan } = require('../lib/scanner');
const { generate } = require('../lib/generator');
const { startPreviewServer } = require('../lib/live');

const program = new Command();

program
  .name('sl-file-server')
  .description('Generate a static HTML file browser for the current directory')
  .version(require('../package.json').version)
  .option('--sl', 'Static mode: generate HTML only, no preview server')
  .option('--point <port>', 'Preview server port', (v) => parseInt(v, 10), 8080)
  .option('--ignore <list>', 'Comma-separated patterns to ignore', 'node_modules,.git')
  .option('--output <file>', 'Output HTML filename', 'index.html')
  .option('--depth <number>', 'Scan depth limit (default: infinite)', (v) => parseInt(v, 10), Infinity)
  .option('--base <url>', 'Base URL for sub-path deployment', '/')
  .helpOption('-h, --help', 'Show help');

program.parse(process.argv);
const opts = program.opts();

const cwd = process.cwd();
const ignoreList = opts.ignore.split(',').map(s => s.trim()).filter(Boolean);
const depth = Number.isNaN(opts.depth) ? Infinity : opts.depth;
const output = opts.output;

function doGenerate() {
  console.log('[sl-file-server] Scanning directory...');
  const treeData = scan(cwd, ignoreList, depth);
  console.log('[sl-file-server] Found ' + countItems(treeData) + ' files/directories');

  const pages = generate(treeData, { baseUrl: opts.base });
  var written = 0;
  for (var i = 0; i < pages.length; i++) {
    var page = pages[i];
    var filePath;
    if (page.path === '') {
      filePath = path.resolve(cwd, output);
    } else {
      filePath = path.resolve(cwd, page.path, output);
      var dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    }
    fs.writeFileSync(filePath, page.html, 'utf-8');
    written++;
  }
  console.log('[sl-file-server] Generated ' + written + ' pages');
  return written;
}

function countItems(node) {
  if (!node || !node.children) return 0;
  let count = node.children.length;
  for (const child of node.children) {
    if (child.type === 'directory') {
      count += countItems(child);
    }
  }
  return count;
}

doGenerate();

if (opts.sl) {
  process.exit(0);
} else {
  startPreviewServer(cwd, opts.point, output);
}
