function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getFileIcon(ext) {
  var m = {
    '.jpg':1,'.jpeg':1,'.png':1,'.gif':1,'.svg':1,'.webp':1,'.bmp':1,'.ico':1,
    '.js':1,'.ts':1,'.jsx':1,'.tsx':1,'.py':1,'.java':1,'.c':1,'.cpp':1,'.cs':1,'.go':1,'.rs':1,'.rb':1,'.php':1,'.swift':1,'.kt':1,'.vue':1,'.svelte':1,
    '.zip':1,'.tar':1,'.gz':1,'.rar':1,'.7z':1,'.bz2':1,'.xz':1,'.tgz':1,
    '.txt':1,'.md':1,'.pdf':1,'.doc':1,'.docx':1,'.xls':1,'.xlsx':1,'.csv':1,'.json':1,'.xml':1
  };
  if (!m[ext]) return '&#x1f4c4;';
  if ({'.jpg':1,'.jpeg':1,'.png':1,'.gif':1,'.svg':1,'.webp':1,'.bmp':1,'.ico':1}[ext]) return '&#x1f5bc;';
  if ({'.zip':1,'.tar':1,'.gz':1,'.rar':1,'.7z':1,'.bz2':1,'.xz':1,'.tgz':1}[ext]) return '&#x1f4e6;';
  if ({'.mp3':1,'.wav':1,'.flac':1,'.aac':1,'.ogg':1}[ext]) return '&#x1f3b5;';
  if ({'.mp4':1,'.avi':1,'.mkv':1,'.mov':1,'.wmv':1,'.flv':1,'.webm':1}[ext]) return '&#x1f3ac;';
  if ({'.txt':1,'.md':1,'.pdf':1,'.doc':1,'.docx':1,'.xls':1,'.xlsx':1,'.csv':1,'.json':1,'.xml':1}[ext]) return '&#x1f4dd;';
  return '&lt;/&gt;';
}

function formatSize(bytes) {
  if (bytes === 0) return '0B';
  var u = ['B','KB','MB','GB','TB'];
  var i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), u.length - 1);
  return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + u[i];
}

function formatDate(iso) {
  try {
    var d = new Date(iso);
    var m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var p = function(n) { return n < 10 ? '0' + n : '' + n; };
    return p(d.getDate()) + '-' + m[d.getMonth()] + '-' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  } catch(e) {
    return iso;
  }
}

var STYLE = 'body{font-family:Consolas,"Liberation Mono","Courier New",monospace;margin:0;padding:16px 24px;background:#fff;color:#000}'
  + 'h1{font-size:20px;font-weight:600;margin:0 0 16px 0;padding-bottom:8px;border-bottom:1px solid #c0c0c0}'
  + 'table{width:100%;border-collapse:collapse;font-size:14px}'
  + 'th{text-align:left;font-weight:600;padding:4px 8px;border-bottom:1px solid #c0c0c0;white-space:nowrap}'
  + 'td{padding:4px 8px;border:none;white-space:nowrap}'
  + 'tr:hover td{background:#f0f0f0}'
  + 'a{color:#00c;text-decoration:none}'
  + 'a:hover{text-decoration:underline}'
  + '.col-icon{width:20px;text-align:center;padding-right:0}'
  + '.col-icon .icon{font-size:14px;line-height:1}'
  + '.col-name{width:auto;padding-left:4px}'
  + '.col-size{width:100px;text-align:right;padding-right:20px}'
  + '.col-mtime{width:160px}'
  + '.empty{color:#999;font-style:italic;padding:16px 8px}'
  + 'address{font-size:12px;color:#888;margin-top:16px;padding-top:8px;border-top:1px solid #c0c0c0}'
  + '@media(prefers-color-scheme:dark){'
  + 'body{background:#1e1e1e;color:#c0c0c0}'
  + 'h1{border-bottom-color:#444}'
  + 'a{color:#69f}'
  + 'th{border-bottom-color:#444}'
  + 'th:hover{background:#2a2d2e}'
  + 'tr:hover td{background:#2a2d2e}'
  + 'address{color:#888;border-top-color:#444}'
  + '}';

function generatePageHtml(dirNode, baseUrl) {
  var breadcrumb = 'Index of ';
  if (dirNode.path) {
    breadcrumb += '<a href="' + baseUrl + '">/</a>';
    var parts = dirNode.path.split('/');
    var acc = '';
    for (var i = 0; i < parts.length; i++) {
      acc = acc ? acc + '/' + parts[i] : parts[i];
      breadcrumb += '<a href="' + baseUrl + acc + '/">' + escapeHtml(parts[i]) + '</a>';
      if (i < parts.length - 1) breadcrumb += '/';
    }
    breadcrumb += '/';
  } else {
    breadcrumb += '/';
  }

  var children = dirNode.children || [];
  var dirs = children.filter(function(c) { return c.type === 'directory'; }).sort(function(a, b) { return a.name.localeCompare(b.name); });
  var files = children.filter(function(c) { return c.type === 'file'; }).sort(function(a, b) { return a.name.localeCompare(b.name); });
  var all = dirs.concat(files);

  var rowsHtml = '';
  if (all.length === 0) {
    rowsHtml = '<tr><td colspan="4" class="empty">(empty directory)</td></tr>';
  } else {
    for (var i = 0; i < all.length; i++) {
      var item = all[i];
      var isDir = item.type === 'directory';
      var icon = isDir ? '&#x1f4c1;' : getFileIcon(item.ext);
      var href = isDir ? './' + encodeURIComponent(item.name) + '/' : './' + encodeURIComponent(item.name);
      var nameDisplay = escapeHtml(item.name) + (isDir ? '/' : '');
      rowsHtml += '<tr>'
        + '<td class="col-icon"><span class="icon">' + icon + '</span></td>'
        + '<td class="col-name"><a href="' + href + '">' + nameDisplay + '</a></td>'
        + '<td class="col-size">' + (isDir ? '' : formatSize(item.size)) + '</td>'
        + '<td class="col-mtime">' + (item.mtime ? formatDate(item.mtime) : '') + '</td>'
        + '</tr>';
    }
  }

  var parentLink = '';
  if (dirNode.path) {
    parentLink = '<div style="font-size:14px;margin-bottom:12px"><a href="../">Parent Directory</a></div>';
  }

  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + breadcrumb + '</title>\n<style>\n' + STYLE + '\n</style>\n</head>\n<body>\n'
    + '<h1>' + breadcrumb + '</h1>\n'
    + parentLink
    + '<table>\n<thead><tr>\n<th class="col-icon"></th>\n<th class="col-name">Name</th>\n<th class="col-size">Size</th>\n<th class="col-mtime">Last Modified</th>\n</tr></thead>\n<tbody>\n'
    + rowsHtml
    + '\n</tbody>\n</table>\n'
    + '<address>Node.js/ sl-file-server file browser</address>\n'
    + '</body>\n</html>';
}

function generate(treeData, options) {
  var baseUrl = (options && options.baseUrl) || '/';
  var pages = [];

  function walk(node) {
    pages.push({
      path: node.path,
      html: generatePageHtml(node, baseUrl)
    });
    if (node.children) {
      for (var i = 0; i < node.children.length; i++) {
        if (node.children[i].type === 'directory') {
          walk(node.children[i]);
        }
      }
    }
  }

  walk(treeData);
  return pages;
}

module.exports = { generate };
