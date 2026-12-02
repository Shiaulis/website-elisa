# Hosting Setup (Hostinger + GitHub Actions)

One-time setup performed by the maintainer before the first live deploy.

## 1. Domain configuration

The site URL is configured as `https://liisu.telbin.dev` in:

- `astro.config.mjs` (`site`)
- `src/layouts/BaseLayout.astro` (fallback `siteURL`)
- `src/pages/rss.xml.ts` (fallback `siteURL`)
- `src/data/site.ts` (`email`)
- `public/.htaccess` (`www.liisu.telbin.dev` → `https://liisu.telbin.dev` redirect)

On Hostinger, create the `liisu.telbin.dev` subdomain with SSL enabled and point `SSH_TARGET_DIR` below to that subdomain's `public_html` directory.

## 2. GitHub Repository Secrets

In GitHub **Settings → Secrets and variables → Actions**, add:

| Secret | Value |
| --- | --- |
| `SSH_HOST` | Hostinger SSH hostname or IP |
| `SSH_PORT` | Hostinger SSH port (usually `65002`) |
| `SSH_USER` | Hostinger SSH username |
| `SSH_TARGET_DIR` | Remote `public_html` path |
| `SSH_PRIVATE_KEY` | Dedicated deploy SSH private key |
| `SSH_KNOWN_HOSTS` | Output of `ssh-keyscan -p <port> <host>` |

## 3. Publishing

Changes are pushed directly to `main` (no pull requests). Do not require pull requests in branch protection. A push only runs CI. To publish, run **Actions > Deploy to Hostinger > Run workflow** (branch `main`). The deploy workflow runs `npm run verify` before uploading, so a failing check stops publishing.
