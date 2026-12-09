# 0009: The repository stays under the owner's personal account

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

Where should this repository live long term?

## Decision

Keep it at `kengranderson/bamit-website`.

## Why

It is already set up and public, and GitHub can transfer it to an organization later while redirecting the old links.

## Consequences

- Private BlackFacts packages are read with a token from an account that has access ([decision 0002](0002-private-packages-read-only-reproducible.md)), since granting package access to repositories outside the BlackFacts organization may not be possible.
