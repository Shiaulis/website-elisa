import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getSortedPublications } from '../utils/publications';

export const GET: APIRoute = async (context) => {
	const siteURL = context.site ?? new URL('https://liisu.telbin.dev');
	const posts = await getSortedPublications(false);

	return rss({
		title: site.name,
		description: site.description,
		site: siteURL,
		xmlns: { atom: 'http://www.w3.org/2005/Atom' },
		customData: [
			'<language>en-us</language>',
			`<atom:link href="${new URL('/rss.xml', siteURL).href}" rel="self" type="application/rss+xml"/>`,
		].join(''),
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/publications/${post.id}/`,
			categories: [post.data.category, ...(post.data.tags ?? [])],
		})),
	});
};
