// Checks the catalog before every build: unique slugs, framework names, Go module paths and npm names,
// no dependency cycles, no broken links between packages, constructors, chains and docs, Ukrainian SEO
// for every page, and no em dash on the site.
//
// Usage: node tools/catalog/validate-catalog.mjs

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const json = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const packages = await json('src/data/catalog/packages.json');
const constructors = await json('src/data/catalog/constructors.json');
const chains = await json('src/data/catalog/chains.json');
const docs = await json('src/data/docs/docs.json');
const company = await json('src/data/company/company.json');
const STATUSES = ['planned', 'in-progress', 'released'];
const GROUPS = ['Core', 'Modules', 'Tooling', 'Clients'];
const MILESTONES = ['MVP', 'Later'];
const GO_MODULE = (slug) => `github.com/IT-Kamianets/${slug}`;
const NPM_NAME = (slug) => `@itkamianets/${slug}`;
const bySlug = new Map(packages.map((item) => [item.slug, item]));

assert.equal(bySlug.size, packages.length, 'Duplicate package slug');
assert.equal(new Set(constructors.map((item) => item.slug)).size, constructors.length);
assert.equal(new Set(chains.map((item) => item.slug)).size, chains.length);

const closure = (slug, visiting = new Set()) => {
	assert(bySlug.has(slug), `Unknown package: ${slug}`);
	assert(!visiting.has(slug), `Dependency cycle at ${slug}`);
	const next = new Set(visiting).add(slug);
	return new Set([slug, ...bySlug.get(slug).dependencies.flatMap((dep) => [...closure(dep, next)])]);
};

for (const item of packages) {
	assert(/^blockchain-[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug), `Non-framework package: ${item.slug}`);
	assert(!item.slug.startsWith('blockchain-constructor-'), `Constructors are not packages: ${item.slug}`);
	assert(GROUPS.includes(item.group), `Unknown group: ${item.group}`);
	assert(STATUSES.includes(item.status), `Unknown status: ${item.slug}`);
	assert(MILESTONES.includes(item.milestone), `Unknown milestone: ${item.slug}`);
	assert(item.buildsOn.length, `Say what ${item.slug} builds on`);
	if (item.language === 'go') {
		assert.equal(item.moduleId, GO_MODULE(item.slug), `Invalid Go module path: ${item.slug}`);
	} else {
		assert.equal(item.language, 'typescript', `Unknown language: ${item.slug}`);
		assert.equal(item.moduleId, NPM_NAME(item.slug), `Invalid npm name: ${item.slug}`);
	}
	assert(item.status !== 'released' || item.version, `Released without a version: ${item.slug}`);
	assert(item.status !== 'planned' || !item.current.length, `Planned with current features: ${item.slug}`);
	closure(item.slug);
	for (const slug of item.related) assert(bySlug.has(slug), `Broken related link: ${slug}`);
}

for (const item of constructors) {
	assert(/^blockchain-constructor-[a-z]+$/.test(item.repo), `Constructor repository: ${item.repo}`);
	assert(STATUSES.includes(item.status));
	for (const slug of [...item.packages, ...item.optional])
		assert(bySlug.has(slug), `Broken constructor reference: ${slug}`);
}

for (const item of chains) {
	assert(STATUSES.includes(item.status));
	assert(
		constructors.some((constructor) => constructor.slug === item.constructorSlug),
		`Unknown constructor for ${item.slug}: ${item.constructorSlug}`,
	);
	for (const slug of item.packages) assert(bySlug.has(slug), `Broken chain reference: ${slug}`);
	for (const part of item.parts) {
		assert(part.name.startsWith(`${item.slug}-`), `Chain repository must be <chain>-*: ${part.name}`);
		assert(!bySlug.has(part.name), `Chain repository in the framework catalog: ${part.name}`);
	}
}

const sectionId = (title) =>
	title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

for (const page of Object.values(docs)) {
	const ids = page.sections.map((section) => sectionId(section.title));
	assert.equal(new Set(ids).size, ids.length, `Duplicate section anchor: ${page.title}`);
	for (const block of page.sections.flatMap((section) => section.blocks)) {
		if (block.type === 'install')
			block.packages.forEach((slug) => assert(bySlug.has(slug), `Unknown package: ${slug}`));
		if (block.type === 'table')
			block.rows.forEach((row) => assert.equal(row.length, block.head.length, `Table row: ${page.title}`));
	}
}

// Every page has Ukrainian SEO: the catalog pages, the docs pages and the fixed pages.
const docsPages = await readFile(path.join(root, 'src/app/feature/docs/docs-pages.ts'), 'utf8');
const pages = [
	'/packages',
	...packages.map((item) => `/packages/${item.slug}`),
	'/constructors',
	...constructors.map((item) => `/constructors/${item.slug}`),
	'/chains',
	...chains.map((item) => `/chains/${item.slug}`),
	...[...docsPages.matchAll(/path: '([^']+)'/g)].map((match) => match[1]),
	'/development',
];
for (const page of pages) {
	assert(company.pageSeo[page]?.title && company.pageSeo[page]?.description, `No SEO for ${page}`);
}

async function* files(directory) {
	for (const entry of await readdir(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) yield* files(file);
		else if (entry.isFile()) yield file;
	}
}

// The site never uses the em dash, in any language or in SEO text.
for await (const file of files(path.join(root, 'src'))) {
	if (/\.(json|ts|html|md|txt)$/.test(file)) {
		assert(!(await readFile(file, 'utf8')).includes('—'), `Em dash in ${file}`);
	}
}

console.log(
	`Catalog valid: ${packages.length} framework packages, ${constructors.length} constructors, ${chains.length} chains, ${Object.keys(docs).length} documentation pages`,
);
