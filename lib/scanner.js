const fs = require('fs');
const path = require('path');

function scan(dir, ignorePatterns, depth, currentDepth = 0, basePath = '') {
  if (currentDepth > depth) return null;

  const name = path.basename(dir) || path.basename(process.cwd());
  const result = {
    name,
    type: 'directory',
    path: basePath,
    children: []
  };

  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return result;
  }

  const ignoreSet = new Set(ignorePatterns);

  for (const entry of entries) {
    if (ignoreSet.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    const entryPath = basePath ? `${basePath}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      const child = scan(fullPath, ignorePatterns, depth, currentDepth + 1, entryPath);
      if (child && child.children) {
        result.children.push(child);
      }
    } else if (entry.isFile()) {
      let stat;
      try {
        stat = fs.statSync(fullPath);
      } catch {
        continue;
      }
      result.children.push({
        name: entry.name,
        type: 'file',
        path: entryPath,
        size: stat.size,
        mtime: stat.mtime.toISOString(),
        ext: path.extname(entry.name).toLowerCase()
      });
    }
  }

  result.children.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'directory' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return result;
}

module.exports = { scan };
