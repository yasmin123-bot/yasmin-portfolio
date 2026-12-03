#!/usr/bin/env node
/**
 * Design-token contrast audit.
 *
 * Reads src/styles/tokens.css, resolves semantic tokens (including var()
 * references to primitives), and checks every text/surface pair against
 * WCAG 2.2 thresholds. Exits with code 1 if any pair fails.
 *
 * Run: pnpm check:contrast
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8');

/** Extract `--name: #hex;` declarations from a selector block. */
function readBlock(selector) {
  const index = css.indexOf(selector);
  if (index === -1) throw new Error(`Selector not found: ${selector}`);
  const open = css.indexOf('{', index);
  const close = css.indexOf('}', open);
  const body = css.slice(open + 1, close);
  const map = {};
  for (const line of body.split('\n')) {
    const match = line.match(/^\s*(--[\w-]+)\s*:\s*([^;]+);/);
    if (match) map[match[1]] = match[2].trim();
  }
  return map;
}

const primitives = readBlock(':root {\n  /* Night scale */');
const light = { ...readBlock(':root,\n[data-theme=\'light\'] {') };
const dark = readBlock("[data-theme='dark'] {");
const panel = readBlock(':root {\n  --panel-canvas');

/** Resolve var(--token) chains down to a hex colour. */
function resolve(map, value, depth = 0) {
  if (depth > 8) throw new Error(`Circular reference: ${value}`);
  const ref = value.match(/^var\((--[\w-]+)\)$/);
  if (!ref) return value;
  const key = ref[1];
  const next = map[key] ?? primitives[key];
  if (!next) throw new Error(`Unknown token: ${key}`);
  return resolve(map, next, depth + 1);
}

function toRgb(hex) {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** [foreground, background, minimum ratio, description] */
const pairs = [
  ['--ink', '--canvas', 4.5, 'body text on canvas'],
  ['--ink', '--surface', 4.5, 'body text on surface'],
  ['--ink-muted', '--canvas', 4.5, 'muted text on canvas'],
  ['--ink-muted', '--surface', 4.5, 'muted text on surface'],
  ['--accent-strong', '--canvas', 4.5, 'accent text/links on canvas'],
  ['--accent-strong', '--surface', 4.5, 'accent text on surface'],
  ['--on-accent', '--accent', 4.5, 'label on accent fill'],
  ['--on-primary', '--primary', 4.5, 'label on primary button'],
  ['--on-secondary', '--secondary', 4.5, 'label on secondary fill'],
  ['--line-strong', '--canvas', 3, 'control border on canvas'],
  ['--focus', '--canvas', 3, 'focus ring on canvas'],
];

function audit(theme, map) {
  const rows = [];
  let failures = 0;
  for (const [fg, bg, min, label] of pairs) {
    const fgValue = resolve(map, map[fg] ?? '');
    const bgValue = resolve(map, map[bg] ?? '');
    const ratio = contrast(fgValue, bgValue);
    const pass = ratio >= min;
    if (!pass) failures += 1;
    rows.push({ label, fg, bg, ratio: ratio.toFixed(2), min, pass });
  }
  return { rows, failures };
}

for (const [theme, map] of [
  ['light', light],
  ['dark', dark],
]) {
  const { rows, failures } = audit(theme, map);
  console.log(`\n${theme.toUpperCase()} THEME`);
  console.log('─'.repeat(74));
  for (const row of rows) {
    console.log(
      `${row.pass ? 'PASS' : 'FAIL'}  ${row.ratio.padStart(5)}:1  (min ${row.min})  ${row.label}`
    );
  }
  if (failures > 0) {
    console.error(`\n${failures} contrast failure(s) in ${theme} theme.`);
    process.exitCode = 1;
  }
}

/* The night panel keeps one palette in both themes, so it is audited once. */
const panelPairs = [
  ['--panel-ink', '--panel-canvas', 4.5, 'panel body text'],
  ['--panel-ink-muted', '--panel-canvas', 4.5, 'panel muted text'],
  ['--panel-accent', '--panel-canvas', 4.5, 'panel accent text'],
  ['--pink-400', '--panel-canvas', 4.5, 'panel gradient start'],
  ['--purple-400', '--panel-canvas', 3, 'panel gradient end (large text)'],
  ['--on-accent', '--accent', 4.5, 'panel button label'],
];

const panelMap = { ...panel, ...dark };
const panelValue = (key) => panelMap[key] ?? primitives[key] ?? '';
let panelFailures = 0;
console.log('\nNIGHT PANEL');
console.log('─'.repeat(74));
for (const [fg, bg, min, label] of panelPairs) {
  const ratio = contrast(resolve(panelMap, panelValue(fg)), resolve(panelMap, panelValue(bg)));
  const pass = ratio >= min;
  if (!pass) panelFailures += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)}:1  (min ${min})  ${label}`);
}
if (panelFailures > 0) {
  console.error(`\n${panelFailures} contrast failure(s) in the night panel.`);
  process.exitCode = 1;
}
