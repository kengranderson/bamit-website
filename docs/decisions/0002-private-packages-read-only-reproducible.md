# 0002: Private packages from GitHub Packages; reproducible by reading for now

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

Should people without access to the private BlackFacts packages be able to build the site?

## Options considered

1. **Read-only reproducible for now.** Anyone can read and follow every prompt and decision, but only people with a package token can build the exact site.
2. **Add a fallback public build.** Without a token, the site builds with plain MUI and a basic theme.
3. **Publish `@blackfacts/ui` publicly** on npm so anyone can install it.

## Decision

Option 1. `@blackfacts/ui` is installed from GitHub Packages with a read-only token (`NODE_AUTH_TOKEN`), locally and in GitHub Actions. No fallback build for now.

## Why

- It works today with how `@blackfacts/ui` is already published, with nothing new to set up.
- Either of the other options can be added later without redoing the site.

## Consequences

- Outsiders can follow the whole process but cannot run `npm ci` without access to the package.
- Pull requests from forks cannot build in CI, because forks do not receive secrets.

See [PRIVATE-PACKAGES.md](../PRIVATE-PACKAGES.md).
