# Session 2026-12-09-01: Goals, requirements and README

**Tool:** Claude Code (cloud session started from a Claude project)

## Prompt

Lightly cleaned up from voice transcription:

> I want to use this website to clone the public BAMIT website and publish it. Let's publish directly to Bluehost, because this website has multiple purposes: not just being the website, but being a public project that others can view to see how we're building it. So there's a larger vision. There's the short-term goal of having a modern, easy-to-build, easy-to-manage website. There is a larger goal of demonstrating dominance in tech. And I want to achieve both of those.
>
> First, I want to end up building this using work from BlackFacts tools and BlackFacts UI, which are both private. So I need you to help me understand how to set things up so that I can use those assets in order to build things.
>
> And then I want the overall structure. I want to achieve these two goals in parallel: to build the site using nothing but prompts and minor configuration, and to document how this was built in such a way that other people can reproduce it.
>
> So let's first get our requirements figured out, get all those lined up, get those documented. Everything I'm saying right now, I'm going to want in the README that explains the direct and indirect, small-picture and big-picture goals, how to get started, what the prerequisites and requirements are, and so on.
>
> I'm okay starting off with the idea that we're going to build React sites that get compiled with Vite, but the resulting code is compressed HTML, JavaScript and CSS that can be served anywhere. That is the background. But let's get to our requirements first, and we'll go from there.

## What the assistant did

1. Surveyed the current site: Squarespace, 126 URLs in its sitemap (68 pages, 58 events), no forms, payments through PayPal and Zelle links.
2. Checked how the private BlackFacts packages are published: `@blackfacts/ui` is on GitHub Packages and needs React 19, MUI 9, Emotion and React Router 7. BlackFacts tools already has a shared-hosting deploy action used for Bluehost.
3. Wrote [README.md](../../README.md), [REQUIREMENTS.md](../REQUIREMENTS.md), [PRIVATE-PACKAGES.md](../PRIVATE-PACKAGES.md) and [DEPLOYMENT.md](../DEPLOYMENT.md), and started this prompt log.

## Follow-up prompt

Lightly cleaned up from voice transcription:

> In the main README, it's a little too much leaving the door open to get a lot of my time taken teaching folks how to do stuff, which is not something I can afford to do. So let's remove any reference to how to contribute. This is a demonstration project for folks to see how websites are being built in 2026. This is not a class. It could go in a lot of different directions, but that's going to be based on the number of people who get involved, and the people will come before the commitments.

Result: removed the "How to contribute" section and wording that invited outside contributions, and added a short "About this project" note.

## Manual steps

None yet.

## Decisions

- [0002](../decisions/0002-private-packages-read-only-reproducible.md): reproducible by reading for now (chosen from a decision card).
- [0003](../decisions/0003-public-deploy-script.md): write a small public deploy script here (chosen from a decision card).
- [0004](../decisions/0004-bamit-content-approved.md): BAMIT content approved for the public repo (chosen from a decision card).
- [0005](../decisions/0005-first-deploy-target.md): first deploy to a temporary-domain folder on the owner's Bluehost account (answered in chat).
- [0006](../decisions/0006-domain-switch-later.md): demonstrate first; replacing bamit.org is longer term (answered in chat).
- [0007](../decisions/0007-announcements-as-news.md): announcements become News posts; drafts dropped (chosen from a decision card).
- [0008](../decisions/0008-pixel-perfect-baseline-with-theme-switcher.md): pixel-perfect baseline with a modernized look one drop-down away (answered in chat).
- [0009](../decisions/0009-repo-stays-personal.md): repository stays under the personal account (chosen from a decision card).

All open questions in [REQUIREMENTS.md](../REQUIREMENTS.md) are now decided.
