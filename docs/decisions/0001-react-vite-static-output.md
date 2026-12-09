# 0001: React + Vite, static output served anywhere

**Date:** 2026-12-09
**Status:** Accepted (stated by the project owner as the starting baseline)

## Question

What should the site be built with, and what should the build produce?

## Decision

Build the site with React and TypeScript, compiled by Vite. The build output is static, minified HTML, JavaScript and CSS that any web server can serve, with every page pre-rendered to its own HTML file.

## Why

- React is what the BlackFacts design system (`@blackfacts/ui`) is built for, so the site can reuse it.
- Vite is fast, widely used and well understood by AI coding assistants.
- Static output needs no server code or database, so it is cheap, secure and portable: Bluehost today, anywhere tomorrow.
- Pre-rendering keeps search engines and link previews working without JavaScript.

## Alternatives not chosen

- **Stay on Squarespace:** content stays locked in a hosted page builder, with no change history and no showcase value.
- **WordPress on Bluehost:** needs PHP, a database and ongoing security updates for a site with no server-side features.
- **A server-rendered framework (for example Next.js with a Node server):** needs a running server, which Bluehost shared hosting does not provide well.
