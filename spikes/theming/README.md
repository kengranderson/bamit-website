# Theming spike: skin the whole site by swapping one CSS file

**Status:** Spike (2026-12-09). Throwaway code to prove the approach before the real site is scaffolded. The ideas, not necessarily the files, carry into the site.

## What it shows

The BAMIT home page (real content from public.bamit.org) plus a token reference page, with a panel holding two dropdowns:

- **Theme** (12 choices): colors, fonts and shape. Each one is a single file in [`public/themes/`](public/themes/).
- **Layout** (3 choices): spacing, type scale and grid density. Each one is a single file in [`public/layouts/`](public/layouts/).

Picking an option changes one `<link>` element's `href`. Nothing else happens: no rebuild, no reload, no JavaScript styling. Any theme works with any layout, so 12 × 3 = 36 looks come from 15 small files.

| Themes | Layouts |
|---|---|
| **BAMIT Classic** (baseline: the current site's look), BAMIT Refresh, BlackFacts, Cardinal & Gray, Midnight (dark), Harbor, Forest, Sunrise, Plum, Slate, Sandstone, High Contrast | **Classic spacing** (measured from the current site), Clean (more air, cards, fluid type), Compact (tight mobile) |

The choice is kept in the address bar (`?theme=midnight&layout=compact`), so a look can be shared as a link, and in the browser's local storage.

![All 12 themes with the Classic layout](docs/themes-contact-sheet.jpg)

![The three layouts on a phone, BAMIT Refresh theme](docs/layouts-mobile.jpg)

![The Clean layout with four themes](docs/clean-layout.jpg)

The token reference page lists every role with its current value and runs the contrast checks live ([screenshot](docs/token-reference.jpg)).

> Screenshots were taken in a sandbox that cannot reach the Squarespace image server, so photos show as blank boxes. In a normal browser the photos load.

## How it works

The design follows the principles of the BlackFacts design system (`@blackfacts/ui`), not its colors:

1. **Two layers of tokens.** A theme file defines *roles* (`--color-page`, `--color-text`, `--color-action`, `--color-on-action`, `--color-chrome`, `--color-on-chrome`, …), not raw palette names. Pages use roles only, so a theme can change any color without touching a page.
2. **Every fill has a matching "on" color.** `--color-action` comes with `--color-on-action`, `--color-chrome` with `--color-on-chrome`, `--color-inverse` with `--color-on-inverse`. Readability is designed in, not checked page by page.
3. **No hard-coded colors outside a theme file.** `scripts/check-no-hardcoded-colors.mjs` fails the build if a color literal appears in `src/`, a layout file or `index.html`.
4. **Contrast is a test.** `scripts/check-theme-contrast.mjs` checks every theme for all 23 required roles and checks 18 text/background pairs against WCAG AA (4.5:1 for text, 3:1 for focus rings and the logo). A theme that fails cannot build. The token reference page shows the same checks live in the browser.
5. **Colors and layout are separate concerns.** Theme files never set sizes; layout files never set colors or fonts.

### The files

```text
index.html                     two <link> tags: themes/<id>.css and layouts/<id>.css
public/themes/*.css            12 themes: --color-*, --font-*, weights, tracking, radii, shadows
public/layouts/*.css           3 layouts: --space-*, --size-*, --fs-*, --lh-*, --cols-*, --card-*, --nav-*
src/styles/site.css            all page styles, written only with var(--...)
src/skins.ts                   the dropdown lists and applySkin(), the whole switching mechanism
src/content/home.ts            home page content copied from public.bamit.org
src/pages/HomePage.tsx         the home page
src/pages/TokensPage.tsx       every role, its current value, and live contrast checks
scripts/                       the two checks above
```

### Adding a theme

1. Copy a theme file in `public/themes/` and change the values. Keep every `--color-*` role.
2. Add one line to the `themes` list in `src/skins.ts`.
3. Run `npm run check`. Fix any pair it reports.

## The baseline and its known gaps

**BAMIT Classic + Classic spacing** is meant to match the current site as closely as possible. The colors, sizes, letter spacing and measurements were read from the live site's computed styles at a 1440px window. Known differences:

- **Fonts.** The current site uses Adobe Fonts (Adobe Garamond Pro and Futura PT Condensed). BAMIT Classic loads the same fonts from the project's own Adobe Fonts web project, with free Google look-alikes (EB Garamond and Barlow Condensed) behind them in case the Adobe project is ever off. The Adobe project ID in the theme file is not a secret: every visitor's browser sees it.
- **Logo.** Redrawn as SVG so it can take theme colors. The official logo file arrives with the content import.
- **Contrast.** The current header (white text on a 40% teal wash) and footer links (40% white on dark gray) do not meet WCAG AA. Classic keeps them, marked as known exceptions in the theme file, so the baseline stays faithful. **BAMIT Refresh** is the same identity with those fixed.
- **Images** are linked from the current site's image server for this spike. The content import copies them into the repository.

## Run it

Needs Node.js 22 or newer. No private packages are used, so no token is needed.

```powershell
Set-Location $HOME\source\repos\bamit-website\spikes\theming; npm ci
```

```powershell
Set-Location $HOME\source\repos\bamit-website\spikes\theming; npm run dev
```

Then open the address it prints. `npm run build` runs both checks and writes a static copy to `dist/`.

## What this means for the real site

- The site scaffold can use the same contract: a CSS file of role variables per theme. `@blackfacts/ui` builds an MUI theme, and an MUI theme can be pointed at CSS variables (its CSS-variables mode), so MUI components and plain CSS could follow one switch. How well that works with `@blackfacts/ui`'s own theme builder needs checking during the scaffold.
- [Decision 0008](../../docs/decisions/0008-pixel-perfect-baseline-with-theme-switcher.md) (pixel-perfect baseline, modern look one drop-down away) maps directly onto this: the baseline is BAMIT Classic + Classic spacing, and a modernized look is any other theme with the Clean or Compact layout. Which modern look becomes the second option is just a choice of files.
- Pre-rendered pages would load the baseline files by default (decision 0008), and the inline script in `index.html` switches before the first paint when a visitor has picked another look.
