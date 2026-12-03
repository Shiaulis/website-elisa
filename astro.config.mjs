// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { existsSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { frontMatterDay, lastCommitDay } from './sitemap-lastmod.mjs';

// <lastmod> of a sitemap URL: the publication's own date, or the last Git commit that touched the
// page's source or the content it lists, never the build time.
/** @param {string} pathname */
function lastModified(pathname) {
	const slug = /^\/publications\/([^/]+)\/$/.exec(pathname)?.[1];
	if (slug && existsSync(`src/content/publications/${slug}.md`)) return frontMatterDay(`src/content/publications/${slug}.md`);
	if (pathname.startsWith('/publications/')) return lastCommitDay('src/pages/publications', 'src/content/publications', 'src/data');
	const page = pathname === '/' ? 'index' : pathname.replaceAll('/', '');
	return lastCommitDay(`src/pages/${page}.astro`, 'src/data/site.ts');
}

// https://astro.build/config
export default defineConfig({
	site: 'https://liisu.telbin.dev',
	// Fonts are downloaded at build time and served locally (no external requests to Google Fonts).
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Plus Jakarta Sans',
			cssVariable: '--font-sans',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Source Serif 4',
			cssVariable: '--font-serif',
			weights: [400, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
	// Build-time <meta> CSP with sha256 hashes. Complemented by response headers in public/.htaccess
	// (including upgrade-insecure-requests on Apache so local http://localhost previews work in Safari).
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self'",
				"font-src 'self'",
				"connect-src 'self'",
			],
		},
	},
	// Shiki emits inline style="" attributes which the CSP above blocks.
	markdown: {
		syntaxHighlight: false,
	},
	integrations: [
		sitemap({
			serialize(item) {
				const lastmod = lastModified(new URL(item.url).pathname);
				return lastmod ? { ...item, lastmod } : item;
			},
			filter: (page) => !/^\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
