# 0006: Demonstrate first; replacing bamit.org is a longer-term goal

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

Is the goal to replace public.bamit.org (and www.bamit.org) with this site, and who controls the bamit.org DNS?

## Decision

Replacing the live BAMIT site is a longer-term goal. The short-term goal is to demonstrate the technique: what can be built with nothing but prompts. The site lives on the Bluehost temporary address ([decision 0005](0005-first-deploy-target.md)) until a domain switch is decided.

## Consequences

- No DNS changes are planned for now, so who controls the bamit.org DNS and who signs off before a switch can wait until that step.
- The "Going live on the real domain" steps in [DEPLOYMENT.md](../DEPLOYMENT.md) stay as a plan, not a task.
- Phase 6 in [REQUIREMENTS.md](../REQUIREMENTS.md) (review with BAMIT, then switch the domain) is deferred.
