import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { site } from '../src/data/site.ts';

describe('site configuration', () => {
	it('has non-empty core profile fields', () => {
		assert.ok(site.name.trim().length > 0);
		assert.ok(site.fullTitle.trim().length > 0);
		assert.ok(site.description.trim().length > 0);
		assert.ok(site.email.includes('@'));
		assert.ok(site.highlights.length > 0);
	});
});

describe('writing posts', () => {
	const writingDir = join(import.meta.dirname, '..', 'src', 'content', 'writing');
	const files = readdirSync(writingDir).filter((name) => name.endsWith('.md'));

	it('has at least one starter post', () => {
		assert.ok(files.length > 0);
	});

	for (const file of files) {
		it(`${file} has required frontmatter fields`, () => {
			const raw = readFileSync(join(writingDir, file), 'utf8');
			const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
			assert.ok(match, `${file} is missing YAML frontmatter`);
			const frontmatter = match[1];
			assert.match(frontmatter, /^title:\s*.+/m);
			assert.match(frontmatter, /^description:\s*.+/m);
			assert.match(frontmatter, /^pubDate:\s*.+/m);
		});
	}
});
