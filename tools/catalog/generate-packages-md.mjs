// Writes src/assets/packages.md, served at https://chain.itkamianets.com/packages.md: every package of
// the framework in one Markdown file, for developers and AI agents choosing packages for a new chain.
// Generated from the same catalog as the website (src/data/catalog), so the two never disagree.
// Runs before every build; edit the catalog, not the output.
//
// Usage: node tools/catalog/generate-packages-md.mjs

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const readJson = async (file) => JSON.parse(await readFile(path.join(rootDir, file), 'utf8'));

const packages = await readJson('src/data/catalog/packages.json');
const constructors = await readJson('src/data/catalog/constructors.json');
const chains = await readJson('src/data/catalog/chains.json');
const company = await readJson('src/data/company/company.json');

const siteUrl = (company.siteUrl || 'https://chain.itkamianets.com').replace(/\/$/, '');
const orgUrl = 'https://github.com/IT-Kamianets';

const STATUS = { planned: 'planned', 'in-progress': 'in progress', released: 'released' };
const MILESTONE = { MVP: 'first release', Later: 'after the first release' };

const GROUPS = [
	{ name: 'Core', text: 'Shared conventions every other package builds on.' },
	{ name: 'Modules', text: 'Cosmos SDK modules compiled into a chain binary.' },
	{ name: 'Tooling', text: 'Chain configuration and testing for developers. Never part of a running node.' },
	{ name: 'Clients', text: 'Libraries applications use to talk to a chain.' },
];

const usedBy = (slug) =>
	packages.filter((item) => item.dependencies.includes(slug)).map((item) => item.slug);
const anchor = (slug) => `#${slug.replace(/[^a-z0-9-]/g, '')}`;
const link = (slug) => `[\`${slug}\`](${anchor(slug)})`;
const list = (items) => items.map((item) => `- ${item}`).join('\n');
const FENCE = '```';
const install = (item) =>
	item.language === 'go' ? `go get ${item.moduleId}@latest` : `npm install ${item.moduleId}`;
const fenceLanguage = (item) =>
	item.example.startsWith('#') ? (item.example.includes('yaml') ? 'yaml' : 'sh') : item.language === 'go' ? 'go' : 'ts';

const apiTable = (item) =>
	item.api.length
		? [
				'',
				item.status === 'planned' ? '**API (planned names):**' : '**API:**',
				'',
				'| Member | What it does |',
				'|---|---|',
				...item.api.map((entry) => `| \`${entry.name.replace(/\|/g, '\\|')}\` | ${entry.text} |`),
				'',
			].join('\n')
		: '';

const exampleBlock = (item) =>
	item.example ? ['', '**Example:**', '', `${FENCE}${fenceLanguage(item)}`, item.example, FENCE, ''].join('\n') : '';

const packageSection = (item) => {
	const users = usedBy(item.slug);
	const includes = item.current.length
		? `**Includes:**\n\n${list(item.current)}`
		: `**Will include:**\n\n${list(item.features)}`;

	return `### ${item.slug}

${item.summary}

| | |
|---|---|
| ${item.language === 'go' ? 'Go module' : 'npm'} | \`${item.moduleId}\` |
| Status | ${item.version ? `v${item.version}` : STATUS[item.status]}, ${MILESTONE[item.milestone]} |
| Depends on | ${item.dependencies.length ? item.dependencies.map(link).join(', ') : 'nothing in the framework'} |
| Used by | ${users.length ? users.map(link).join(', ') : 'nothing in the framework'} |
| Repository | ${item.repository === false ? 'not on GitHub yet' : `${orgUrl}/${item.slug}`} |
| Page | ${siteUrl}/packages/${item.slug} |

**Purpose.** ${item.purpose}

**Builds on:**

${list(item.buildsOn)}

**Usage.** ${item.usage}

${includes}
${apiTable(item)}${exampleBlock(item)}
**Install:**

${FENCE}text
${install(item)}
${FENCE}
${item.requirements.length ? `\nRequirements:\n\n${list(item.requirements)}\n` : ''}`;
};

const constructorSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Kind | ${item.tagline} |
| Status | ${STATUS[item.status]} |
| Built with it | ${item.examples.join(', ') || '-'} |
| Starts with | ${item.packages.map(link).join(', ') || '-'} |
| Adds when needed | ${item.optional.map(link).join(', ') || '-'} |
| Cosmos SDK modules | ${item.sdkModules.join(', ') || '-'} |
| From 3D ITKP | ${item.externalPackages.map((entry) => `${entry.name}: ${entry.text}`).join('; ') || '-'} |
| Starter repository | ${orgUrl}/${item.repo} |
| Page | ${siteUrl}/constructors/${item.slug} |
`;

const chainSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Status | ${STATUS[item.status]} |
| Constructor | ${constructors.find((c) => c.slug === item.constructorSlug)?.name ?? item.constructorSlug} |
| Framework packages | ${item.packages.map(link).join(', ')} |
| Own repositories (planned names) | ${item.parts.map((part) => `\`${part.name}\``).join(', ')} |
| Decided by the chain | ${item.openDecisions.join('; ')} |
| Page | ${siteUrl}/chains/${item.slug} |
`;

const markdown = `# IT Kamianets Chain Framework: packages

Every package of the IT Kamianets Chain Framework (also called Chain ITKP): what it does, what it builds on in Cosmos SDK, what it depends on, and how to install it. Use this file to choose packages for a new chain.

- Website: ${siteUrl}
- Source: ${orgUrl}
- This file: ${siteUrl}/packages.md (generated from the website catalog on every build)

${packages.length} packages: ${GROUPS.map((group) => `${packages.filter((item) => item.group === group.name).length} ${group.name.toLowerCase()}`).join(', ')}. ${constructors.length} constructors, ${chains.length} chains.

**Status: the framework is being designed.** Nothing is published yet: no repositories, Go modules or npm packages. Names, commands and APIs may still change.

## What Chain ITKP is

Chain ITKP is built around Cosmos SDK (application framework), CometBFT (consensus), Ignite CLI (scaffolding), Go (modules), Protobuf (module interfaces) and TypeScript (clients). It does not replace any of them: a chain built with it is an ordinary Cosmos SDK application. The framework adds shared conventions, reusable modules, a chain spec, testing helpers, a client SDK and constructors.

## How the framework is built

\`\`\`text
dependencies       Cosmos SDK, CometBFT, Ignite CLI, CosmJS
core               blockchain-core          conventions
modules            blockchain-<module>      token, later rewards, identity, ibc
tooling            blockchain-chain, blockchain-testing
clients            blockchain-client        TypeScript
constructors       blockchain-constructor-* starter repositories
chains             <chain>-*                owned by each chain; outside this catalog
\`\`\`

Each layer uses only the layers above it. A chain's own decisions, such as its coin name or supply, never go into framework packages.

## Using packages

**Start a chain from a starter repository.** Clone the Sovereign chain constructor under your chain's name; its AGENTS.md walks you or your AI agent through the first decisions. Full flow: ${siteUrl}/docs/create-a-chain

**Add a package.** Chain packages: \`go get <module path>@latest\`. The client: \`npm install @itkamianets/blockchain-client\`.

**Name your own repositories** \`<chain>-<part>\`, such as \`uag-chain\`. A module that a second chain needs moves to the framework as \`blockchain-<name>\`.

## Packages at a glance

${GROUPS.map(
	(group) => `### ${group.name}

${group.text}

| Package | What it does | Release | Depends on |
|---|---|---|---|
${packages
	.filter((item) => item.group === group.name)
	.map(
		(item) =>
			`| ${link(item.slug)} | ${item.summary} | ${MILESTONE[item.milestone]} | ${item.dependencies.length ? item.dependencies.map((slug) => `\`${slug}\``).join(', ') : '-'} |`,
	)
	.join('\n')}`,
).join('\n\n')}

## Constructors

A constructor is a starter repository, not a visual builder. Ignite CLI does the scaffolding underneath.

${constructors.map(constructorSection).join('\n')}
## Chains

Independent blockchains built with the framework. They are separate products; their repositories live outside this catalog.

${chains.map(chainSection).join('\n')}
${GROUPS.map(
	(group) => `## ${group.name}

${group.text}

${packages
	.filter((item) => item.group === group.name)
	.map(packageSection)
	.join('\n')}`,
).join('\n')}`;

await writeFile(path.join(rootDir, 'src/assets/packages.md'), markdown.replace(/\n{3,}/g, '\n\n'));
console.log(
	`packages.md: ${packages.length} packages, ${constructors.length} constructors, ${chains.length} chains`,
);
