import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();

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
const errors = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  if (/\{\{[^}]+\}\}/.test(html)) {
    errors.push(`[Unreplaced Variable] ${rel}`);
  }

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const textOnly = (mainMatch ? mainMatch[1] : html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (textOnly.length < 80) {
    errors.push(`[Blank or Too Short Page (${textOnly.length} chars)] ${rel}`);
  }
}

// Validate airports database
const airports = require(path.join(ROOT, 'js', 'airports-data.js'));
if (!Array.isArray(airports) || airports.length < 14) {
  errors.push('[Airports DB] Expected at least 14 airport entries');
} else {
  for (const a of airports) {
    if (!a.id || !a.name || !a.slug || !Array.isArray(a.plans) || a.plans.length === 0) {
      errors.push(`[Airports DB] Incomplete entry: ${a.id || 'unknown'}`);
    }
    if (a.testStatus === 'tested') {
      errors.push(`[Airports DB] Unverified entry marked as tested: ${a.id}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Content Validation FAILED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`Content Validation PASSED (${files.length} HTML files & ${airports.length} airport DB records verified).`);
