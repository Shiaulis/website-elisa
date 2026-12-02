import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export const GET: APIRoute = async (context) => {
	const siteURL = context.site ?? new URL('https://elisa.example');
	const posts = (await getCollection('writing', ({ data }) => !data.draft))
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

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
			link: `/writing/${post.id}/`,
			categories: post.data.tags,
		})),
	});
};
