// Fails if any source file outside the theme files writes a color literal.
// Colors belong in public/themes/*.css only, so every theme can reach them.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const scan = ['src', 'public/layouts', 'index.html'];
const literal = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/g;

function files(p) {
  const full = join(root, p);
  if (statSync(full).isFile()) return [full];
  return readdirSync(full).flatMap((n) => files(join(p, n)));
}

const problems = [];
for (const file of scan.flatMap(files)) {
  if (!/\.(css|ts|tsx|html)$/.test(file)) continue;
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      // Ignore comments and the color math helper, which parses colors, not sets them.
      if (/^\s*(\/\/|\*|\/\*)/.test(line) || file.endsWith('contrast.ts')) return;
      for (const m of line.matchAll(literal)) {
        // Allow "#/" hash routes and element ids like "#main".
        if (/^#[0-9a-fA-F]{3,8}$/.test(m[0]) && /(href|id)=|['"`]#/.test(line.slice(Math.max(0, m.index - 8), m.index + 1))) continue;
        problems.push(`${relative(root, file)}:${i + 1}: ${m[0]}  ${line.trim()}`);
      }
    });
}

if (problems.length) {
  console.error('Hard-coded colors found. Use a --color-* variable from the theme instead:\n' + problems.join('\n'));
  process.exit(1);
}
console.log('No hard-coded colors outside the theme files.');
