// Checks every theme file: all required color roles are present, and every
// text/background pair the pages use meets WCAG AA. A theme may list a pair as
// a known exception with a "contrast-exception: fg/bg" comment (only the
// Classic baseline does, to stay faithful to the current site); exceptions are
// reported as warnings instead of failures.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../public/themes/', import.meta.url));

export const ROLES = [
  'page', 'surface', 'surface-alt', 'border', 'text', 'text-muted', 'heading', 'link', 'link-hover', 'focus',
  'action', 'action-hover', 'on-action', 'chrome', 'chrome-solid', 'on-chrome', 'chrome-accent',
  'hero-overlay', 'on-hero', 'inverse', 'on-inverse', 'on-inverse-muted', 'inverse-border',
];

// [foreground, background, minimum ratio]
const PAIRS = [
  ['text', 'page', 4.5], ['text-muted', 'page', 4.5], ['heading', 'page', 4.5],
  ['link', 'page', 4.5], ['link-hover', 'page', 4.5],
  ['text', 'surface', 4.5], ['text-muted', 'surface', 4.5], ['link', 'surface', 4.5],
  ['text', 'surface-alt', 4.5], ['link', 'surface-alt', 4.5],
  ['on-action', 'action', 4.5], ['on-action', 'action-hover', 4.5],
  ['on-chrome', 'chrome', 4.5], ['on-chrome', 'chrome-solid', 4.5], ['chrome-accent', 'chrome', 3],
  ['on-inverse', 'inverse', 4.5], ['on-inverse-muted', 'inverse', 4.5],
  ['focus', 'page', 3],
];

function parse(value) {
  value = value.trim();
  let m = value.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = value.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return [r, g, b, a];
  }
  return null;
}
const over = (t, u) => [0, 1, 2].map((i) => t[i] * t[3] + u[i] * (1 - t[3])).concat(1);
const lum = ([r, g, b]) => {
  const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

let failed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith('.css')).sort()) {
  const css = readFileSync(join(dir, file), 'utf8');
  const vars = Object.fromEntries([...css.matchAll(/--color-([a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
  const exceptions = new Set([...css.matchAll(/contrast-exception:\s*([a-z-]+\/[a-z-]+)/g)].map((m) => m[1]));
  const issues = [];
  const warnings = [];

  for (const role of ROLES) if (!vars[role]) issues.push(`missing --color-${role}`);
  const page = parse(vars.page ?? '#fff') ?? [255, 255, 255, 1];
  for (const [fg, bg, min] of PAIRS) {
    const f = parse(vars[fg] ?? ''), b = parse(vars[bg] ?? '');
    if (!f || !b) { issues.push(`${fg}/${bg}: cannot read color`); continue; }
    const back = over(b, page);
    const r = ratio(over(f, back), back);
    if (r < min) {
      const msg = `${fg} on ${bg}: ${r.toFixed(2)} (needs ${min})`;
      (exceptions.has(`${fg}/${bg}`) ? warnings : issues).push(msg);
    }
  }
  const status = issues.length ? 'FAIL' : warnings.length ? 'pass with known exceptions' : 'pass';
  console.log(`${file.padEnd(22)} ${status}`);
  for (const w of warnings) console.log(`    warning: ${w}`);
  for (const i of issues) console.log(`    ${i}`);
  if (issues.length) failed++;
}
if (failed) {
  console.error(`\n${failed} theme(s) failed. Darken or lighten the colors named above and run again.`);
  process.exit(1);
}
