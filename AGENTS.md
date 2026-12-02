# AGENTS.md

Personal website for Elisa, built as a static [Astro](https://astro.build/) site in TypeScript with vanilla CSS and zero client-side JavaScript. Hosted on Hostinger (Apache) from `dist/`.

## Overview

- **Audience & communication:** The website owner is not a developer and does not use Git or GitHub directly. Explain proposed and completed changes in plain, everyday language without Git/DevOps jargon, and state which pages are affected.
- **Single source of truth:** Keep `README.md` for people and `AGENTS.md` for agents; link rather than duplicating. Move deep setup notes to `docs/`.

## Commands

Node `>=24` (`.node-version`, CI uses Node 24). Use `npm` and keep `package-lock.json` in sync.

```bash
npm ci            # install exact dependencies
npm run dev       # local dev server at http://localhost:4321 (includes draft posts)
npm test          # single gate: astro check + unit tests + production build
npm run preview   # serve the built dist/ locally
```

`npm test` is the verification gate and must pass with 0 errors and 0 warnings before opening a PR or asking the owner to review.

## Layout

- `astro.config.mjs`: site URL, self-hosted fonts (Astro Fonts API), `<meta>` CSP, sitemap.
- `src/data/site.ts`: owner profile, bio paragraphs, highlights, email, and social links.
- `src/content/writing/*.md`: blog/writing posts (schema in `src/content.config.ts`).
- `src/layouts/BaseLayout.astro`: shared `<head>`, SEO, Open Graph, JSON-LD, color-scheme meta, skip link.
- `src/components/`: `Header.astro` and `Footer.astro`.
- `src/pages/`: `index.astro`, `about.astro`, `contact.astro`, `404.astro`, `writing/`, `rss.xml.ts`.
- `src/styles/global.css`: design tokens (light/dark via `prefers-color-scheme` and `light-dark()`) and layout styles.
- `public/`: static files copied verbatim (`favicon.svg`, `.htaccess`).
- `tests/`: `node:test` checks for site data and post frontmatter.

## Conventions

- **Content edits first:** Prefer editing `src/data/site.ts` or `src/content/writing/*.md` rather than duplicating copy inside `.astro` templates.
- **CSP & fonts:** Keep every asset local. Never load Google Fonts, external scripts, or inline `style="..."` attributes (blocked by the build-time CSP). Shiki syntax highlighting stays off.
- **Accessibility & themes:** Keep semantic landmarks (`<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`), `aria-current="page"`, `:focus-visible` rings, `prefers-reduced-motion` support, and WCAG AA contrast (`>= 4.5:1` text, `>= 3:1` UI indicators) in both light and dark modes.
- **Dates:** Format dates with `timeZone: 'UTC'` via `src/utils/date.ts`.
- **Dependencies:** Do not add new npm dependencies without explicit approval.

## Git workflow

- Default branch is `main`. Never push directly to `main` and never force-push.
- Do all work on a short topic branch (e.g., `elisa/update-bio` or `andi/fix-header`).
- **Mandatory preview gate before publishing:** Whenever a change affects the rendered site, run `npm test`, start `npm run preview`, give the owner the preview URL and the exact pages to check (or screenshots), and wait for their explicit OK before merging. Always stop the `astro preview` process afterwards.
- Open PRs ready for review (not draft: CodeRabbit skips drafts), using `.github/pull_request_template.md` and a short imperative PR title. Squash-merge only after CI is green and the owner has approved.
- Keep GitHub Actions pinned to full commit SHAs with a `# vX.Y.Z` version comment.

## Safety

- Never commit secrets, `.env` files, personal phone numbers/private addresses not meant to be public, or raw server details.
- Never run deploy/release commands or push to `main` without explicit approval.
- Never mention or expose hosting credentials.
