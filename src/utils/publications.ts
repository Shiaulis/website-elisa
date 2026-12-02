import { getCollection, type CollectionEntry } from 'astro:content';
import type { PublicationCategoryId } from '../data/publications';

export async function getSortedPublications(includeDrafts: boolean): Promise<CollectionEntry<'publications'>[]> {
	const items = await getCollection('publications', ({ data }) => includeDrafts || !data.draft);
	return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getCategoryCounts(
	posts: CollectionEntry<'publications'>[],
): Record<'all' | PublicationCategoryId, number> {
	const counts: Record<'all' | PublicationCategoryId, number> = {
		all: posts.length,
		articles: 0,
		interviews: 0,
		'audio-video': 0,
		translations: 0,
	};
	for (const post of posts) {
		counts[post.data.category] += 1;
	}
	return counts;
}
