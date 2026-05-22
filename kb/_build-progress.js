// Render progress.md from progress.json.
// Usage: node _build-progress.js

const fs = require('fs');
const path = require('path');

const JSON_FILE = path.resolve(__dirname, 'progress.json');
const OUT_FILE = path.resolve(__dirname, 'progress.md');

const STATUS_ORDER = ['todo', 'in-progress', 'done', 'skip'];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function countByStatus(entries) {
  const counts = { todo: 0, 'in-progress': 0, done: 0, skip: 0 };
  for (const e of entries) {
    if (!counts.hasOwnProperty(e.status)) {
      counts[e.status] = 0;
    }
    counts[e.status] += 1;
  }
  const total = entries.length;
  const completion = total === 0 ? 0 : Math.round(((counts.done + counts['in-progress'] * 0.5) / total) * 100);
  return { ...counts, total, completion };
}

function groupBy(entries, key) {
  const m = new Map();
  for (const e of entries) {
    const k = e[key] || 'unknown';
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(e);
  }
  return m;
}

function ensureSummary(data, entries) {
  const c = countByStatus(entries);
  data.summary = {
    total_entries: c.total,
    done: c.done,
    in_progress: c['in-progress'],
    todo: c.todo,
    skip: c.skip,
    completion_percent: c.completion,
  };
}

function lineForEntry(e) {
  if (e.type === 'defect') {
    const defect = e.defect_id || 'unknown';
    const cs = e.changeset || 'n/a';
    return `- ${defect} / ${cs} (${e.status})`;
  }
  const target = e.path || e.id;
  return `- ${target} (${e.status})`;
}

function buildMarkdown(data) {
  const entries = Array.isArray(data.entries) ? data.entries : [];
  const summary = data.summary || { total_entries: 0, done: 0, in_progress: 0, todo: 0, skip: 0, completion_percent: 0 };

  const pageLike = entries.filter(e => e.type === 'page' || e.type === 'planned-page');
  const areas = groupBy(pageLike, 'area');
  const defectEntries = entries.filter(e => e.type === 'defect');

  const lines = [];
  lines.push('# Scheduling KB Progress');
  lines.push('');
  lines.push('Generated from progress.json. Re-run node _build-progress.js after updates.');
  lines.push('');

  lines.push('## Overall');
  lines.push('');
  lines.push(`${summary.done} done, ${summary.in_progress} in-progress, ${summary.todo} todo, ${summary.skip} skip, ${summary.completion_percent}% complete`);
  lines.push('');

  lines.push('## By Area');
  lines.push('');
  lines.push('| Area | Done | In-progress | Todo | Skip | Total | % |');
  lines.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: |');

  for (const [area, arr] of [...areas.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const c = countByStatus(arr);
    lines.push(`| ${area} | ${c.done} | ${c['in-progress']} | ${c.todo} | ${c.skip} | ${c.total} | ${c.completion}% |`);
  }
  lines.push('');

  lines.push('## Completed Pages');
  lines.push('');
  const donePages = pageLike.filter(e => e.status === 'done');
  if (donePages.length === 0) lines.push('- none');
  for (const e of donePages) lines.push(lineForEntry(e));
  lines.push('');

  lines.push('## In Progress');
  lines.push('');
  const ipPages = pageLike.filter(e => e.status === 'in-progress');
  if (ipPages.length === 0) lines.push('- none');
  for (const e of ipPages) {
    const extra = e.notes ? ` - ${e.notes}` : '';
    const target = e.path || e.id;
    lines.push(`- ${target}${extra}`);
  }
  lines.push('');

  lines.push('## Planned Next Pages');
  lines.push('');
  const todoPages = pageLike.filter(e => e.status === 'todo');
  if (todoPages.length === 0) lines.push('- none');
  for (const e of todoPages) lines.push(lineForEntry(e));
  lines.push('');

  lines.push('## Defect Coverage (Avoid Duplicate Analysis)');
  lines.push('');
  if (defectEntries.length === 0) {
    lines.push('- none');
  } else {
    for (const e of defectEntries) lines.push(lineForEntry(e));
  }
  lines.push('');

  lines.push('## Update Rule');
  lines.push('');
  lines.push('1. Update progress.json first after each KB edit.');
  lines.push('2. Re-run node _build-progress.js to refresh progress.md.');
  lines.push('3. For each new defect analysis, add one defect entry in progress.json to avoid duplicate processing.');

  return lines.join('\n') + '\n';
}

function main() {
  const data = readJson(JSON_FILE);
  if (!Array.isArray(data.entries)) {
    throw new Error('progress.json must include an entries array.');
  }

  for (const status of data.status_values || []) {
    if (!STATUS_ORDER.includes(status)) {
      console.warn(`Warning: unknown status in status_values: ${status}`);
    }
  }

  ensureSummary(data, data.entries);
  data.generated_at = new Date().toISOString();
  fs.writeFileSync(JSON_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');

  const md = buildMarkdown(data);
  fs.writeFileSync(OUT_FILE, md, 'utf8');

  console.log(`Updated ${path.basename(JSON_FILE)} and ${path.basename(OUT_FILE)}`);
  console.log(`Overall: ${data.summary.done}/${data.summary.total_entries} done (${data.summary.completion_percent}%)`);
}

main();
