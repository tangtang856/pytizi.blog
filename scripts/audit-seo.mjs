import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOMAIN = 'https://pytizi.blog';

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['dist', 'node_modules', 'scripts', 'docs'].includes(entry.name) || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const files = walkHtml(ROOT);
const titles = new Map();
const errors = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  // Title
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[Missing Title] ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`[Duplicate Title] "${t}" in ${rel} and ${titles.get(t)}`);
    else titles.set(t, rel);
  }

  // Description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[Missing Description] ${rel}`);
  }

  // H1 count
  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[H1 Count=${h1Matches.length}] ${rel}`);
  }

  // Robots
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  if (!robotsMatch) {
    errors.push(`[Missing Robots] ${rel}`);
  } else if (is404 && !/noindex/i.test(robotsMatch[1])) {
    errors.push(`[404 Missing noindex] ${rel}`);
  } else if (!is404 && /noindex/i.test(robotsMatch[1])) {
    errors.push(`[Public Page has noindex] ${rel}`);
  }

  // Canonical
  if (!is404) {
    const canMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
    if (!canMatch) {
      errors.push(`[Missing Canonical] ${rel}`);
    } else if (!canMatch[1].startsWith(`${DOMAIN}/`)) {
      errors.push(`[Wrong Canonical] ${rel} -> ${canMatch[1]}`);
    }
  }

  // Localhost / test domain check in head metadata and href/src attributes (allow 127.0.0.1 in tutorial <code> examples)
  const headPart = (html.match(/<head[\s\S]*?<\/head>/i) || [''])[0];
  const attrUrls = [...html.matchAll(/\b(?:href|src|content)=["']([^"']+)["']/gi)].map(m => m[1]).join(' ');
  if (/localhost|127\.0\.0\.1|example\.com/i.test(headPart + ' ' + attrUrls)) {
    errors.push(`[Forbidden localhost/test domain in meta/links] ${rel}`);
  }

  // JSON-LD validity
  const ldMatches = [...html.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[Invalid JSON-LD] ${rel}: ${e.message}`);
    }
  }
}

// Sitemap checks
if (!fs.existsSync(path.join(ROOT, 'sitemap-index.xml')) || !fs.existsSync(path.join(ROOT, 'sitemap.xml'))) {
  errors.push('[Missing Sitemap] sitemap-index.xml or sitemap.xml missing');
} else {
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  if (/404|localhost/i.test(sm)) errors.push('[Invalid Sitemap] contains 404 or localhost');
}

if (!fs.existsSync(path.join(ROOT, 'robots.txt'))) {
  errors.push('[Missing robots.txt]');
}

if (errors.length > 0) {
  console.error('SEO Audit FAILED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`SEO Audit PASSED (${files.length} HTML files checked).`);
