# 0003: Deploy with a small public script written in this repo

**Date:** 2026-12-09
**Status:** Accepted (decided by the project owner)

## Question

A public repository cannot call the private BlackFacts shared-hosting deploy action. Should we copy that action into this repo, or write a small equivalent here?

## Options considered

1. **Write a small public script here.** An rsync-over-SSH deploy built in this repo, following the same safety rules.
2. **Copy the BlackFacts action in.** Reuse the tested action, but the copy becomes public and must be kept in sync with the original.

## Decision

Option 1. The deploy is written in this repository, by prompt, in the open.

## Why

- BlackFacts tools stays private.
- Building the deploy by prompt adds to the public demonstration.
- The job is small: build, rsync over SSH with a pinned host key and a dedicated key, then check the site answers.

## Safety rules the script must follow

- Write only inside the one site folder, and refuse a folder that belongs to another site (marker file).
- Back up existing files before the first deploy into a folder that already has files.
- Dry run on every pull request; real deploys only from `main`.
- Upload with `rsync --delay-updates` so pages switch over together.
- One deploy at a time.
- Pinned host key; a dedicated deploy key whose `authorized_keys` line disables forwarding and terminals.
- Verify over HTTP that the new version is live.

See [DEPLOYMENT.md](../DEPLOYMENT.md).
