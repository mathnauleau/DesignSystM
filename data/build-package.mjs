// Assembles the npm package (my-tokens/) from the generated files in data/build/.
// Run from the repo root after the token builds: npm run build
//
//   tokens.css  web: light colours on :root, dark on .dark, foundations, screen text styles
//   cv.css      print: light colours, foundations, print text styles
//   js/         light.js and dark.js
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const build = new URL('build/', import.meta.url);
const pkg = new URL('../my-tokens/', import.meta.url);
const read = (path) => readFile(new URL(path, build), 'utf8');

// Drop each generated file's own "Do not edit" header; the bundle gets one header.
const body = (css) => css.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '').trim();

// The breakpoint comes from the tokens, so the media query follows them.
const light = await read('css/light.css');
const medium = light.match(/--breakpoint-m:\s*([^;]+);/)[1];

const header = (what) => `/**
 * @mathieu.nauleau/tokens: ${what}
 * Generated from DesignSystM data/ by npm run build. Do not edit: change the JSON in data/.
 */
`;

const tokensCss = [
  header('web. Light theme on :root; add class="dark" to <html> for dark.'),
  body(light),
  body(await read('css/dark.css')),
  body(await read('typography/web.css')),
  `/* Hero titles step down on small screens */\n@media (max-width: ${medium}) {\n  :root {\n    --text-hero-font-size: var(--font-size-hero-compact);\n  }\n}`,
].join('\n\n') + '\n';

const cvCss = [
  header('print (CV). Sizes are CV layout px: 1px prints as 1pt at the CV\'s print zoom.'),
  body(light),
  body(await read('typography/cv.css')),
].join('\n\n') + '\n';

// aliases.css: 0.1 names pointing at their replacements (data/aliases.json).
// Every target must exist in tokens.css, so an alias can't silently point at nothing.
const { aliases } = JSON.parse(await readFile(new URL('aliases.json', import.meta.url), 'utf8'));
const defined = new Set(tokensCss.match(/--[a-z0-9-]+(?=:)/g));
const aliasLines = Object.entries(aliases).map(([name, target]) => {
  const refs = target.startsWith('--') ? [target] : [...target.matchAll(/var\((--[a-z0-9-]+)\)/g)].map((m) => m[1]);
  const missing = refs.filter((ref) => !defined.has(ref));
  if (missing.length) throw new Error(`aliases.json: ${name} points at ${missing.join(', ')}, which tokens.css doesn't define`);
  if (defined.has(name)) throw new Error(`aliases.json: ${name} is still a token name, it needs no alias`);
  return `  ${name}: ${target.startsWith('--') ? `var(${target})` : target};`;
});
const aliasesCss = `${header('Retired names (0.1, 0.2.0 display-lg, 0.2.1 body styles), kept working for the 0.2 releases. Import after tokens.css, then rename at your pace: removed in 0.3.0.')}:root {\n${aliasLines.join('\n')}\n}\n`;

await writeFile(new URL('tokens.css', pkg), tokensCss);
await writeFile(new URL('aliases.css', pkg), aliasesCss);
await writeFile(new URL('cv.css', pkg), cvCss);
await mkdir(new URL('js/', pkg), { recursive: true });
for (const theme of ['light', 'dark']) {
  await copyFile(new URL(`js/${theme}.js`, build), new URL(`js/${theme}.js`, pkg));
}
console.log('✔︎ my-tokens/tokens.css, aliases.css, cv.css, js/light.js, js/dark.js');
