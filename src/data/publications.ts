export type PublicationCategoryId = 'articles' | 'interviews' | 'audio-video' | 'translations';
export type PublicationLanguageId = 'et' | 'en';

export interface PublicationCategory {
	id: PublicationCategoryId;
	label: string;
	shortLabel: string;
	href: string;
	description: string;
}

export interface PublicationLanguage {
	id: PublicationLanguageId;
	label: string;
	href: string;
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

export const publicationLanguages: readonly PublicationLanguage[] = [
	{
		id: 'et',
		label: 'Estonian',
		href: '/publications/language/et/',
	},
	{
		id: 'en',
		label: 'English',
		href: '/publications/language/en/',
	},
] as const;

export const publicationCategoryById = Object.fromEntries(
	publicationCategories.map((cat) => [cat.id, cat]),
) as Record<PublicationCategoryId, PublicationCategory>;

export const publicationLanguageById = Object.fromEntries(
	publicationLanguages.map((lang) => [lang.id, lang]),
) as Record<PublicationLanguageId, PublicationLanguage>;

export function getPublicationsUrl(
	category?: PublicationCategoryId,
	language?: PublicationLanguageId,
): string {
	if (category && language) return `/publications/${category}/${language}/`;
	if (category) return `/publications/${category}/`;
	if (language) return `/publications/language/${language}/`;
	return '/publications/';
}
