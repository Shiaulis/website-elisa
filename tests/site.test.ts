import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { publicationCategories, publicationLanguages } from '../src/data/publications.ts';
import { site } from '../src/data/site.ts';

describe('site configuration', () => {
	it('has non-empty core profile fields', () => {
		assert.ok(site.name.trim().length > 0);
		assert.ok(site.fullTitle.trim().length > 0);
		assert.ok(site.description.trim().length > 0);
		assert.ok(site.email.includes('@'));
		assert.ok(site.phone.trim().length > 0);
		assert.ok(site.phoneHref.startsWith('tel:'));
		assert.ok(site.socialLinks.length > 0);
		for (const link of site.socialLinks) {
			assert.ok(link.label.trim().length > 0);
			assert.ok(link.href.startsWith('https://'));
		}
		assert.ok(site.whatIDo.length > 0);
		for (const item of site.whatIDo) {
			assert.ok(item.title.trim().length > 0);
			assert.ok(item.summary.trim().length > 0);
		}
	});

	it('defines publication categories', () => {
		assert.equal(publicationCategories.length, 4);
		for (const cat of publicationCategories) {
			assert.ok(cat.id.length > 0);
			assert.ok(cat.label.length > 0);
			assert.ok(cat.href.startsWith('/publications/'));
		}
	});

	it('defines publication languages', () => {
		assert.equal(publicationLanguages.length, 2);
		for (const lang of publicationLanguages) {
			assert.ok(lang.id === 'et' || lang.id === 'en');
			assert.ok(lang.label.length > 0);
			assert.ok(lang.href.startsWith('/publications/language/'));
		}
	});
});

describe('publications', () => {
	const pubDir = join(import.meta.dirname, '..', 'src', 'content', 'publications');
	const files = readdirSync(pubDir).filter((name) => name.endsWith('.md'));

	it('has publications present', () => {
		assert.ok(files.length > 0);
	});

	for (const file of files) {
		it(`${file} has required frontmatter fields`, () => {
			const raw = readFileSync(join(pubDir, file), 'utf8');
			const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
			assert.ok(match, `${file} is missing YAML frontmatter`);
			const frontmatter = match[1];
			assert.match(frontmatter, /^title:\s*.+/m);
			assert.match(frontmatter, /^description:\s*.+/m);
			assert.match(frontmatter, /^category:\s*"(articles|interviews|audio-video|translations)"/m);
			assert.match(frontmatter, /^pubDate:\s*.+/m);
			assert.match(frontmatter, /^language:\s*"(et|en)"/m);
			assert.match(frontmatter, /^publisher:\s*.+/m);
			assert.match(frontmatter, /^role:\s*.+/m);
			assert.match(frontmatter, /^sourceUrl:\s*"https?:\/\/.+"/m);
			assert.doesNotMatch(frontmatter, /^tags:\s*\[[^\]]*"(?:english|estonian|en|et)"/m);
		});
	}
});
