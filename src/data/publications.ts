export type PublicationCategoryId = 'articles' | 'interviews' | 'audio-video' | 'translations';

export interface PublicationCategory {
	id: PublicationCategoryId;
	label: string;
	shortLabel: string;
	href: string;
	description: string;
}

export const publicationCategories: readonly PublicationCategory[] = [
	{
		id: 'articles',
		label: 'Articles & Essays',
		shortLabel: 'Articles',
		href: '/publications/articles/',
		description:
			'Articles and essays authored or co-authored by Elisa Jakson in Kaitse Kodu!, yearbooks, and Estonian press.',
	},
	{
		id: 'interviews',
		label: 'Media & Interviews',
		shortLabel: 'Media & Interviews',
		href: '/publications/interviews/',
		description:
			'Profiles, news features, and expert interviews in Estonian and international media.',
	},
	{
		id: 'audio-video',
		label: 'Podcasts & Video',
		shortLabel: 'Podcasts & Video',
		href: '/publications/audio-video/',
		description:
			'Podcast episodes, radio interviews, and television appearances on crisis preparedness and Naiskodukaitse.',
	},
	{
		id: 'translations',
		label: 'Book Translations',
		shortLabel: 'Translations',
		href: '/publications/translations/',
		description: 'Books translated from English into Estonian by Elisa Jakson.',
	},
] as const;

export const publicationCategoryById = Object.fromEntries(
	publicationCategories.map((cat) => [cat.id, cat]),
) as Record<PublicationCategoryId, PublicationCategory>;
