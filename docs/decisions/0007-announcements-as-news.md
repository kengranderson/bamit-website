# 0007: One-off announcement pages become News posts; drafts are dropped

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

What should happen to the current site's draft pages and one-off announcement pages?

## Options considered

1. **Keep them as News posts.** Announcements become dated News posts at their same URLs; drafts are dropped.
2. **Copy everything as is,** including drafts and the stray "New Page" menu link.
3. **Drop the one-off pages** and redirect their links to the home page.

## Decision

Option 1.

## Consequences

- Each one-off announcement page becomes a Markdown News post with a date, title and image, served at its **original URL** so shared links keep working.
- A News listing page shows them newest first.
- Draft or unused pages (such as "New Page" and "home2") are not rebuilt, and the "New Page" link leaves the menu. Their old URLs redirect to the home page.
- The content import lists which pages it classed as main pages, News posts or drafts, for a human check.
