const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const blogDir = path.join(ROOT, 'blog');
const pages = [
  ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')),
  ...(fs.existsSync(blogDir) ? fs.readdirSync(blogDir).filter((f) => f.endsWith('.html')).map((f) => 'blog/' + f) : []),
];

let problems = 0;
function fail(msg) { console.log('MISSING:', msg); problems++; }

for (const page of pages) {
  const file = path.join(ROOT, page);
  const html = fs.readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) {
      if (ref.startsWith('#')) {
        const id = ref.slice(1);
        if (id && !new RegExp(`id="${id}"`).test(html)) fail(`${page} -> ${ref} (same-page anchor)`);
      }
      continue;
    }
    const [targetWithQuery, hash] = ref.split('#');
    const targetPath = targetWithQuery.split('?')[0];
    const target = path.resolve(path.dirname(file), targetPath);
    if (!fs.existsSync(target)) fail(`${page} -> ${ref}`);
    else if (hash && target.endsWith('.html')) {
      const targetHtml = fs.readFileSync(target, 'utf8');
      if (!new RegExp(`id="${hash}"`).test(targetHtml)) fail(`${page} -> ${ref} (anchor in target)`);
    }
  }

  // Basic head checks (404 is intentionally noindex and has no canonical)
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(`${page} has no usable <title>`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${page} has ${h1s} <h1> elements`);
  if (page !== '404.html') {
    if (!/<meta name="description"/.test(html)) fail(`${page} has no meta description`);
    if (!/<link rel="canonical"/.test(html)) fail(`${page} has no canonical`);
    if (!/<meta property="og:image"/.test(html)) fail(`${page} has no og:image`);
  }
}

console.log(`\nChecked ${pages.length} pages. Problems: ${problems}`);
process.exit(problems ? 1 : 0);
