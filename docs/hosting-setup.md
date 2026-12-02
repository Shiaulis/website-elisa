# Hosting Setup (Hostinger + GitHub Actions)

One-time setup performed by the maintainer before the first live deploy.

## 1. Domain placeholders

Replace `https://elisa.example` with Elisa's real domain in:

- `astro.config.mjs` (`site`)
- `src/layouts/BaseLayout.astro` (fallback `siteURL`)
- `src/pages/rss.xml.ts` (fallback `siteURL`)
- `src/data/site.ts` (`email`)
- `public/.htaccess` (uncomment and update the `www` → apex redirect)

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

## 3. Branch Protection on `main`

Enable branch protection for `main`:

- Require a pull request before merging (squash-merge only, delete branches on merge).
- Require status check `verify` (from `.github/workflows/ci.yml`) to pass.
- Require 1 approval (`@Shiaulis` via `.github/CODEOWNERS`).
