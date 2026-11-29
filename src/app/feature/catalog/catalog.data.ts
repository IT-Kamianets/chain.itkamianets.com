import type { IconName } from '../../shared/icon/icons';
import chainsData from '../../../data/catalog/chains.json';
import constructorsData from '../../../data/catalog/constructors.json';
import packagesData from '../../../data/catalog/packages.json';

export const GITHUB_ORG_URL = 'https://github.com/IT-Kamianets';

/** Where a package, constructor or chain is: only described, being written, or published. */
export type CatalogStatus = 'planned' | 'in-progress' | 'released';

/** The release a package is planned for: the first usable version, or a later one. */
export type CatalogMilestone = 'MVP' | 'Later';

/** Chain packages are Go modules that compile into a chain binary; client packages are npm packages. */
export type CatalogLanguage = 'go' | 'typescript';

export interface CatalogPackage {
	slug: string;
	name: string;
	group: string;
	status: CatalogStatus;
	milestone: CatalogMilestone;
	language: CatalogLanguage;
	summary: string;
	purpose: string;
	/** What the package builds on in Cosmos SDK, CometBFT, Ignite or CosmJS, so it never re-implements them. */
	buildsOn: string[];
	dependencies: string[];
	/** Empty until the first release. */
	version: string;
	license: string;
	/** The Go module path or the npm package name. */
	moduleId: string;
	/** false while the package's GitHub repository is not created yet: the page then links no repository. */
	repository?: boolean;
	requirements: string[];
	usage: string;
	/** What the package does today; empty while it is planned. */
	current: string[];
	features: string[];
	examples: string[];
	roadmap: string[];
	related: string[];
	/** The most useful public members, messages or files, with one sentence each. Planned names may change. */
	api: { name: string; text: string }[];
	/** A short code sample using the API; empty when there is none. */
	example: string;
}

export interface CatalogConstructor {
	slug: string;
	name: string;
	icon: IconName;
	tagline: string;
	status: CatalogStatus;
	/** The starter repository developers clone to start a project of this kind. */
	repo: string;
	description: string;
	/** What the constructor is for. */
	useCases: string[];
	/** Chains built from this constructor. */
	examples: string[];
	/** Framework packages every project of this kind starts with. */
	packages: string[];
	/** Framework packages a project usually adds later. */
	optional: string[];
	/** Cosmos SDK modules wired in by default. */
	sdkModules: string[];
	/** Packages from other ITKP frameworks, such as 3D ITKP for the Unity dApp; listed by name only. */
	externalPackages: { name: string; text: string }[];
	features: string[];
	/** What the starter repository contains. */
	contents: { path: string; text: string }[];
	/** How to start, step by step. */
	steps: string[];
}

export interface CatalogChain {
	slug: string;
	name: string;
	icon: IconName;
	tagline: string;
	status: CatalogStatus;
	description: string;
	/** The constructor the chain starts from. */
	constructorSlug: string;
	/** Framework packages the chain uses. */
	packages: string[];
	/** The chain's own repositories, named `<chain>-<part>`; they live outside the framework catalog. */
	parts: { name: string; text: string }[];
	features: string[];
	/** Parameters the chain's own team still has to decide; the framework does not decide them. */
	openDecisions: string[];
	roadmap: string[];
}

export interface PackageGroup {
	name: string;
	text: string;
	packages: CatalogPackage[];
}

export const catalogPackages = packagesData as CatalogPackage[];
export const catalogConstructors = constructorsData as CatalogConstructor[];
export const catalogChains = chainsData as CatalogChain[];

/** From generic to specific, the same order as the architecture. */
const PACKAGE_GROUPS = [
	{ name: 'Core', text: 'Shared conventions every other package builds on.' },
	{ name: 'Modules', text: 'Cosmos SDK modules compiled into a chain binary.' },
	{ name: 'Tooling', text: 'Chain configuration and testing for developers.' },
	{ name: 'Clients', text: 'Libraries applications use to talk to a chain.' },
];

export const packageGroups: PackageGroup[] = PACKAGE_GROUPS.map((group) => ({
	...group,
	packages: catalogPackages.filter((item) => item.group === group.name),
})).filter((group) => group.packages.length > 0);

export const STATUS_LABELS: Record<CatalogStatus, string> = {
	planned: 'Planned',
	'in-progress': 'In progress',
	released: 'Released',
};

export const LANGUAGE_LABELS: Record<CatalogLanguage, string> = {
	go: 'Go module',
	typescript: 'npm package',
};

export const repoUrl = (repo: string) => `${GITHUB_ORG_URL}/${repo}`;

export const findPackage = (slug: string) => catalogPackages.find((item) => item.slug === slug);

export const findConstructor = (slug: string) =>
	catalogConstructors.find((item) => item.slug === slug);

export const findChain = (slug: string) => catalogChains.find((item) => item.slug === slug);

export interface DependencyLevel {
	level: number;
	packages: CatalogPackage[];
}

/** Groups packages by dependency depth: level 0 has no dependencies, level 1 depends on level 0, and so on. */
export const dependencyLevels: DependencyLevel[] = (() => {
	const levels = new Map<string, number>();
	const levelOf = (slug: string): number => {
		const known = levels.get(slug);
		if (known !== undefined) {
			return known;
		}
		const dependencies = findPackage(slug)?.dependencies ?? [];
		const level = dependencies.length ? Math.max(...dependencies.map(levelOf)) + 1 : 0;
		levels.set(slug, level);
		return level;
	};
	catalogPackages.forEach((item) => levelOf(item.slug));
	const max = Math.max(...levels.values());
	return Array.from({ length: max + 1 }, (_, level) => ({
		level,
		packages: catalogPackages.filter((item) => levels.get(item.slug) === level),
	}));
})();

/**
 * The install command for the given packages, one line per language:
 * `go get` for chain packages, `npm install` for client packages.
 */
export function installCommand(slugs: string[]): string {
	const items = slugs.map((slug) => {
		const item = findPackage(slug);
		if (!item) throw new Error(`Unknown package: ${slug}`);
		return item;
	});
	const go = items.filter((item) => item.language === 'go').map((item) => `${item.moduleId}@latest`);
	const npm = items.filter((item) => item.language === 'typescript').map((item) => item.moduleId);

	return [go.length ? `go get ${go.join(' ')}` : '', npm.length ? `npm install ${npm.join(' ')}` : '']
		.filter(Boolean)
		.join('\n');
}
