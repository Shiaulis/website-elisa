// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// TODO: Replace with Elisa's real domain before launch (and update public/.htaccess).
	site: 'https://elisa.example',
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
	// Build-time <meta> CSP with sha256 hashes. Complemented by response headers in public/.htaccess.
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self'",
				"font-src 'self'",
				"connect-src 'self'",
				'upgrade-insecure-requests',
			],
		},
	},
	// Shiki emits inline style="" attributes which the CSP above blocks.
	markdown: {
		syntaxHighlight: false,
	},
	integrations: [
		sitemap({
			filter: (page) => !/^\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
