/** Documentation pages in reading order; the routes, the docs menu and the footer use this list. */
export const DOCS_PAGES = [
	{ label: 'Overview', path: '/docs', page: 'overview' },
	{ label: 'Architecture', path: '/docs/architecture', page: 'architecture' },
	{ label: 'Requirements', path: '/docs/requirements', page: 'requirements' },
	{ label: 'Create a chain', path: '/docs/create-a-chain', page: 'create-a-chain' },
	{ label: 'Coins and tokens', path: '/docs/coins-and-tokens', page: 'coins-and-tokens' },
	{ label: 'Modules', path: '/docs/modules', page: 'modules' },
	{ label: 'Client SDK', path: '/docs/client-sdk', page: 'client-sdk' },
	{ label: 'Local networks and testnets', path: '/docs/local-development', page: 'local-development' },
	{ label: 'Testing', path: '/docs/testing', page: 'testing' },
	{ label: 'Maintenance and upgrades', path: '/docs/upgrades', page: 'upgrades' },
	{ label: 'Security', path: '/docs/security', page: 'security' },
	{ label: 'IBC', path: '/docs/ibc', page: 'ibc' },
	{ label: 'Contributing', path: '/docs/contributing', page: 'contributing' },
] as const;

/** A page of `src/data/docs/docs.json`. */
export type DocsPage = (typeof DOCS_PAGES)[number]['page'];
