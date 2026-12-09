# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Version numbers are those of the npm package [`@mathieu.nauleau/tokens`](https://www.npmjs.com/package/@mathieu.nauleau/tokens), which follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Before 1.0.0, a minor bump (0.1 → 0.2) can break things; a patch bump (0.2.1 → 0.2.2) doesn't.

---

## [0.2.3] - 2026-12-06

### Changed
- Overline is 16px on screen instead of 14px (`--text-overline-font-size`, `--font-size-overline`: 0.875rem → 1rem). Its print size (12) doesn't change, so neither does the CV.

### Added
- In the repository, not the package: Bricolage Grotesque fonts in `resources/font/`, and the OFL licence for both fonts.

### Removed
In the repository, not the package:
- Montserrat and Product Sans from `resources/font/`: the tokens don't use them.
- `data/dictionary/foundations.css`, the old hand-written CSS that nothing built.
- `my-tokens/package-lock.json`: the package has no dependencies.

## [0.2.2] - 2026-12-06

### Changed
- Body styles renamed so each size has a regular and a bold weight: `--text-body` → `--text-body-regular`, `--text-body-strong` → `--text-body-bold`, `--text-body-lg` → `--text-lead-regular`, `--font-size-body-lg` → `--font-size-lead`. The old names stay in `aliases.css`.

### Added
- `--text-lead-bold`.

## [0.2.1] - 2026-12-06

### Changed
- `display-lg` text style renamed to `hero`: `--text-display-lg` → `--text-hero`, `--font-size-display-lg` → `--font-size-hero`. The old names stay in `aliases.css`.

## [0.2.0] - 2026-12-05

Breaking: most token names change. Import `aliases.css` to keep the 0.1 names working while you rename.

### Added
- One set of text styles for web and print (`data/typography.json`), with `font` shorthand variables (`--text-<style>`) and separate properties for each style.
- `cv.css`: the same variable names with print sizes, for the CV.
- `aliases.css`: the 0.1 names pointing at their replacements.
- JavaScript exports: `js/light.js` and `js/dark.js`.
- Dark theme on the `.dark` class.

### Changed
- All files are generated from `data/` with Style Dictionary (`npm run build`), and rebuilt before every publish.
- Colours and font families keep their names. The colours now point at a raw palette that is also available (`--color-core-*`).
- Spacing, radius, motion and breakpoints renamed (e.g. `--space-small` → `--spacing-core-4`); their values don't change.
- Text styles renamed from `--font-*` to `--text-*`; some weights and line heights change.

## [0.1.0] - 2026-11-22

### Added
- First release of `@mathieu.nauleau/tokens`: colours, spacing, radius, motion, breakpoints and text styles in one hand-written `tokens.css`.
- In the repository: SVG icons with their Figma export presets, and fonts.
