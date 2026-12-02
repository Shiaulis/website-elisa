import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().min(1),
			description: z.string().min(1),
			category: z.enum(['articles', 'interviews', 'audio-video', 'translations']),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			language: z.enum(['et', 'en']),
			publisher: z.string().min(1),
			role: z.string().min(1),
			sourceUrl: z.url(),
			reprints: z.array(z.string().min(1)).optional(),
			cover: image().optional(),
			coverAlt: z.string().min(1).optional(),
			draft: z.boolean().optional(),
			tags: z.array(z.string().min(1)).optional(),
		}),
});

export const collections = { publications };
