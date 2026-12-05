# IT Kamianets Chain Framework

IT Kamianets Chain Framework is an open-source toolkit for creating and running independent blockchains on Cosmos SDK. It's also called Chain ITKP; both names mean the same thing.

Website: `chain.itkamianets.com`

This repository is the website: the docs, the package catalog, the constructors and the chains built with the framework. Each package has its own repository in the [IT-Kamianets GitHub organization](https://github.com/IT-Kamianets).

Status: we're building it. `blockchain-core` (v0.2.0), `blockchain-chain` (v0.3.0), `blockchain-token` (v0.2.0), `blockchain-testing` (v0.1.2), `blockchain-identity` (v0.1.0), `blockchain-rewards` (v0.1.1), `blockchain-ibc` (v0.1.0) and the Sovereign chain constructor (v0.1.1) are released, and `blockchain-client` v0.1.1 is on GitHub before npm, on Cosmos SDK v0.55. `blockchain-market` is built but not on GitHub yet, and wCoin is in progress. The dApp and Unity constructors and UAG are planned; their repositories exist but are empty, and names, commands and APIs can change.

## Why it exists

Cosmos SDK, CometBFT and Ignite CLI already do the hard parts: accounts, balances, staking, governance, consensus, scaffolding. What they leave to you is everything around them that each new chain decides again. Which address prefix, how the native coin is described, why the staking denom doesn't match the bank metadata, how tokens get issued, how upgrades are tested. We're building two chains, UAG and wCoin, and don't want to solve those things twice.

Chain ITKP doesn't replace any of those projects. A chain built with it is an ordinary Cosmos SDK application, and their documentation still applies.

## How it fits together

It follows the same structure as its sister projects, the [IT Kamianets 3D Engine](https://3d.itkamianets.com) and the [IT Kamianets AI Framework](https://ai.itkamianets.com):

```text
dependencies       Cosmos SDK, CometBFT, Ignite CLI, CosmJS
core               blockchain-core          conventions
modules            blockchain-<module>      token, identity, rewards, ibc, market
tooling            blockchain-chain, blockchain-testing
clients            blockchain-client        TypeScript
constructors       blockchain-constructor-* starter repositories
chains             <chain>-*                owned by each chain; outside this catalog
```

Each layer only uses the layers above it. A chain's own decisions, like its coin name, supply or validators, stay in that chain's repository and its chain spec. If a second chain needs a module, the module moves into the framework as `blockchain-<name>`.

## Packages

| Package | What it does | Release |
|---|---|---|
| `blockchain-core` | Shared conventions: address prefixes, native coin metadata, upgrade registration and the Cosmos SDK versions we test with. | v0.2.0 |
| `blockchain-chain` | One `chain.yaml` for the chain ID, prefix, native coin, accounts and parameters. It validates the file and writes the Ignite config from it. | v0.3.0 |
| `blockchain-token` | A Cosmos SDK module for extra tokens on a chain: create, mint, burn, cap the supply, hand over or give up control. Tokens stay ordinary bank coins. | v0.2.0 |
| `blockchain-testing` | Keeper fixtures, in-process test networks, genesis checks and upgrade rehearsals. | v0.1.2 |
| `blockchain-client` | The TypeScript client for apps, built on CosmJS. | v0.1.1 (GitHub) |
| `blockchain-rewards` | Reward programs paid out of funded pools. | v0.1.1 |
| `blockchain-identity` | Roles and permissions that other modules can check. | v0.1.0 |
| `blockchain-ibc` | IBC wiring, token transfers to other chains and relayer setup. | v0.1.0 |
| `blockchain-market` | A marketplace for items: escrowed listings, partial buys, expiry and fees. | in progress |

Chain packages are Go modules under `github.com/IT-Kamianets/`. The client will be on npm as `@wawjs/blockchain-client`. All MIT licensed.

## Constructors and chains

- Sovereign chain (`blockchain-constructor-chain`) is the starter repository for a new blockchain with its own native coin. One repository holds the chain code, its website in `/docs` with a block explorer, and a kit for running validators. Binaries go out as GitHub Releases, like the Unity projects. Ignite does the scaffolding underneath; it isn't a visual builder.
- dApp (`blockchain-constructor-dapp`) is an Angular app already connected to a chain: wallet, balances, tokens, transfers. It becomes a shop, a marketplace, a game front end or anything else that uses the chain.
- Unity dApp (`blockchain-constructor-unity`) is a Unity game on the IT Kamianets 3D Engine whose currency or items live on the chain.
- UAG and wCoin are independent chains that start from the Sovereign chain constructor (wCoin already does, in `WebArtWork/wCoin`). They're separate products, not part of the framework, and their own parameters are still open.

## Site development

The site is Angular 22 with SSR prerendering and Tailwind CSS v4. Ukrainian is the default language, with an English switch.

```bash
npm install
npm start          # dev server
npm run validate   # check the catalog
npm run build      # validate, generate packages.md, prerender, write the sitemap
```

Content lives in data files:

- `src/data/catalog/packages.json`, `constructors.json`, `chains.json`: the catalog
- `src/data/docs/docs.json`: the docs pages, including Contributing
- `src/app/feature/development/`: the Development page, a live view of the shared Web Art Work backlog in Firestore, `blockchain` category only
- `src/data/company/company.json`: site name and Ukrainian SEO
- `src/i18n/ua.json`: Ukrainian translations, keyed by the English text

`src/assets/packages.md` is generated from the catalog on every build, so don't edit it by hand.

The site deploys to GitHub Pages from `master` through `.github/workflows/deploy.yml`.

## License

MIT
