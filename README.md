# Elisa's Personal Website

A simple, fast personal website built with [Astro](https://astro.build/). No server maintenance or database is required.

> For AI coding assistant instructions, see [AGENTS.md](AGENTS.md).

## How updates work

You don't need to know Git or coding to update this website:

1. **Ask your assistant** what you want changed (for example: *"Update my bio"*, *"Add a new post about my recent project"*, or *"Change my email address"*).
2. **Preview first.** Your assistant will build the site and show you a local preview link so you can check how it looks before anything goes live.
3. **Approve to publish.** Only after you say *"looks good"* is the change published to the live website.

## Where content lives

* **Bio, what I do, email, phone & social links:** [src/data/site.ts](src/data/site.ts)
* **Publications (articles, media, podcasts, translations):** Markdown files in [src/content/publications/](src/content/publications/) with local images in [src/assets/publications/](src/assets/publications/)
* **Colors & typography:** [BRAND.md](BRAND.md) and [src/styles/global.css](src/styles/global.css)

## Everyday commands

Requires Node.js `>=24` (see `.node-version`).

```bash
npm ci            # install exact dependencies
npm run dev       # start local preview server (shows drafts)
npm test          # unit tests
npm run verify    # type/Astro checks, unit tests, and production build
npm run preview   # preview the built production site locally
```

## Deploy

Pushing to `main` runs `.github/workflows/ci.yml` (`npm run verify`) and never publishes. To go live, run `.github/workflows/deploy.yml` by hand (Actions > Deploy to Hostinger > Run workflow, branch `main`): it runs `npm run verify` and syncs `dist/` to Hostinger over SSH. See [docs/hosting-setup.md](docs/hosting-setup.md) for initial secret setup.

## Related

Built and hosted by [telbin.dev](https://telbin.dev) ([source](https://github.com/Shiaulis/Website-telbin.dev)), on the same Astro and Hostinger setup. Shared rules for all telbin.dev projects (git workflow, agent setup, web stack) live in [telbin-home](https://github.com/Shiaulis/telbin-home), a private repo.
