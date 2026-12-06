# @mathieu.nauleau/tokens

Design tokens from [DesignSystM](https://github.com/mathnauleau/DesignSystM) as CSS custom properties: colours with light and dark themes, spacing, radius, motion, breakpoints and text styles. One system for the web and for print.

The files are generated from the JSON in the repo's `data/` folder with [Style Dictionary](https://styledictionary.com). Don't edit them: change the JSON and rebuild.

## Install

```bash
npm install @mathieu.nauleau/tokens
```

## Files

| Import | File | For |
| --- | --- | --- |
| `@mathieu.nauleau/tokens/css` | `tokens.css` | Web: light and dark colours, foundations, screen text styles |
| `@mathieu.nauleau/tokens/cv` | `cv.css` | Print (CV): light colours, foundations, print text styles |
| `@mathieu.nauleau/tokens/js/light` · `/js/dark` | `js/*.js` | The same tokens as JavaScript exports |

Both CSS files use the **same variable names**. Only the sizes differ, so CSS written for one works with the other.

## Usage

```css
@import "@mathieu.nauleau/tokens/css";

.card {
  background: var(--color-background-secondary);
  padding: var(--spacing-core-4);
  border-radius: var(--border-radius-core-s);
  transition: background var(--transition-duration-fast);
}

.card h2 {
  font: var(--text-heading-2);
  color: var(--color-text-primary);
}
```

Or from a CDN, no install needed:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mathieu.nauleau/tokens/tokens.css">
```

## Dark mode

Light is the default, on `:root`. Add the `dark` class to switch: it overrides the colour tokens, so components don't change.

```html
<html class="dark">
```

To follow the OS setting:

```js
const dark = window.matchMedia("(prefers-color-scheme: dark)");
document.documentElement.classList.toggle("dark", dark.matches);
```

## Text styles

Each style has a `font` shorthand, plus its separate properties:

```css
h1 { font: var(--text-heading-1); }
h1 { font-size: var(--text-heading-1-font-size); } /* one property only */
```

The `font` property can't carry letter spacing or case. Two styles need extra lines:

```css
.eyebrow {
  font: var(--text-overline);
  letter-spacing: var(--text-overline-letter-spacing);
  text-transform: var(--text-overline-text-transform);
}
.tagline {
  font: var(--text-subtitle);
  letter-spacing: var(--text-subtitle-letter-spacing);
}
```

| Style | Font, weight | Web | Print (CV) | Use |
| --- | --- | --- | --- | --- |
| `--text-hero` | Bricolage 800 | 56px (44px under 768px) | 32 | Hero headlines |
| `--text-display` | Bricolage 800 | 40px | 24 | Page titles, CV title |
| `--text-heading-1` | Bricolage 700 | 32px | 20 | |
| `--text-heading-2` | Bricolage 700 | 24px | 16 | |
| `--text-heading-3` | Bricolage 600 | 20px | 12 | Section headings, CV role titles |
| `--text-subtitle` | Bricolage 600, tracked | 20px | 14 | Taglines, CV name |
| `--text-overline` | Bricolage 700, tracked, uppercase | 16px | 12 | Section labels, CV section headings |
| `--text-lead-regular` | Inter 300 | 24px | 12 | Lead paragraphs: intros, subheads |
| `--text-lead-bold` | Inter 700 | 24px | 12 | Emphasis in a lead paragraph |
| `--text-body-regular` | Inter 300 | 16px | 10 | Running text |
| `--text-body-bold` | Inter 700 | 16px | 10 | Emphasis in running text |
| `--text-label` | Inter 500 | 16px | 10 | Buttons, UI labels |
| `--text-caption` | Inter 300 | 14px | 8 | Small print |

Each style's separate properties are `-font-family`, `-font-weight`, `-font-size`, `-line-height` and `-letter-spacing`, plus `-text-transform` on overline. The building blocks are also available: `--font-family-body` / `-display`, `--font-weight-light` … `-extrabold`, `--font-line-height-none` / `-tight` / `-normal` / `-relaxed`, `--font-letter-spacing-none` / `-wide`.

Print sizes are in the CV's layout px: the CV prints its 595px-wide page zoomed onto A4, so 1px prints as 1pt.

### Fonts

The tokens name **Inter** and **Bricolage Grotesque** but don't load them. Add them yourself, for example:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;500;700&family=Bricolage+Grotesque:wght@600;700;800&display=swap">
```

## Colours

| Group | Tokens |
| --- | --- |
| Neutral scale | `--color-neutral-0` … `-900` (0, 50, 100 … 900) |
| Brand | `--color-brand-primary`, `--color-brand-accent` (each with `-light` / `-dark`), `--color-accent-purple` |
| Text | `--color-text-primary`, `--color-text-secondary`, `--color-text-inverted` |
| Background | `--color-background`, `--color-background-secondary`, `--color-background-secondary-hover` |
| Border | `--color-border` |
| Interactive | `--color-action-default`, `--color-action-active`, `--color-nav-default`, `--color-nav-hover` |
| Status | `--color-status-warning`, `--color-status-info`, `--color-status-critical` |

Use these in components: they switch with the theme. The raw palette they point to (`--color-core-slate-*`, `-navy-*`, `-blue-*`, `-ocean-*`…) is also available but doesn't change with the theme.

## Foundations

| Group | Tokens |
| --- | --- |
| Spacing | `--spacing-core-1` … `-48`: the number × 4px, e.g. `--spacing-core-4` = 1rem (16px) |
| Border radius | `--border-radius-core-xs` 4px · `-s` 8px · `-m` 16px · `-l` 24px · `-xl` 32px · `-full` 9999px |
| Border width | `--border-width-core-hairline` 0.5px · `-thin` 1px · `-thick` 2px · `-heavy` 4px |
| Duration | `--transition-duration-instant` 0s · `-fastest` 0.1s · `-fast` 0.2s · `-normal` 0.3s · `-slow` 0.4s · `-slower` 0.5s |
| Easing | `--transition-easing-linear`, `-ease`, `-ease-in`, `-ease-out`, `-ease-in-out`, `-bounce` |
| Breakpoints | `--breakpoint-s` 544px · `-m` 768px · `-l` 1012px · `-xl` 1280px |

> CSS variables can't be used inside `@media` queries. Breakpoints are for reference or JS (`getComputedStyle`); write the px value in your media queries.

## Upgrading from 0.1

0.2.0 renames most tokens; colours and font families keep their names. To keep the old names working while you rename, import the aliases after the tokens:

```css
@import "@mathieu.nauleau/tokens/css";
@import "@mathieu.nauleau/tokens/aliases"; /* remove once nothing uses a 0.1 name */
```

Each alias points at its replacement, e.g. `--space-small: var(--spacing-core-4)`, so you can rename one file at a time. Spacing, radius, motion, breakpoints, font sizes and line heights give exactly the same values as 0.1. The text style shorthands (`--font-heading-1` …) follow the new styles: some weights and line heights change, and `--font-label` becomes the overline, which adds tracking and uppercase.

### Changes within 0.2

- 0.2.1 renames the `display-lg` text style to `hero`: `--text-display-lg` → `--text-hero`, `--font-size-display-lg` → `--font-size-hero`.
- 0.2.2 renames the body styles so each size has a regular and a bold weight: `--text-body` → `--text-body-regular`, `--text-body-strong` → `--text-body-bold`, `--text-body-lg` → `--text-lead-regular`, and `--font-size-body-lg` → `--font-size-lead`. It also adds `--text-lead-bold`.
- 0.2.3 makes the overline 16px on screen instead of 14px. Print sizes don't change.

Each style's `-font-*` variables are renamed the same way. The old names are in `aliases.css`.

The aliases are removed in 0.3.0. To find what's left to rename, search your CSS for the names in `aliases.css`.

## License

MIT
