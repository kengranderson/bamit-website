# Deploying to Bluehost

**Status:** Draft 1 (2026-12-09). Nothing is deployed yet. Deploy code decided ([decision 0003](decisions/0003-public-deploy-script.md)); open questions 4 and 5 in [REQUIREMENTS.md](REQUIREMENTS.md) decide the details.

## What gets deployed

`npm run build` writes the finished site to `dist/`: one HTML file per page, hashed and minified JS and CSS, images, PDFs, `sitemap.xml`, `robots.txt`, `404.html` and an `.htaccess` for Apache (redirects, caching and compression). Deploying means making a folder on the web server hold exactly the contents of `dist/`.

## One-time Bluehost setup

1. **Turn on SSH.** In the Bluehost portal: **Websites → Manage → Files & Access** (labels vary over time) and switch **Shell Access** on. SFTP and rsync on shared hosting both need this, and only the main account user can use them.
2. **Pick the folder.** Either an addon domain's folder or a temporary domain's folder inside `public_html`. Use a folder that holds nothing else, so the site never mixes with another site's files.
3. **Plan HTTPS.** Bluehost issues free certificates per domain. A temporary address without a certificate can be checked over HTTP until the real domain is attached.

## Option 1: GitHub Actions over SSH (recommended)

Every merge to `main` builds the site and uploads it; every pull request does a **dry run** that shows what would change on the server without changing anything.

```text
merge to main → GitHub Actions: npm ci → npm run build → checks
             → rsync over SSH (pinned host key, dedicated key) into the site folder
             → fetch the site and confirm the new version is live
```

What it needs, all stored in a GitHub **environment** (for example `bluehost`) so that only the default branch can use them:

| Kind | Name | What |
|---|---|---|
| Secret | `DEPLOY_SSH_KEY` | A private key made only for this site's deploys |
| Secret | `DEPLOY_KNOWN_HOSTS` | The server's host key line, so the runner never trusts an unknown server |
| Secret | `NODE_AUTH_TOKEN` (or a named token) | To install `@blackfacts/ui` (see [PRIVATE-PACKAGES.md](PRIVATE-PACKAGES.md)) |
| Variable | `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_PORT` | The Bluehost SSH login (port 22) |
| Variable | `DEPLOY_PATH` | The site folder, relative to the account's home |
| Variable | `DEPLOY_URL` | The address to check after each deploy |

Safety rules the deploy follows (taken from the BlackFacts shared-hosting deploy, which already deploys other sites to Bluehost this way):

- It only ever writes inside the one site folder, and refuses a folder that belongs to another site.
- It backs up anything it would remove before the first deploy into a folder that already has files.
- Uploads switch over at the end (`rsync --delay-updates`), so visitors never see half a site.
- One deploy at a time.
- The dedicated key's `authorized_keys` line disables forwarding and terminals and can be revoked on its own.

**Which code runs the deploy:** a short script written in this repository, following the rules above ([decision 0003](decisions/0003-public-deploy-script.md)). A public repository cannot call the private BlackFacts action directly.

**Who commits the workflow file:** the AI assistant writes `.github/workflows/deploy.yml`, but its cloud GitHub access cannot push workflow files, so a person commits that one file (or runs a local session under their own Git login). This is logged in the prompt log as a manual step.

## Option 2: Manual upload by SFTP (fallback)

Build locally, then upload the contents of `dist\` with an SFTP client (for example WinSCP or FileZilla) using host = the Bluehost server, port 22, user = the account's cPanel user.

Build (PowerShell):

```powershell
Set-Location $HOME\source\repos\bamit-website; npm run build
```

Upload with the built-in OpenSSH `scp` (replace the placeholders):

```powershell
Set-Location $HOME\source\repos\bamit-website; scp -r .\dist\* <user>@<bluehost-host>:<site-folder>/
```

Good for a first look or an emergency fix. Its drawbacks: no history of what was deployed, stale files are not removed, and it depends on one person's machine.

## Option 3: FTP or cPanel File Manager (not recommended)

Plain FTP sends the password unencrypted, and uploading through File Manager is manual and error-prone. Use only if SSH cannot be turned on.

## Going live on the real domain

1. Deploy to a temporary address and have BAMIT review it.
2. Add `bamit.org` (and `www`, and/or `public` as decided) to the Bluehost account, pointing at the site folder.
3. Lower the DNS TTL a day ahead, then point the DNS records from Squarespace to Bluehost.
4. Issue the HTTPS certificate on Bluehost, then switch `DEPLOY_URL` to the real address.
5. Keep the Squarespace site available until the new one has been live and checked for a few days.

## References

- [Bluehost: SSH access](https://www.bluehost.com/help/article/ssh-access)
- [Bluehost: SFTP](https://www.bluehost.com/help/article/sftp)
