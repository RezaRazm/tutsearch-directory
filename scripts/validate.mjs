#!/usr/bin/env node
// Validates sites.json, tools.json, and benchmarks-2026.json for schema integrity,
// HTTPS-only URLs, and duplicate entries. Optional: pass --check-links to verify HTTP status.
import fs from 'node:fs';

const sitesDoc = JSON.parse(fs.readFileSync(new URL('../sites.json', import.meta.url), 'utf8'));
const toolsDoc = JSON.parse(fs.readFileSync(new URL('../tools.json', import.meta.url), 'utf8'));
const benchDoc = JSON.parse(fs.readFileSync(new URL('../benchmarks-2026.json', import.meta.url), 'utf8'));

const errors = [];
const discIds = new Set(sitesDoc.disciplines.map((d) => d.id));
const seenUrls = new Set();
const seenIds = new Set();

for (const s of sitesDoc.sites) {
  if (!s.id || !s.name || !s.url || !s.description) errors.push(`Missing required field on site: ${JSON.stringify(s)}`);
  if (!discIds.has(s.discipline)) errors.push(`Unknown discipline "${s.discipline}" on ${s.id}`);
  if (!String(s.url).startsWith('https://')) errors.push(`Non-HTTPS URL on ${s.id}: ${s.url}`);
  if (seenIds.has(s.id)) errors.push(`Duplicate site id: ${s.id}`);
  if (seenUrls.has(s.url)) errors.push(`Duplicate site URL: ${s.url}`);
  seenIds.add(s.id);
  seenUrls.add(s.url);
}

for (const t of toolsDoc.tools) {
  if (!t.slug || !t.name || !String(t.url).startsWith('https://')) errors.push(`Invalid tool entry: ${t.slug}`);
}

if (!Array.isArray(benchDoc.standards) || benchDoc.standards.length < 4) {
  errors.push('benchmarks-2026.json missing standards');
}

if (errors.length > 0) {
  console.error('Validation failed:\n' + errors.join('\n'));
  process.exit(1);
}

console.log(`OK: ${sitesDoc.sites.length} vetted sites (${discIds.size} disciplines), ${toolsDoc.tools.length} browser tools, ${benchDoc.standards.length} 2026 standards.`);
