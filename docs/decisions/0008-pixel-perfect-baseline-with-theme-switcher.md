# 0008: Pixel-perfect baseline, with a modern look one drop-down away

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

Should the new site keep BAMIT's current look, or get a refresh?

## Decision

Both, side by side:

- **Baseline:** the default look reproduces the current public.bamit.org **pixel for pixel**: layout, colors, fonts, spacing and images.
- **Modernized:** a drop-down on the site switches to a cleaner version of the same content: better spacing, a tight mobile layout, and the BlackFacts design system's polish.

How the switching works is being worked out in a separate spike.

## Why

The site is a demonstration of what is possible with nothing but prompts. Showing an exact replica and a modernized version of the same content, one click apart, makes that point directly.

## Consequences

- Content is kept separate from presentation: every page renders from the same content files in either look.
- Visual regression checks compare the baseline against screenshots of the current site at desktop, tablet and phone widths.
- The modernized look must still meet every requirement (accessibility, performance, pre-rendered HTML). The baseline must meet them where it can without changing how it looks.
- The chosen look should persist across pages, and the pre-rendered HTML should load in the baseline look by default.
