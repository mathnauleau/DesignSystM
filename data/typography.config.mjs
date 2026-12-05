// Builds the text styles in typography.json for each product.
// Run from data/:  style-dictionary build --config typography.config.mjs
//
// Every product gets the same variable names (e.g. --text-overline-font-size);
// only the size set behind them differs, so components move between products unchanged.
import StyleDictionary from 'style-dictionary';
import { fileHeader, formattedVariables } from 'style-dictionary/utils';

// Drop the size-set segment ("screen" / "print") from token names.
const SETS = ['screen', 'print'];
StyleDictionary.registerTransform({
  name: 'name/kebab-without-set',
  type: 'name',
  transform: (token) =>
    token.path
      .filter((part) => !SETS.includes(part))
      .map((part) => part.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase())
      .join('-'),
});

// The CV lays out at 595px wide and prints zoomed by 1.333 onto A4, so 1px in its
// layout prints as 1pt. Its CSS therefore needs the print sizes as px, one to one.
StyleDictionary.registerTransform({
  name: 'size/pt-to-layout-px',
  type: 'value',
  filter: (token) => typeof token.$value === 'string' && token.$value.endsWith('pt'),
  transform: (token) => token.$value.replace(/pt$/, 'px'),
});

// Keep the shared primitives plus only the chosen size set.
const onlySet = (set) => (token) =>
  !token.path.some((part) => SETS.includes(part)) || token.path.includes(set);

// The usual CSS variables, plus one `font` shorthand per text style, used as
// `font: var(--text-heading-1)`. Each shorthand reads that style's split variables,
// so it follows whichever size set (screen or print) the file was built with.
// The `font` property can't carry letter spacing or case: tracked styles (subtitle,
// overline) also need their -letter-spacing and -text-transform variables.
StyleDictionary.registerFormat({
  name: 'css/variables-with-font-shorthand',
  format: async ({ dictionary, file, options }) => {
    const header = await fileHeader({ file });
    const variables = formattedVariables({ format: 'css', dictionary, usesDtcg: options.usesDtcg });
    const styles = new Map();
    for (const token of dictionary.allTokens.filter((t) => t.path[0] === 'text')) {
      const style = token.name.slice(0, token.name.lastIndexOf('-' + kebab(token.path.at(-1))));
      if (!styles.has(style)) styles.set(style, new Set());
      styles.get(style).add(kebab(token.path.at(-1)));
    }
    const shorthands = [...styles].map(([style, props]) => {
      const also = ['letter-spacing', 'text-transform']
        .filter((p) => props.has(p) && !(p === 'letter-spacing' && isZero(dictionary, `${style}-${p}`)))
        .map((p) => `--${style}-${p}`);
      const note = also.length ? ` /** also set ${also.join(' and ')} */` : '';
      return `  --${style}: var(--${style}-font-weight) var(--${style}-font-size)/var(--${style}-line-height) var(--${style}-font-family);${note}`;
    });
    return `${header}:root {\n${variables}\n\n  /* Font shorthands: font: var(--text-<style>) */\n${shorthands.join('\n')}\n}\n`;
  },
});
function kebab(part) {
  return part.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}
function isZero(dictionary, name) {
  const token = dictionary.allTokens.find((t) => t.name === name);
  return token && /^0(em|px|rem)?$/.test(String(token.$value ?? token.value));
}

const cssTransforms = [...StyleDictionary.hooks.transformGroups.css, 'name/kebab-without-set'];

export default {
  source: ['typography.json'],
  expand: true, // split each text style into font-family, -size, -weight, -line-height, -letter-spacing, -text-transform
  platforms: {
    web: {
      transforms: cssTransforms.filter((t) => t !== 'name/kebab'),
      buildPath: 'build/typography/',
      files: [{ destination: 'web.css', format: 'css/variables-with-font-shorthand', filter: onlySet('screen') }],
    },
    cv: {
      transforms: [...cssTransforms.filter((t) => t !== 'name/kebab'), 'size/pt-to-layout-px'],
      buildPath: 'build/typography/',
      files: [{ destination: 'cv.css', format: 'css/variables-with-font-shorthand', filter: onlySet('print') }],
    },
  },
};
