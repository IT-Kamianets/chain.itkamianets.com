# Agent Guide

This repository is chain.itkamianets.com, the documentation site of the **IT Kamianets Chain
Framework** (Chain ITKP): its packages, constructors, chains and docs. It is an Angular 22 site that
consumes base conventions, AI guidance, and reusable defaults from the npm package `@wawjs/ngx-default`.

Treat this project as a prerender-first business website. The app owns its pages, routes, layouts,
business content, company profile, and static assets. Reusable default feature
APIs must be imported from `@wawjs/ngx-default`.

## Quick Reference

- Stack: Angular 22, TypeScript 6, Angular SSR/prerender, Tailwind CSS, SCSS
- Package manager: `npm`
- Main goal: fast, clean, SEO-friendly framework documentation
- Primary output: prerendered static site from `dist/app/browser`
- Local app source: `src/`
- App-owned company profile: `src/data/company/company.json` and `src/app/feature/company/`
- Catalog and docs data: `src/data/catalog/` (packages, constructors, chains) and
  `src/data/docs/docs.json` (the documentation pages, including Contributing; the page list is
  `src/app/feature/docs/docs-pages.ts`)
- Reusable package: `@wawjs/ngx-default`
- Package guidance: `node_modules/@wawjs/ngx-default/ai/` (in the source workspace only:
  `projects/ngx-default/ai/`)
- Build: `npm run build` (catalog validation, `packages.md` generation, production prerender build,
  then `tools/seo/generate-static-seo.mjs`); there are no tests

## This Site

- Chain ITKP is an open-source framework around Cosmos SDK, CometBFT and Ignite CLI for independent
  blockchains. It never replaces them: a chain built with it is an ordinary Cosmos SDK application.
  Never present their functionality as the framework's own.
- Chain packages are Go modules (`github.com/IT-Kamianets/blockchain-*`); the client is an npm package
  (`@wawjs/blockchain-client`, the scope every framework npm package uses). One repository each in the
  IT-Kamianets GitHub organization. This repository only documents them; it contains no package code.
- Layers, from generic to specific: core (`blockchain-core`), modules (`blockchain-<module>`), tooling
  (`blockchain-chain`, `blockchain-testing`), clients (`blockchain-client`), constructors
  (`blockchain-constructor-*` starter repositories), chains (`<chain>-*`, outside the catalog).
  UAG and wCoin are the first chains; they are separate products, not framework packages.
- Status: `blockchain-core` (v0.2.0), `blockchain-chain` (v0.3.0), `blockchain-token` (v0.2.0),
  `blockchain-testing` (v0.1.2), `blockchain-identity` (v0.1.0), `blockchain-rewards` (v0.1.1),
  `blockchain-ibc` (v0.1.0) and the Sovereign chain constructor (v0.1.1) are released (Cosmos SDK
  v0.55; catalog `status: released` with their real API). Unreleased work on `master` (such as
  `blockchain-chain genesis`) is marked "on master, not yet released". `blockchain-client` (v0.1.1,
  GitHub only) is catalog `in-progress` until npm; `blockchain-market` is built but not on GitHub
  yet (`in-progress`, no repository link); wCoin is `in-progress`. The dApp and Unity
  constructors and UAG are planned: no code or releases yet. Keep planned, existing and conceptual clearly apart;
  never invent versions or releases. When a package ships, copy its API from its repository README.
- A chain's own parameters (coin name, supply, validators) are open decisions of that chain. Code
  samples use the neutral `demo` chain (`demod`, `udemo`).
- Each package has a `milestone`: `MVP` (first release) or `Later` (rewards, identity, IBC).
- Edit the catalog JSON, not generated output: `src/assets/packages.md` is written by
  `tools/catalog/generate-packages-md.mjs` on every build, and `tools/catalog/validate-catalog.mjs`
  checks names, module paths, links, dependencies and that every page has Ukrainian SEO.
- English strings are the translation keys; Ukrainian (the default language) lives in
  `src/i18n/ua.json`. Every new visible string needs its Ukrainian entry.
- SEO metadata (`company.json` `pageSeo`, `index.html`) is Ukrainian only.
- Never use the em dash anywhere on the site, in any language; the validator fails the build on one.
- Sister sites with the same structure: 3d.itkamianets.com (IT Kamianets 3D Engine) and
  ai.itkamianets.com (IT Kamianets AI Framework).

## Package Guidance

After reading this file, load the package guidance from:

```text
node_modules/@wawjs/ngx-default/ai/
```

The package is scoped. Use `node_modules/@wawjs/ngx-default`, not
`node_modules/wawjs/ngx-default`.

In the source workspace only, read and edit `projects/ngx-default/ai/` instead; the `node_modules`
copy is the last published version.

Start with `node_modules/@wawjs/ngx-default/ai/onboarding.md`, then open only the guides needed for
the task:

- `node_modules/@wawjs/ngx-default/ai/architecture.md`
- `node_modules/@wawjs/ngx-default/ai/code-style.md`
- `node_modules/@wawjs/ngx-default/ai/content-pages.md`
- `node_modules/@wawjs/ngx-default/ai/seo.md`
- `node_modules/@wawjs/ngx-default/ai/media.md`
- `node_modules/@wawjs/ngx-default/ai/tooling.md`
- `node_modules/@wawjs/ngx-default/ai/task-execution.md`
- `node_modules/@wawjs/ngx-default/ai/decisions/index.md`

Read the decisions index when a task changes a long-lived convention, resolves an ambiguity likely
to recur, or affects package-facing behavior.

## Companion `@wawjs/*` Package Guidance

Installed `@wawjs/*` packages may provide a package-level `AI.md` file at:

```text
node_modules/@wawjs/<package>/AI.md
```

Before adding or changing code that uses one of these companion packages, read that package's
`AI.md` first.

Current companion package guides include:

- `node_modules/@wawjs/ngx-core/AI.md`
- `node_modules/@wawjs/ngx-translate/AI.md`
- `node_modules/@wawjs/ngx-ui/AI.md`

## Universal Rules

- Treat this repo as a marketing website first, not as a complex application shell.
- Prefer simple, static, content-first pages over heavy abstractions.
- Preserve prerender compatibility by default.
- Keep changes small, clear, and easy to review.
- Prefer Tailwind for layout, spacing, typography, sizing, responsive behavior, and utility styling.
- Use local page content/config over new services unless reuse is real and repeated.
- Do not introduce CMS, API fetching, dashboards, or heavy state management unless explicitly
  requested.

## Default Technical Stance

Use these as defaults unless the local code or the task gives a concrete reason to do otherwise:

- Angular 22 modern patterns only.
- Standalone components are the default. Do not add NgModules for new work.
- Do not set `changeDetection: ChangeDetectionStrategy.OnPush`; OnPush is the Angular 22 default.
- Use `ChangeDetectionStrategy.Eager` only when eager change detection is explicitly required.
- Use `@Service()` for plain root singleton services. Keep `@Injectable()` for guards or deeper DI configuration.
- Use signals for local UI state and derived state.
- Use Angular Signal Forms (`@angular/forms/signals`) for all form work; do not add Reactive or template-driven forms.
- Prefer native control flow (`@if`, `@for`, `@switch`) in templates.
- Use Angular 22 template spread and short arrow functions only for small local UI glue. Keep filtering, sorting, async work, and workflow decisions in TypeScript.
- Use grouped `@case` blocks when switching over a closed union type.
- Use Angular bindings instead of manual DOM work.
- Use `NgOptimizedImage` for static images when feasible.
- Keep browser-only code guarded so prerender remains safe.
- Prefer `ngxResource()` from `@wawjs/ngx-core` for persisted or generic signal-based async reads. Keep direct imperative async code for startup restore, migrations, and startup fallback flows.
- Prefer `ThemeService` from `@wawjs/ngx-ui` for theme mode, density, radius, and persistence instead of adding duplicate browser storage or document attribute logic.

## Changing SEO or branding

When a task changes SEO or branding, do not stop at route meta only. Check:

- `src/data/company/company.json` for the shared name, title, description, image, `siteUrl` and the
  Ukrainian `pageSeo` of every page
- `src/app/feature/company/company.data.ts`, which derives the SEO defaults from that JSON
- `src/app/app.config.ts` for global metadata defaults that consume company data
- `src/app/app.routes.ts` for per-page `data.meta`
- `src/index.html` for seed title/meta/canonical/social tags
- `src/assets/` for `logo.png`, `logo-144.png`, `logo-512.png` and `favicon.png`
- root `CNAME` for the production domain

Also check visible content so headings, hero copy and CTA text stay aligned with the SEO metadata.
