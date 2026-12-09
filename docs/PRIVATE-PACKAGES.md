# Using private BlackFacts packages from a public repository

**Status:** Decided 2026-12-09: option A, reproducible by reading for now ([decision 0002](decisions/0002-private-packages-read-only-reproducible.md)).

## The situation

- This repository is **public**, so anyone can read it and anyone's pull request runs its workflows.
- The site should be built with two **private** BlackFacts assets:
  - **BlackFacts UI** (`@blackfacts/ui`): the React design system (theme, layout, components), built with Vite on React 19, MUI 9, Emotion and React Router 7. It is already published as an npm package to **GitHub Packages** (`npm.pkg.github.com`).
  - **BlackFacts tools**: a private repository of scripts and GitHub Actions, including a deploy action for Bluehost-style shared hosting.
- Nothing private may be committed here: no source code from the private repos and no tokens or keys.

## Options for the design system (`@blackfacts/ui`)

### A. Install from GitHub Packages with a token (recommended)

The package is installed like any npm package, from GitHub's registry instead of npmjs.com.

How it works:

1. A committed `.npmrc` tells npm where `@blackfacts` packages live and to read the token from an environment variable:

   ```ini
   @blackfacts:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
   ```

   This is the same file the `@blackfacts/ui` repository itself uses. It contains no secret.

2. **On a workstation**, each developer creates a GitHub personal access token (classic) with only the `read:packages` scope and sets it as `NODE_AUTH_TOKEN` before `npm ci`. GitHub Packages supports only classic tokens for npm, and needs a token even to install public packages.

3. **In GitHub Actions**, the workflow passes a repository secret as `NODE_AUTH_TOKEN`. Two ways to provide it:
   - Grant this repository read access in the package's **Manage Actions access** settings and use the built-in `GITHUB_TOKEN`. This avoids a long-lived token, but GitHub may only allow repositories from the package owner's organization here, and this repo lives under a personal account.
   - Otherwise, store a classic token with `read:packages` as a secret (for example `BLACKFACTS_PACKAGES_TOKEN`). Use a token from an account that has read access to the package and nothing else it does not need.

Tradeoffs:

| For | Against |
|---|---|
| Already how `@blackfacts/ui` is published, so nothing new to set up on that side | Anyone without access to the package cannot run `npm ci` |
| Versioned: the site pins a version and upgrades on purpose | Workflows triggered from forks get no secrets, so pull requests from forks cannot build in CI |
| No private source code in this repo, only the built package in `node_modules` (which is never committed) | A classic token reaches every package the account can read, so it should belong to a low-privilege account |
| Standard npm workflow that any AI assistant knows | |

### B. Git submodule of the private repository

The design system repo is added as a submodule and built locally.

- Public visitors see the submodule's name and commit, but cannot clone it, so the repo does not build for them either.
- Every build must compile the design system as well, and CI needs a token or deploy key that can clone a private repo.
- Mixing two repos' histories makes the prompt log harder to follow.

**Not recommended.** It has the same access problem as A, with more moving parts.

### C. Copy (vendor) the built package into this repository

Commit the built `dist/` of `@blackfacts/ui` into this repo.

- Anyone could build the site.
- But it publishes the design system's compiled code under this repo's MIT License, copies go stale, and updates are manual.

**Not recommended** unless the design system is meant to become public anyway, in which case D is cleaner.

### D. Publish `@blackfacts/ui` publicly on npmjs.com

- Anyone can install it with no token, so the site is fully reproducible and pull requests from forks can build in CI.
- But it makes the design system public, which is a business decision for BlackFacts, not a technical one.

### E. A fallback build without the private packages

Keep a thin adapter layer in this repo so that, without a token, the site builds with plain MUI and a basic theme instead of `@blackfacts/ui`.

- Outsiders can build a working (plainer) site, and the prompt log stays fully reproducible.
- But it adds code and testing for a second path, and the fallback drifts from the real design over time.

## Recommendation

**Use option A now.** It needs no new infrastructure, keeps all private code private, and is the standard, documented way to consume a private npm package.

Then decide (open question 1) how outsiders reproduce the work:

- If reproducibility by anyone is essential to the demonstration, the strongest answer is **D** (publish the design system) and the cheapest is **E** (a fallback theme).
- If it is enough that outsiders can **read and follow** every prompt and decision, while only BlackFacts collaborators can build the exact site, **A alone** is fine. **This is what was chosen for now.**

## BlackFacts tools (scripts and actions)

BlackFacts tools is a repository of scripts, not an npm package, so the options are different:

- **Run the scripts from a local clone** on a workstation that has access. Nothing enters this repo. Good for one-off tasks such as setting up deploy keys.
- **Call a private action from this repo's workflows.** GitHub does not allow this: actions in a private repository can only be shared with other private repositories in the same organization.
- **Copy the action into this repo.** Works, but makes that copy public. Acceptable only if its owner agrees, and it should carry a note saying where it came from and how to refresh it.
- **Write the small equivalent here.** The deploy step is essentially "build, rsync over SSH with a pinned host key, then check the site answers". That is a few dozen lines and can be public from day one.

For the deploy, the last option was chosen ([decision 0003](decisions/0003-public-deploy-script.md)). Details are in [DEPLOYMENT.md](DEPLOYMENT.md).

## Security rules

- Never commit a token, key or password. `.npmrc` uses `${NODE_AUTH_TOKEN}` only.
- Use read-only scopes (`read:packages`) for installing.
- Never print secrets in workflow logs, and never run untrusted pull-request code with secrets (do not use `pull_request_target` for builds).
- Rotate any token that is ever pasted into a chat, an issue or a log.

## References

- [GitHub Docs: Working with the npm registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
- [GitHub Docs: Sharing actions and workflows from your private repository](https://docs.github.com/en/actions/sharing-automations/sharing-actions-and-workflows-from-your-private-repository)
