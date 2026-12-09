# bamit-website

Website for the Black Alumni of MIT (BAMIT), rebuilt in the open.

> **Status:** Requirements done, scaffold next. No site code yet. Read [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) for what will be built and [docs/decisions/](docs/decisions/) for why.

This repository has two jobs at the same time:

1. **Be the BAMIT website.** A modern rebuild of [public.bamit.org](https://public.bamit.org/) that is fast, easy to change and cheap to host.
2. **Be a public demonstration of how it was built.** The site is built using nothing but prompts to an AI coding assistant plus minor configuration, and every step is written down so that anyone can reproduce it.

## Goals

### Small picture: a better BAMIT website

The current site runs on Squarespace. It works, but changing it means clicking through a page builder, the content is locked inside a hosted service, and there is no history of what changed or why.

The new site should be:

- **Modern.** Responsive on phones, tablets and desktops, accessible, and quick to load.
- **Easy to build.** One command builds the whole site.
- **Easy to manage.** Pages, events, newsletters and leadership lists live as plain text files in this repository. Updating the site means editing a file (or asking an AI assistant to), and every change is reviewed and recorded in Git.
- **Portable.** The build output is plain, minified HTML, JavaScript and CSS that any web server can serve. It is published to Bluehost first, but nothing ties it to Bluehost.
- **Faithful.** It keeps the current site's content, structure and links, so nothing that people have bookmarked or shared breaks.

### Big picture: a reproducible, prompt-built project

This project is also a public showcase of what a small team can do with modern AI-assisted engineering: demonstrating real technical leadership by doing the work in the open.

- **Built with prompts.** The code is written by an AI coding assistant from plain-language prompts. People supply goals, decisions, review and a small amount of configuration (accounts, secrets, DNS).
- **Documented as it happens.** Each working session's prompts, decisions and results are logged in [docs/prompts/](docs/prompts/) and [docs/decisions/](docs/decisions/), so the history explains not only what was built but how.
- **Reproducible.** Someone else should be able to follow this README and the prompt log to build an equivalent site for their own organization.
- **Reusable assets.** The site is built from the BlackFacts design system and tools, showing how shared private building blocks speed up new projects. See [Using the private BlackFacts packages](#using-the-private-blackfacts-packages) for how that works in a public repository.

Both goals are worked on in parallel: every change to the site comes with the documentation of how it was made.

## How the site is built

| Layer | Choice |
|---|---|
| Language | TypeScript |
| UI | React, with the BlackFacts design system (`@blackfacts/ui`, built on MUI) |
| Build tool | Vite |
| Output | Static, pre-rendered, minified HTML, JS and CSS in `dist/` (one HTML file per page, so pages work without JavaScript for search engines and link previews) |
| Content | Markdown and JSON files in the repository (pages, events, newsletters, people) |
| Hosting | Any static web server. First target: Bluehost shared hosting |
| Deploys | GitHub Actions, uploading over SSH (rsync) on every merge to `main` |

The details and the reasons for each choice are in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Prerequisites

To **read along or reproduce the approach**, you need only a GitHub account and an AI coding assistant.

To **build this site locally** you need:

| What | Version | Notes |
|---|---|---|
| [Git](https://git-scm.com/downloads) | any recent | |
| [Node.js](https://nodejs.org/) | 22 LTS or newer | npm comes with it |
| A GitHub personal access token (classic) with the `read:packages` scope | | Only needed to install the private `@blackfacts/ui` package. See [docs/PRIVATE-PACKAGES.md](docs/PRIVATE-PACKAGES.md) |
| An AI coding assistant | | This project uses [Claude Code](https://claude.com/claude-code). Any capable assistant can follow the same prompts |

To **deploy** you also need a hosting account with SSH access (Bluehost or similar). See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Getting started

> The site code does not exist yet, so these steps describe how it will work once the first build lands. They will be checked and updated then.

Clone the repository (PowerShell on Windows):

```powershell
Set-Location $HOME\source\repos; git clone https://github.com/kengranderson/bamit-website.git
```

Or on macOS or Linux:

```bash
cd ~/source/repos && git clone https://github.com/kengranderson/bamit-website.git
```

Make your package token available for this terminal session (PowerShell). Replace the placeholder with your own token and never commit it:

```powershell
$env:NODE_AUTH_TOKEN = "<your-token-with-read:packages>"
```

Install, run locally, and build:

```powershell
Set-Location $HOME\source\repos\bamit-website; npm ci
```

```powershell
Set-Location $HOME\source\repos\bamit-website; npm run dev
```

```powershell
Set-Location $HOME\source\repos\bamit-website; npm run build
```

The finished site is written to `dist\` and can be copied to any web server.

## Using the private BlackFacts packages

The site uses the BlackFacts design system (`@blackfacts/ui`) and BlackFacts tools, which are private, while this repository is public. In short:

- `@blackfacts/ui` is installed from **GitHub Packages** (`npm.pkg.github.com`). The repository's `.npmrc` points the `@blackfacts` scope there and reads the token from the `NODE_AUTH_TOKEN` environment variable, so no secret is ever committed.
- On your machine, you set `NODE_AUTH_TOKEN` yourself. In GitHub Actions, it comes from a repository secret.
- Only built packages are installed. The private source code is never copied into this repository.
- People without access to the private packages can still read and follow every prompt and decision, but need package access to build the exact site ([decision 0002](docs/decisions/0002-private-packages-read-only-reproducible.md)).

The options considered (GitHub Packages, git submodules, vendoring, a public npm release), their tradeoffs and the recommendation are in [docs/PRIVATE-PACKAGES.md](docs/PRIVATE-PACKAGES.md).

## Deploying

The plan is for GitHub Actions to build the site and upload it to Bluehost over SSH on every merge to `main`, with a dry run on every pull request. A manual upload by SFTP is the fallback. Options, setup steps and the move from a temporary address to the real domain are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Repository layout

```text
README.md                  this file
docs/
  REQUIREMENTS.md          what the site must do, constraints, open questions
  PRIVATE-PACKAGES.md      using private BlackFacts packages from a public repo
  DEPLOYMENT.md            publishing to Bluehost
  decisions/               one short record per decision (why, alternatives)
  prompts/                 the prompt log: what was asked in each session and what came of it
spikes/
  theming/                 proof of concept: re-skin the site by swapping one CSS file (12 themes, 3 layouts)
```

Folders for the site itself (`src/`, `content/`, `public/`) arrive with the first build.

## How to contribute or reproduce

1. Read [docs/prompts/](docs/prompts/) from the first session onward to see how each part was requested.
2. Read [docs/decisions/](docs/decisions/) for why things are the way they are.
3. To propose a change, open an issue or pull request. If an AI assistant wrote the change, include the prompt you used in the pull request description so the log stays complete.

## License

[MIT](LICENSE). The license covers the code and documentation in this repository. BAMIT's name, logo, photos and written content belong to BAMIT, are used here with permission, and are not covered by the MIT License.
