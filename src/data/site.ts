export interface Highlight {
	title: string;
	summary: string;
	year?: string;
}

export interface SocialLink {
	label: string;
	href: string;
}

export const site = {
	name: 'Elisa',
	fullTitle: 'Elisa — Personal Website',
	tagline: 'Notes, projects, and how to reach me.',
	description: 'Personal website of Elisa: background, selected work, writing, and contact information.',
	email: 'hello@elisa.example',
	location: 'Tallinn, Estonia',
	availability: 'Open to interesting conversations, collaborations, and coffee chats.',
	aboutIntro: [
		'Hello! I am Elisa. This is my corner of the internet where I share what I am working on, what I am learning, and how to get in touch.',
		'Replace these paragraphs in src/data/site.ts with your own story—no layout or code changes needed.',
	],
	highlights: [
		{
			title: 'Current focus',
			year: '2026',
			summary: 'A short 1–2 sentence description of your main project, role, or creative work.',
		},
		{
			title: 'Past work & community',
			year: '2024–2025',
			summary: 'Another highlight you are proud of—an event, initiative, or collaboration.',
		},
	] satisfies Highlight[],
	socialLinks: [
		{ label: 'LinkedIn', href: 'https://linkedin.com' },
		{ label: 'Instagram', href: 'https://instagram.com' },
	] satisfies SocialLink[],
} as const;
