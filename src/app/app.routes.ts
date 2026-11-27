import { Routes } from '@angular/router';
import { buildRouteMeta } from '@wawjs/ngx-default';
import {
	catalogChains,
	catalogConstructors,
	catalogPackages,
} from './feature/catalog/catalog.data';
import { companyProfile } from './feature/company/company.data';
import { DOCS_PAGES } from './feature/docs/docs-pages';

const metaFor = (path: string) => ({ meta: buildRouteMeta(companyProfile, path) });

const notFoundRoute = {
	data: metaFor('/404'),
	loadComponent: () =>
		import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
};

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: {
				...buildRouteMeta(companyProfile, '/'),
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/landing/landing.component').then((m) => m.LandingComponent),
	},
	{
		path: 'packages',
		data: metaFor('/packages'),
		loadComponent: () =>
			import('./pages/packages/packages.component').then((m) => m.PackagesComponent),
	},
	...catalogPackages.map((item) => ({
		path: `packages/${item.slug}`,
		data: { ...metaFor(`/packages/${item.slug}`), slug: item.slug },
		loadComponent: () =>
			import('./pages/package-detail/package-detail.component').then(
				(m) => m.PackageDetailComponent,
			),
	})),
	{
		path: 'constructors',
		data: metaFor('/constructors'),
		loadComponent: () =>
			import('./pages/constructors/constructors.component').then(
				(m) => m.ConstructorsComponent,
			),
	},
	...catalogConstructors.map((item) => ({
		path: `constructors/${item.slug}`,
		data: { ...metaFor(`/constructors/${item.slug}`), slug: item.slug },
		loadComponent: () =>
			import('./pages/constructor-detail/constructor-detail.component').then(
				(m) => m.ConstructorDetailComponent,
			),
	})),
	{
		path: 'chains',
		data: metaFor('/chains'),
		loadComponent: () =>
			import('./pages/chains/chains.component').then((m) => m.ChainsComponent),
	},
	...catalogChains.map((item) => ({
		path: `chains/${item.slug}`,
		data: { ...metaFor(`/chains/${item.slug}`), slug: item.slug },
		loadComponent: () =>
			import('./pages/chain-detail/chain-detail.component').then(
				(m) => m.ChainDetailComponent,
			),
	})),
	...DOCS_PAGES.map(({ path, page }) => ({
		path: path.slice(1),
		data: { ...metaFor(path), page },
		loadComponent: () => import('./pages/docs/docs.component').then((m) => m.DocsComponent),
	})),
	{
		path: 'development',
		data: metaFor('/development'),
		loadComponent: () =>
			import('./pages/development/development.component').then((m) => m.DevelopmentComponent),
	},
	// Prerendered to 404/index.html; the deploy workflow publishes it as 404.html for GitHub Pages.
	{ path: '404', ...notFoundRoute },
	// Unknown URLs reached inside the app (for example a broken link) show the same page.
	{ path: '**', ...notFoundRoute },
];
