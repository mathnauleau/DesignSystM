// Builds one CSS and one JS file per theme in themes.json.
// Run from the repo root: npm run build:tokens
//
// Each theme is built on its own (global.json + its theme file), because the themes
// define the same token names: loading them together makes them overwrite each other.
import { readFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';

// Tokens Studio writes sizes as maths, e.g. "{unit.core.base} * 4". Once the reference is
// resolved ("0.25rem * 4"), compute it ("1rem"): CSS can't read a bare expression.
// Only plain arithmetic in one unit is computed; anything else is left as it is.
const EXPRESSION = /^[\d.\s*/+\-()]+$/;
StyleDictionary.registerTransform({
  name: 'value/resolve-math',
  type: 'value',
  transitive: true, // run after references are resolved
  filter: (token) => typeof token.value === 'string' && /[\w%)}]\s*[*/+]\s*[\d({]|\s-\s/.test(token.value),
  transform: (token) => {
    const units = new Set(token.value.match(/[a-z%]+/gi) ?? []);
    const expression = token.value.replace(/[a-z%]+/gi, '');
    if (units.size > 1 || !EXPRESSION.test(expression)) return token.value;
    const result = Function(`"use strict"; return (${expression});`)();
    if (!Number.isFinite(result)) return token.value;
    return `${Number(result.toFixed(4))}${[...units][0] ?? ''}`;
  },
});

const here = new URL('.', import.meta.url).pathname;
const { themes } = JSON.parse(await readFile(new URL('themes.json', import.meta.url), 'utf8'));

// The first theme is the default: its CSS holds every token on :root. Each other theme's
// CSS holds only the tokens its own file overrides, under a class (.dark), so a product
// loads light.css + dark.css and switches with <html class="dark">.
const [defaultTheme] = Object.keys(themes);

for (const [name, theme] of Object.entries(themes)) {
  const isDefault = name === defaultTheme;
  const themeFile = theme.extends.at(-1);
  const sd = new StyleDictionary({
    source: theme.extends.map((file) => here + file),
    platforms: {
      css: {
        transforms: [...StyleDictionary.hooks.transformGroups.css, 'value/resolve-math'],
        buildPath: here + 'build/css/',
        files: [{
          destination: `${name}.css`,
          format: 'css/variables',
          options: { selector: isDefault ? ':root' : `.${name}` },
          filter: isDefault ? undefined : (token) => token.filePath.endsWith(themeFile),
        }],
      },
      js: {
        transforms: [...StyleDictionary.hooks.transformGroups.js, 'value/resolve-math'],
        buildPath: here + 'build/js/',
        files: [{ destination: `${name}.js`, format: 'javascript/es6' }],
      },
    },
  });
  await sd.buildAllPlatforms();
}
