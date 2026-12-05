import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const DOMAIN = 'https://pytizi.blog';

const INCLUDE_DIRS = [
  'css', 'js', 'recommend', 'ranking', 'compare',
  'airport', 'review', 'guides', 'blog', 'glossary',
  'about', 'contact', 'editorial-policy', 'privacy-policy', 'disclaimer'
];
const INCLUDE_FILES = ['index.html', '404.html', 'robots.txt'];

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === 'scripts' || entry.name === 'docs' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

// 1. Generate sitemap.xml & sitemap-index.xml from actual public HTML files
const htmlFiles = walkHtml(ROOT);
const urlEntries = [];

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const content = fs.readFileSync(file, 'utf8');
  if (/<meta\s+name=["']robots["'][^>]*noindex/i.test(content)) continue;

  const stat = fs.statSync(file);
  const lastmod = stat.mtime.toISOString().split('T')[0];
  let urlPath = '/';
  if (rel !== 'index.html') {
    urlPath = '/' + rel.replace(/index\.html$/, '');
  }
  urlEntries.push({ loc: `${DOMAIN}${urlPath}`, lastmod });
}

urlEntries.sort((a, b) => a.loc.localeCompare(b.loc));

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;

const today = new Date().toISOString().split('T')[0];
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'sitemap-index.xml'), sitemapIndexXml, 'utf8');

// 2. Copy static site to dist/ for Cloudflare Pages
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const f of [...INCLUDE_FILES, 'sitemap.xml', 'sitemap-index.xml']) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, f));
  }
}

// Also copy any IndexNow key txt file at root if present
for (const entry of fs.readdirSync(ROOT)) {
  if (/^[a-f0-9]{16,64}\.txt$/i.test(entry)) {
    fs.copyFileSync(path.join(ROOT, entry), path.join(DIST, entry));
  }
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

for (const d of INCLUDE_DIRS) {
  const srcDir = path.join(ROOT, d);
  if (fs.existsSync(srcDir)) copyDir(srcDir, path.join(DIST, d));
}

console.log(`Build complete: ${urlEntries.length} URLs in sitemap.xml, output written to dist/`);
