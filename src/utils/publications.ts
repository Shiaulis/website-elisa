import { getCollection, type CollectionEntry } from 'astro:content';
import type { PublicationCategoryId, PublicationLanguageId } from '../data/publications';

export async function getSortedPublications(includeDrafts: boolean): Promise<CollectionEntry<'publications'>[]> {
	const items = await getCollection('publications', ({ data }) => includeDrafts || !data.draft);
	return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getCategoryCounts(
	posts: CollectionEntry<'publications'>[],
	activeLanguage?: PublicationLanguageId,
): Record<'all' | PublicationCategoryId, number> {
	const scoped = activeLanguage ? posts.filter((p) => p.data.language === activeLanguage) : posts;
	const counts: Record<'all' | PublicationCategoryId, number> = {
		all: scoped.length,
		articles: 0,
		interviews: 0,
		'audio-video': 0,
		translations: 0,
	};
	for (const post of scoped) {
		counts[post.data.category] += 1;
	}
	return counts;
}

export function getLanguageCounts(
	posts: CollectionEntry<'publications'>[],
	activeCategory?: PublicationCategoryId,
): Record<'all' | PublicationLanguageId, number> {
	const scoped = activeCategory ? posts.filter((p) => p.data.category === activeCategory) : posts;
	const counts: Record<'all' | PublicationLanguageId, number> = {
		all: scoped.length,
		et: 0,
		en: 0,
	};
	for (const post of scoped) {
		counts[post.data.language] += 1;
	}
	return counts;
}
