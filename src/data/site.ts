export interface WorkArea {
	title: string;
	summary: string;
}

export interface SocialLink {
	label: string;
	href: string;
}

export const site = {
	name: 'Elisa Jakson',
	fullTitle: 'Elisa Jakson — Naiskodukaitse, Crisis Preparedness & International Cooperation',
	tagline: 'Development & Communications Specialist at Naiskodukaitse (Women’s Voluntary Defence Organization, Estonia).',
	description:
		'Personal website of Elisa Jakson: work at Naiskodukaitse (NKK), the Ole valmis! crisis-preparedness app, international outreach, and media contact.',
	email: 'elisa.jakson@naiskodukaitse.ee',
	phone: '+372 5383 0773',
	phoneHref: 'tel:+37253830773',
	location: 'Estonia',
	availability:
		'Open to media inquiries, international partner collaborations, and speaking invitations on Naiskodukaitse and civil crisis preparedness.',
	aboutIntro: [
		'I am Elisa Jakson, a development and communications specialist at Naiskodukaitse (NKK)—Estonia’s Women’s Voluntary Defence Organization, part of the Estonian Defence League (Kaitseliit).',
		'My work connects crisis preparedness, public communication, and international cooperation: helping households prepare practically for emergencies while representing Estonia’s whole-of-society defence model to media and partners abroad.',
		'I am one of the core people behind the “Ole valmis!” (“Be Ready!”) mobile application and continue to support its development and outreach alongside public relations, international partnerships, and the annual “Anname au!” (Blue Hepatica) veteran support campaign.',
	],
	whatIDo: [
		{
			title: 'Development & Communications at Naiskodukaitse',
			summary:
				'Supporting volunteer public relations across Estonia, writing for Kaitse Kodu!, and leading nationwide initiatives such as the “Anname au!” (Blue Hepatica) veteran support campaign.',
		},
		{
			title: '“Ole valmis!” Crisis-Preparedness App',
			summary:
				'Co-creating and championing Naiskodukaitse’s official emergency-readiness app—offering practical survival guides, home checklists, and hazard alerts in Estonian, English, and Russian.',
		},
		{
			title: 'Crisis Preparedness & Safety Training',
			summary:
				'Helping households prepare for emergencies through public “Ole valmis!” safety camps, new volunteer training formats, and practical advice on radio, television, and podcasts.',
		},
		{
			title: 'International Cooperation & Outreach',
			summary:
				'Coordinating Naiskodukaitse’s international outreach, hosting foreign delegations, and sharing Estonia’s whole-of-society civil-defence model with partner organizations and media abroad.',
		},
	] as readonly WorkArea[],
	socialLinks: [
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/elisa-jakson-82531057/' },
		{ label: 'Facebook', href: 'https://www.facebook.com/jaksonelisa' },
	] satisfies SocialLink[],
} as const;
