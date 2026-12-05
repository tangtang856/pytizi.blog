import fs from 'node:fs';
import path from 'node:path';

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
let checkedLinks = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);

  // Match href="..." and src="..." excluding canonical/og/twitter
  const attrMatches = [...html.matchAll(/\b(href|src)=["']([^"']+)["']/gi)];
  for (const m of attrMatches) {
    const attr = m[1].toLowerCase();
    const val = m[2].trim();

    // Allow canonical/og/external https://
    if (/^https?:\/\//i.test(val) || val.startsWith('#') || val.startsWith('mailto:')) continue;

    // Enforce NO leading "/" root-absolute paths
    if (val.startsWith('/')) {
      errors.push(`[Root-Absolute Path Forbidden] ${rel}: ${attr}="${val}"`);
      continue;
    }

    const cleanVal = val.split('#')[0].split('?')[0];
    if (!cleanVal) continue;

    const target = path.resolve(dir, cleanVal);
    checkedLinks++;
    if (!fs.existsSync(target)) {
      errors.push(`[Broken Relative Link] ${rel}: ${attr}="${val}" -> ${target}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Link Check FAILED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`Link Check PASSED (${checkedLinks} local relative links verified across ${files.length} HTML files, 0 root-absolute paths).`);
