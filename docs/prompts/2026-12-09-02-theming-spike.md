# Session 2026-12-09-02: Theming spike

**Tool:** Claude Code (cloud session started from a Claude project)

## Prompt

Lightly cleaned up from voice transcription:

> Generate a spike for different color schemes. Based on the principles, if not the colors, of the BlackFacts UI, I want to make sure that the color palette and the pages are structured in a way where the website can be skinned by just picking a different CSS file. And I want you to generate about a dozen different themes that can be picked from a drop-down, just to show how easy it is.

A follow-up from the requirements discussion ([decision 0008](../decisions/0008-pixel-perfect-baseline-with-theme-switcher.md)) shaped it:

> I want the baseline to look pixel perfect, but as per a spike that I just asked to be created, I want to be one drop-down away from cleaner spacing, tight mobile layout, all that good stuff. Just because, again, this is a demonstration of what's possible.

## What the assistant did

1. Reviewed the BlackFacts design system's theming conventions: themes as a small set of named roles, a readable "on" color for every fill, no hard-coded colors in components, and contrast checks that block a failing theme.
2. Measured the current home page in a browser (computed colors, fonts, sizes, letter spacing and positions at a 1440px window) and copied its content.
3. Built [spikes/theming/](../../spikes/theming/): a small Vite + React + TypeScript app with the BAMIT home page and a token reference page, styled only through CSS variables.
4. Wrote 12 theme files (colors, fonts, shape) and 3 layout files (spacing, type scale, grids). The baseline pair, BAMIT Classic + Classic spacing, reproduces the current site; the others show modernized looks. Two drop-downs swap the files live.
5. Added two checks that run before every build: no color literals outside theme files, and WCAG AA contrast for 18 text/background pairs in every theme.

## Result

- [spikes/theming/README.md](../../spikes/theming/README.md) explains the approach, the files, how to add a theme, and screenshots.
- Known gaps in the baseline: the current site's Adobe fonts are replaced by free look-alikes, the logo is redrawn as SVG, and images are still linked from the current site.

## Manual steps

None.

## Decisions

None new. The spike implements the switching mechanism that [decision 0008](../decisions/0008-pixel-perfect-baseline-with-theme-switcher.md) calls for. Whether to license the original Adobe fonts for the new site is an open question.
