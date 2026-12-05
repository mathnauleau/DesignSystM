# ☞ DesignSystM

Welcome to **DesignSystM** — my personal design system playground.  
(Yes, the **M** stands for **Mathieu** ✌️).  

This repo is where I explore, experiment, and learn about building a design system from the ground up.  
It’s not about being “production-perfect” — it’s about **ideation, iteration, and fun**.



## Purpose

- 📚 **Learning**: deep dive into design systems, tokens, and multi-platform thinking  
- 🧪 **Experimenting**: trying out different approaches, tools, and structures  
- 💡 **Ideating**: shaping concepts for future, more robust systems  



## 📂 Structure (work in progress)

The repo separates **foundations** (the building blocks) from **components** (the UI pieces).  
Here’s the current (and evolving) structure:

```bash
designsystm/
│
├── data/                       # Design tokens: the single source of truth
│   ├── global.json             # Primitives: raw colours, spacing, radius, borders, motion, breakpoints
│   ├── light.json              # Light theme: semantic colours (text, background, action, ...)
│   ├── dark.json               # Dark theme: the same names, dark values
│   ├── typography.json         # Text styles: 12 roles, with screen and print sizes
│   ├── aliases.json            # Old 0.1 token names → new names (removed in 0.3.0)
│   ├── themes.json             # Theme definitions (light / dark = global + theme)
│   ├── $metadata.json          # Token set order (Tokens Studio)
│   ├── build-tokens.mjs        # Builds colours + foundations, one theme at a time
│   ├── typography.config.mjs   # Style Dictionary config for the text styles
│   ├── build-package.mjs       # Assembles the npm package in my-tokens/
│   └── dictionary/             # Old hand-written foundations CSS (not built, outdated)
│
├── my-tokens/       # npm package @mathieu.nauleau/tokens (its CSS and JS are generated)
│
├── components/      # One md file per component spec (start from _template.md)
│
├── resources/       # Brand assets
│   ├── font/        # Inter, Montserrat, Product Sans
│   └── icon/        # SVG icons + Figma export presets
│
├── doc/             # Guides
│   ├── singleSourceOfTruth.md
│   ├── storybook.md
│   └── versioning.md
│
├── foundations.md   # Foundations overview
├── components.md    # Components overview
├── roadmap.md       # What's next
└── CHANGELOG.md
```



## 🚀 Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) 22 or later and npm.

Install the build tools ([Style Dictionary](https://styledictionary.com) is a dev dependency, no global install needed):

```bash
npm install
```



## 🔁 How it works

Edit the JSON in `data/`, run the build, and every product gets the same tokens:

```
data/*.json  ──npm run build──▶  data/build/  ──▶  my-tokens/ (npm package)  ──▶  portfolio, CV, ...
```

- **Never edit generated CSS or JS.** `data/build/` and the package's CSS/JS are rebuilt from the JSON and aren't committed.
- **Colours** have a light and a dark theme with the same names. Light is on `:root`; dark only overrides, under `.dark`.
- **Text styles** are one set of roles (`display` … `caption`) with two size sets: **screen** (rem) for the web and **print** (pt) for the CV. Both use the same variable names, so CSS written for one works with the other.



## 💻 Useful command lines

```bash
npm run build              # everything below, in order
npm run build:tokens       # colours + foundations → data/build/css, data/build/js
npm run build:typography   # text styles → data/build/typography
npm run build:package      # assembles my-tokens/ from data/build
```

| Output | Contents |
| --- | --- |
| `data/build/css/light.css` | Colours and foundations, light theme, on `:root` |
| `data/build/css/dark.css` | Dark colour overrides, on `.dark` |
| `data/build/js/light.js`, `dark.js` | The same tokens as ES6 exports |
| `data/build/typography/web.css` | Text styles, screen sizes |
| `data/build/typography/cv.css` | Text styles, print sizes (CV layout px: 1px prints as 1pt) |
| `my-tokens/tokens.css` | Web bundle: light + dark colours, foundations, screen text styles |
| `my-tokens/cv.css` | Print bundle: light colours, foundations, print text styles |
| `my-tokens/aliases.css` | Old 0.1 names pointing at the new ones |

To publish the package (it rebuilds first, automatically):

```bash
cd my-tokens && npm publish --otp=<code>
```



## 📦 Using the tokens

The tokens are published on npm as [`@mathieu.nauleau/tokens`](https://www.npmjs.com/package/@mathieu.nauleau/tokens):

```bash
npm install @mathieu.nauleau/tokens
```

```css
@import "@mathieu.nauleau/tokens/css";   /* web */
@import "@mathieu.nauleau/tokens/cv";    /* print (CV) */
```

See [my-tokens/README.md](my-tokens/README.md) for usage, dark mode, the token list and upgrading from 0.1.



## 🤝 Contributing

Right now, **DesignSystM** is a personal side project.  
That said, I love feedback, inspiration, or fun ideas. If you stumble here, feel free to:
- Open an issue
- Suggest a cool experiment
- Share your own learnings

Pull requests follow the [PR template](.github/PULL_REQUEST_TEMPLATE.md): remember to update the [CHANGELOG](CHANGELOG.md).  
Versioning follows [Semantic Versioning](https://semver.org/), see [doc/versioning.md](doc/versioning.md).



## ☝️ Note

This repo is **work in progress**. Expect half-baked ideas, scrappy experiments, and sudden shifts in structure.  
That’s the point.  

## 📌 Resources

Various inspiring links or repos.
- https://turborepo.com/docs (Use pseudo-code to describe each component)
- [fluttericon.com](https://www.fluttericon.com)
- [Style Dictionary](https://styledictionary.com)

## 🪄 Figma Plugins
- [SVG Export](https://www.figma.com/community/plugin/814345141907543603/svg-export)
- [Fill rule](https://www.figma.com/community/plugin/771155994770327940)


Made with <❤> by Mathieu
