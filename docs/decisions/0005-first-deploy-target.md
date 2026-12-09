# 0005: First deploy target is a Bluehost temporary-domain folder

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

Which hosting account and folder should the site deploy to first?

## Decision

The project owner's Bluehost shared-hosting account, into a temporary-domain folder under `public_html` (a `website_<id>` folder that Bluehost creates for a new site). The exact folder, host and user are configuration, stored as GitHub environment variables (`DEPLOY_PATH`, `DEPLOY_HOST`, `DEPLOY_USER`), not in the repository.

## Consequences

- The site is reviewed on Bluehost's temporary address before any real domain points at it.
- If the folder already holds files (for example a Bluehost welcome page), the first deploy backs them up before replacing them, as required by [decision 0003](0003-public-deploy-script.md).
- Attaching the real domain is a later, separate step (see [DEPLOYMENT.md](../DEPLOYMENT.md)).
