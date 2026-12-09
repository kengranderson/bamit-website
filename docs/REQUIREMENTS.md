# Requirements

**Status:** Draft 2 (2026-12-09). All open questions are decided; each answer is recorded in [decisions/](decisions/) and reflected here. Next: phase 2 (scaffold).

## 1. Goals

| | Goal | How we will know it is met |
|---|---|---|
| G1 | A modern, easy-to-manage BAMIT website that can replace the Squarespace site at public.bamit.org (the replacement itself is a longer-term goal) | Every current page has an equivalent, the site scores 90+ in Lighthouse for performance, accessibility, best practices and SEO, and a content change is a one-file edit |
| G2 | Hosted on Bluehost, with output that can be served anywhere | `npm run build` produces a self-contained `dist/` folder that works when copied to any static web server |
| G3 | Built using only prompts and minor configuration | Every code change traces to a prompt in [prompts/](prompts/); hand edits are limited to configuration (secrets, DNS, hosting settings) and are logged |
| G4 | Reproducible by others | A newcomer can follow the README and prompt log to set up, build and deploy an equivalent site |
| G5 | Built on the BlackFacts design system and tools | `@blackfacts/ui` provides the theme and components; BlackFacts tooling is used where it fits (for example the deploy) |

## 2. The current site (inventory, 2026-12-09)

public.bamit.org is a Squarespace site. Its sitemap lists **126 URLs**:

- **68 pages**, including the main sections and many one-off announcement pages.
- **58 event pages** under `/events/YYYY/M/D/slug`, plus the `/events` listing.

**Main navigation:** Who We Are, Highlights, Make an Impact, K12 STEM (external: bamitk12stem.org), Travel, Legacy, Blog (external: medium.com/bamit-review), Join, Donate. There is also a draft-looking "New Page" link in the navigation.

**Home page sections:** hero, Our Mission, Our Vision, Our Organization (Members, Events, Legacy), Our Leadership, featured highlights (Black Graduate Celebration, Educational Counselors, Research Slam, Ghana, South Africa, K-12 STEM).

**Footer:** contact email, Facebook group, Events, Blog, Join, By-Laws (PDF), Code of Ethics (PDF), Committees, Newsletter Archives, Annual Reports, Contact Us.

**Other main pages:** Events, Legacy, Newsletter Archives, Annual Reports, Committees, Capstone and Capstone Sponsorship, Travel (with payment and terms pages), EC Campaign, yearly pages (2023 to 2026), board and nomination pages, annual conference recaps and photo galleries.

**What the site does not do itself:** there are no forms and no on-site payments. Donations and travel payments are links to PayPal hosted buttons and Zelle. Event registration links go to the MIT Alumni community site. The blog is on Medium. Some newsletters and documents are links to Google Drive and the MIT Alumni community site.

**Assets:** images on the Squarespace CDN, two PDFs hosted on the site (By-Laws, Code of Ethics), and Adobe Typekit fonts.

This matters because a site with no server-side features can become a fully static site with no loss of function.

## 3. Functional requirements

### Content and pages

- **F1.** Rebuild every page that is linked from the navigation, footer or home page, with the same content.
- **F2.** Keep the existing URL paths (for example `/who-we-are`, `/events/2025/7/5/bamit-trip-to-south-africa-july-2025`). Where a path must change, add a permanent (301) redirect.
- **F3.** Events are data: one file per event (title, date and time, location, description, image, registration link). The site generates the events list (upcoming and past) and each event page from those files, plus "add to calendar" links.
- **F4.** Newsletters, annual reports, highlights, committees and leadership are data files too, so adding one is a single new entry.
- **F5.** Announcement pages (the one-off pages) become News posts: Markdown files with a small header (title, date, image), served at their original URLs, with a News listing page ([decision 0007](decisions/0007-announcements-as-news.md)).
- **F6.** Copy images and the hosted PDFs into the repository so the site no longer depends on Squarespace. Optimize images at build time (modern formats, responsive sizes).
- **F7.** Keep all external links (PayPal, Zelle, MIT Alumni community, Medium, Facebook, K12 STEM site) working.
- **F8.** Draft or unused pages from the current site (such as "New Page" and "home2") are not rebuilt; their URLs redirect to the home page ([decision 0007](decisions/0007-announcements-as-news.md)).

### Design

- **F9.** Use `@blackfacts/ui` for the theme, layout and components, adapted to BAMIT's brand (logo, colors, typography).
- **F10.** Responsive from 360px phones to wide desktops, with a mobile menu.
- **F11.** Meet WCAG 2.2 AA: keyboard navigation, focus states, contrast, alt text on every image, landmarks and headings.
- **F12.** The default look reproduces the current site pixel for pixel. A drop-down switches to a modernized look (cleaner spacing, tight mobile layout) rendered from the same content ([decision 0008](decisions/0008-pixel-perfect-baseline-with-theme-switcher.md)).
- **F12a.** Visual regression checks compare the baseline with screenshots of the current site at phone, tablet and desktop widths.

### Search engines and sharing

- **F13.** Every page is pre-rendered to its own HTML file with a title, description, canonical URL and Open Graph/Twitter tags, so search engines and link previews work without JavaScript.
- **F14.** Generate `sitemap.xml` and `robots.txt`.
- **F15.** A custom 404 page.

## 4. Non-functional requirements

- **N1. Static output.** The build writes plain, minified, hashed HTML, JS and CSS to `dist/`. No server code, no database, no PHP.
- **N2. Host independence.** The output runs on any static host. Host-specific files (such as Apache `.htaccess` for redirects, caching and compression on Bluehost) are generated alongside it and are harmless elsewhere.
- **N3. Performance.** Lighthouse 90+ in every category on mobile; the home page ships under 200 KB of JavaScript (compressed).
- **N4. Security.** No secrets in the repository. Tokens and keys live in environment variables locally and in GitHub secrets in CI. Deploys use a dedicated SSH key that can only upload to the site folder. HTTPS everywhere.
- **N5. Reviewable changes.** All changes go through pull requests. Every pull request builds the site and runs checks (type check, lint, link check, accessibility check) before it can merge.
- **N6. One-command build.** `npm ci` then `npm run build` on Windows, macOS or Linux.
- **N7. Maintainability.** Content editors never touch React code. Adding a page, event or newsletter is documented in a short "how to update the site" guide.
- **N8. Traceability.** Each working session adds an entry to [prompts/](prompts/) with the prompts given, what was produced, and any manual steps. Each significant choice adds a record to [decisions/](decisions/).

## 5. Technical baseline

| Area | Baseline | Why |
|---|---|---|
| Framework | React 19 + TypeScript | Required by `@blackfacts/ui` and the stated baseline |
| Build | Vite | Stated baseline; also what `@blackfacts/ui` is built with |
| Components | `@blackfacts/ui` on MUI 9 and Emotion | Reuse the BlackFacts design system |
| Routing and pre-rendering | React Router 7 with static pre-rendering (no server) | `@blackfacts/ui` already depends on React Router 7, and its pre-render option writes one HTML file per route, which satisfies F13 and N1 |
| Content | Markdown with front matter, plus JSON or YAML data files | Editable by people and by AI assistants, diffs cleanly in Git |
| Node.js | 22 LTS or newer | Current LTS line |
| CI | GitHub Actions | Free for public repositories, and where the deploy runs |

## 6. Constraints and special cases

- **C1. Public repository, private dependencies.** This repo is public, but `@blackfacts/ui` and BlackFacts tools are private. Anyone without access cannot install `@blackfacts/ui`, and secrets are not given to workflows triggered by pull requests from forks, so outside contributions cannot run the full build in CI. See [PRIVATE-PACKAGES.md](PRIVATE-PACKAGES.md).
- **C2. Private GitHub Actions cannot be called from a public repository.** The BlackFacts shared-hosting deploy action lives in a private repository, so this repo cannot call it directly. An equivalent small deploy script is written here instead ([decision 0003](decisions/0003-public-deploy-script.md)). See [DEPLOYMENT.md](DEPLOYMENT.md).
- **C3. Workflow files.** The AI assistant's cloud GitHub access cannot push files under `.github/workflows/`. Those files are written by the assistant but committed by a person (or by a local session using a person's own Git login). This is one of the "minor configuration" steps and will be logged.
- **C4. Bluehost is Apache shared hosting.** Client-side routes need real HTML files or rewrite rules; pre-rendering (F13) avoids the issue. SSH must be turned on in the Bluehost portal before SFTP or rsync work.
- **C5. Content ownership.** BAMIT's text, photos and logo belong to BAMIT. Copying them into this public repository is approved ([decision 0004](decisions/0004-bamit-content-approved.md)).
- **C6. Domain.** bamit.org currently points to Squarespace. The new site launches on a temporary address first; switching the real domain is a separate, deliberate step.

## 7. Out of scope (for now)

- Member log-in, member directories or anything that needs accounts.
- On-site payments or donations (we keep linking to PayPal and Zelle).
- A visual content editor (CMS). Content is edited as files, by hand or by prompt. A Git-based CMS can be added later if needed.
- Moving the blog off Medium.
- Rebuilding the separate K12 STEM site.

## 8. Phases

1. **Requirements** (this document) and decisions on the open questions.
2. **Scaffold:** Vite + React + `@blackfacts/ui` project, `.npmrc`, CI build check, prompt log.
3. **Content import:** a script that reads the current site and writes content files and images into the repo, then a human review of what was imported.
4. **Pages and design:** layouts and every page from section 3.
5. **Deploy to a Bluehost temporary address,** with dry runs on pull requests.
6. **Later:** review with BAMIT, fixes, then switch the bamit.org domain ([decision 0006](decisions/0006-domain-switch-later.md)).
7. **Write-up:** the "how to reproduce this" guide, drawn from the prompt log.

## 9. Open questions (all decided)

Asked one at a time; the answers are in [decisions/](decisions/).

1. ~~**Can outsiders build it?**~~ Decided: reproducible by reading for now; building needs package access. See [decision 0002](decisions/0002-private-packages-read-only-reproducible.md).
2. ~~**Deploy action.**~~ Decided: write a small public deploy script here. See [decision 0003](decisions/0003-public-deploy-script.md).
3. ~~**Content permission.**~~ Decided: approved ([decision 0004](decisions/0004-bamit-content-approved.md)). Who signs off before a domain switch waits until that step ([decision 0006](decisions/0006-domain-switch-later.md)).
4. ~~**Hosting target.**~~ Decided: a temporary-domain folder on the owner's Bluehost account ([decision 0005](decisions/0005-first-deploy-target.md)).
5. ~~**Domain.**~~ Decided: demonstrate first on the temporary address; replacing bamit.org is longer term ([decision 0006](decisions/0006-domain-switch-later.md)).
6. ~~**Drafts and one-off pages.**~~ Decided: announcements become News posts at their URLs; drafts are dropped ([decision 0007](decisions/0007-announcements-as-news.md)).
7. ~~**Brand.**~~ Decided: pixel-perfect baseline plus a modernized look one drop-down away ([decision 0008](decisions/0008-pixel-perfect-baseline-with-theme-switcher.md)).
8. ~~**Repository home.**~~ Decided: stays under the personal account ([decision 0009](decisions/0009-repo-stays-personal.md)).
