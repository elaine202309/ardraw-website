// Regenerates sitemap.xml from the public HTML pages (root pages + /blog/).
// Usage: node tools/build-sitemap.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://ardraw.mxcode.com/';
const EXCLUDE = new Set(['404.html']);
const META = {
  'index.html': { changefreq: 'monthly', priority: '1.0' },
  'how-to-use.html': { changefreq: 'monthly', priority: '0.8' },
  'blog/index.html': { changefreq: 'weekly', priority: '0.7' },
  'blog/how-to-trace-a-photo-onto-paper.html': { changefreq: 'monthly', priority: '0.7' },
  'blog/how-to-draw-a-face-from-a-photo.html': { changefreq: 'monthly', priority: '0.7' },
  'support.html': { changefreq: 'monthly', priority: '0.6' },
  'privacy.html': { changefreq: 'yearly', priority: '0.3' },
  'terms.html': { changefreq: 'yearly', priority: '0.3' },
};
const ORDER = [
  'index.html',
  'how-to-use.html',
  'blog/index.html',
  'blog/how-to-trace-a-photo-onto-paper.html',
  'blog/how-to-draw-a-face-from-a-photo.html',
  'support.html',
  'privacy.html',
  'terms.html',
];

function lastmod(file) {
  try {
    const out = execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT, encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch (_) {}
  return new Date().toISOString().slice(0, 10);
}

function htmlFiles(dir) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.html'))
    .map((f) => (dir ? `${dir}/${f}` : f));
}

const pages = [...htmlFiles(''), ...htmlFiles('blog')].filter((f) => !EXCLUDE.has(f));

pages.sort((a, b) => {
  const ia = ORDER.indexOf(a);
  const ib = ORDER.indexOf(b);
  if (ia !== -1 || ib !== -1) return (ia === -1 ? ORDER.length : ia) - (ib === -1 ? ORDER.length : ib);
  return a.localeCompare(b);
});

const rows = pages.map((f) => {
  const meta = META[f] || { changefreq: 'monthly', priority: '0.5' };
  const loc = BASE + (f === 'index.html' ? '' : f === 'blog/index.html' ? 'blog/' : f);
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod(f)}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows.join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${pages.length} URLs`);
