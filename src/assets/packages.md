# IT Kamianets Chain Framework: packages

Every package of the IT Kamianets Chain Framework (also called Chain ITKP): what it does, what it builds on in Cosmos SDK, what it depends on, and how to install it. Use this file to choose packages for a new chain.

- Website: https://chain.itkamianets.com
- Source: https://github.com/IT-Kamianets
- This file: https://chain.itkamianets.com/packages.md (generated from the website catalog on every build)

9 packages: 1 core, 5 modules, 2 tooling, 1 clients. 3 constructors, 2 chains.

**Status: the framework is being designed.** Nothing is published yet: no repositories, Go modules or npm packages. Names, commands and APIs may still change.

## What Chain ITKP is

Chain ITKP is built around Cosmos SDK (application framework), CometBFT (consensus), Ignite CLI (scaffolding), Go (modules), Protobuf (module interfaces) and TypeScript (clients). It does not replace any of them: a chain built with it is an ordinary Cosmos SDK application. The framework adds shared conventions, reusable modules, a chain spec, testing helpers, a client SDK and constructors.

## How the framework is built

```text
dependencies       Cosmos SDK, CometBFT, Ignite CLI, CosmJS
core               blockchain-core          conventions
modules            blockchain-<module>      token, later rewards, identity, ibc
tooling            blockchain-chain, blockchain-testing
clients            blockchain-client        TypeScript
constructors       blockchain-constructor-* starter repositories
chains             <chain>-*                owned by each chain; outside this catalog
```

Each layer uses only the layers above it. A chain's own decisions, such as its coin name or supply, never go into framework packages.

## Using packages

**Start a chain from a starter repository.** Clone the Sovereign chain constructor under your chain's name; its AGENTS.md walks you or your AI agent through the first decisions. Full flow: https://chain.itkamianets.com/docs/create-a-chain

**Add a package.** Chain packages: `go get <module path>@latest`. The client: `npm install @itkamianets/blockchain-client`.

**Name your own repositories** `<chain>-<part>`, such as `uag-chain`. A module that a second chain needs moves to the framework as `blockchain-<name>`.

## Packages at a glance

### Core

Shared conventions every other package builds on.

| Package | What it does | Release | Depends on |
|---|---|---|---|
| [`blockchain-core`](#blockchain-core) | Shared conventions for every chain and module: address prefixes, native coin metadata, upgrade registration and the supported Cosmos SDK versions. | first release | - |

### Modules

Cosmos SDK modules compiled into a chain binary.

| Package | What it does | Release | Depends on |
|---|---|---|---|
| [`blockchain-token`](#blockchain-token) | A Cosmos SDK module for additional tokens on an existing chain: create a denom, mint, burn, set metadata, cap the supply and hand over or renounce control. | first release | `blockchain-core` |
| [`blockchain-rewards`](#blockchain-rewards) | Reusable reward programs: pools funded with any coin or token and paid out to recipients by rules, on a schedule. | after the first release | `blockchain-core` |
| [`blockchain-identity`](#blockchain-identity) | Identity and permissions: named roles for accounts that other modules check, such as who may create tokens on a chain. | after the first release | `blockchain-core` |
| [`blockchain-ibc`](#blockchain-ibc) | Interchain communication: IBC wiring for chains built with the framework, token transfers to other chains and relayer configuration. | after the first release | `blockchain-core` |
| [`blockchain-market`](#blockchain-market) | A player-to-player marketplace: sellers list items in escrow at a unit price, buyers pay and receive them, and an optional fee goes to a fee account. | after the first release | `blockchain-core` |

### Tooling

Chain configuration and testing for developers. Never part of a running node.

| Package | What it does | Release | Depends on |
|---|---|---|---|
| [`blockchain-chain`](#blockchain-chain) | Chain creation and configuration: one chain spec file for the chain ID, address prefix, native coin, accounts and module parameters, applied to Ignite and genesis. | first release | `blockchain-core` |
| [`blockchain-testing`](#blockchain-testing) | Testing for chains and modules: keeper fixtures, in-process test networks, funded accounts, genesis checks and upgrade tests. | first release | `blockchain-core` |

### Clients

Libraries applications use to talk to a chain.

| Package | What it does | Release | Depends on |
|---|---|---|---|
| [`blockchain-client`](#blockchain-client) | The TypeScript client SDK for applications: connect to a chain, read balances and tokens, build and sign messages, and give wallets the chain info. | first release | - |

## Constructors

A constructor is a starter repository, not a visual builder. Ignite CLI does the scaffolding underneath.

### Sovereign chain

The starter repository for an independent Cosmos SDK chain: the chain code with CometBFT consensus and a native coin, with blockchain-token, blockchain-identity and blockchain-rewards wired in, and chain.yaml as the one description of the chain. The same repository holds the chain's website in /docs with a block explorer, and a kit for running validator nodes. Binaries are released on GitHub for every version tag.

| | |
|---|---|
| Kind | An independent Cosmos SDK blockchain with its own coin |
| Status | released |
| Built with it | UAG, wCoin |
| Starts with | [`blockchain-core`](#blockchain-core), [`blockchain-chain`](#blockchain-chain), [`blockchain-token`](#blockchain-token), [`blockchain-identity`](#blockchain-identity), [`blockchain-rewards`](#blockchain-rewards), [`blockchain-testing`](#blockchain-testing) |
| Adds when needed | [`blockchain-client`](#blockchain-client), [`blockchain-ibc`](#blockchain-ibc), [`blockchain-market`](#blockchain-market) |
| Cosmos SDK modules | auth, bank, staking, distribution, slashing, mint, gov, upgrade, consensus, authz, feegrant, evidence, epochs |
| From 3D ITKP | - |
| Starter repository | https://github.com/IT-Kamianets/blockchain-constructor-chain |
| Page | https://chain.itkamianets.com/constructors/chain |

### dApp

The starter repository for a decentralized application: an Angular app, prerendered like the ITKP sites, that is already connected to a chain built with the framework. It connects a wallet, shows balances and tokens, and sends transactions through blockchain-client. It has no product of its own: it becomes a shop, a marketplace, a coin exchange page, a game front end or anything else that uses the chain.

| | |
|---|---|
| Kind | An Angular app connected to a chain |
| Status | planned |
| Built with it | - |
| Starts with | [`blockchain-client`](#blockchain-client) |
| Adds when needed | - |
| Cosmos SDK modules | - |
| From 3D ITKP | - |
| Starter repository | https://github.com/IT-Kamianets/blockchain-constructor-dapp |
| Page | https://chain.itkamianets.com/constructors/dapp |

### Unity dApp

The starter repository for a game whose currency or items live on a chain built with the framework. It is a Unity project on the IT Kamianets 3D Engine: it starts from one of the 3D ITKP game constructors for the camera style and adds the chain connection: the player's account, balances, and items as tokens that can be traded in a dApp.

| | |
|---|---|
| Kind | A Unity game connected to a chain, built on 3D ITKP |
| Status | planned |
| Built with it | - |
| Starts with | - |
| Adds when needed | - |
| Cosmos SDK modules | - |
| From 3D ITKP | 3D ITKP game constructors: the camera and controls the game starts from: Character View, Top-Down, Isometric, Side View, Fixed Camera or God / Free Camera; 3d-unity-core, 3d-unity-account: the 3D ITKP base and player accounts; 3d-unity-chain: planned name of the 3D ITKP package that reads the chain from C# and sends transactions; it does not exist yet |
| Starter repository | https://github.com/IT-Kamianets/blockchain-constructor-unity |
| Page | https://chain.itkamianets.com/constructors/unity |

## Chains

Independent blockchains built with the framework. They are separate products; their repositories live outside this catalog.

### UAG

UAG is a separate product: an independent blockchain with its own validators and native coin, built on Cosmos SDK and CometBFT from the Sovereign chain constructor. Accounts on UAG can issue additional tokens with blockchain-token, and applications connect to it through blockchain-client.

| | |
|---|---|
| Status | planned |
| Constructor | Sovereign chain |
| Framework packages | [`blockchain-core`](#blockchain-core), [`blockchain-chain`](#blockchain-chain), [`blockchain-token`](#blockchain-token), [`blockchain-testing`](#blockchain-testing), [`blockchain-client`](#blockchain-client) |
| Own repositories (planned names) | `uag-chain` |
| Decided by the chain | Native coin name, units and initial supply; Validator set and staking parameters; Who may create tokens and the creation fee; Launch date of the public testnet |
| Page | https://chain.itkamianets.com/chains/uag |

### wCoin

wCoin is one currency for the WAW ecosystem: games first, then apps and services. Players earn it, top it up, spend it in every participating product and trade game items with each other. The chain is generated from the Sovereign chain constructor and lives in the WebArtWork/wCoin repository, with its website at webartwork.github.io/wCoin and a development pre-release of wcoind (v0.1.0) only. There is no public network yet: supply, validators, custody, items and fees are still open decisions.

| | |
|---|---|
| Status | in progress |
| Constructor | Sovereign chain |
| Framework packages | [`blockchain-core`](#blockchain-core), [`blockchain-chain`](#blockchain-chain), [`blockchain-token`](#blockchain-token), [`blockchain-identity`](#blockchain-identity), [`blockchain-rewards`](#blockchain-rewards), [`blockchain-testing`](#blockchain-testing), [`blockchain-client`](#blockchain-client) |
| Own repositories (planned names) | `wcoin-chain`, `wcoin-services` |
| Decided by the chain | Initial supply, its accounts and inflation; Validators and staking parameters; Custody: user keys, WAW-held keys or both; Which game items go on chain, fungible or unique; Token creation policy; Gas price and marketplace fee; Legal review of top-up, refunds, exchange and cash-out |
| Page | https://chain.itkamianets.com/chains/wcoin |

## Core

Shared conventions every other package builds on.

### blockchain-core

Shared conventions for every chain and module: address prefixes, native coin metadata, upgrade registration and the supported Cosmos SDK versions.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-core` |
| Status | v0.2.0, first release |
| Depends on | nothing in the framework |
| Used by | [`blockchain-chain`](#blockchain-chain), [`blockchain-token`](#blockchain-token), [`blockchain-testing`](#blockchain-testing), [`blockchain-rewards`](#blockchain-rewards), [`blockchain-identity`](#blockchain-identity), [`blockchain-ibc`](#blockchain-ibc), [`blockchain-market`](#blockchain-market) |
| Repository | https://github.com/IT-Kamianets/blockchain-core |
| Page | https://chain.itkamianets.com/packages/blockchain-core |

**Purpose.** Every chain built with the framework makes the same early decisions: the address prefix, the native coin and its units, where module code and protobuf files live, who may change parameters, and how upgrades are registered. blockchain-core writes these decisions down once, as a small Go library and a set of conventions, so chains and modules agree with each other. It wraps Cosmos SDK APIs and never replaces them: the application itself is still a normal Cosmos SDK app.

**Builds on:**

- Cosmos SDK: app wiring, the bank module's denom metadata, x/upgrade
- Protobuf and buf for module interfaces

**Usage.** Import the packages you need in the chain or module code: address for the prefix, coin for the native coin, denom for token names, conventions for module names and events, upgrade for the upgrade registry and compat for the supported versions. Framework modules use the same packages, so a module never guesses the chain's denom or prefix. The program that is built needs the replace block from the README.

**Includes:**

- v0.2.0 on Cosmos SDK v0.55, CometBFT v0.40, ibc-go v11.2 and Go 1.27
- address, coin, denom, conventions, upgrade and compat packages
- Unit tests with the race detector, 96 to 100% coverage

**API:**

| Member | What it does |
|---|---|
| `address.Prefix("demo")` | The account prefix. Validate checks it, Apply sets all six bech32 prefixes in the SDK config, Check validates an address and Convert moves an address to another prefix. |
| `coin.New(name, symbol, display, exponent)` | Describes the native coin and derives the base denom, such as udemo. ToBase and ToDisplay convert amounts without rounding; Bank returns the bank denom metadata. |
| `denom.Factory(creator, subdenom)` | Names a token created by a user: factory/<creator>/<subdenom>. Parse splits it again. |
| `conventions` | Module name rules, event type names, shared attribute keys and GovAuthority, the default authority for parameter changes. |
| `upgrade.NewRegistry()` | The software upgrades of a chain: Add or MustAdd an upgrade, Register installs the handlers on x/upgrade, StoreLoader returns the loader for store changes. |
| `compat.Check(component, version)` | Tells whether a Cosmos SDK, CometBFT, ibc-go, Ignite or Go version is on the supported line. compat.Matrix is the whole table. |

**Example:**

```go
import (
	"github.com/IT-Kamianets/blockchain-core/address"
	"github.com/IT-Kamianets/blockchain-core/coin"
	sdk "github.com/cosmos/cosmos-sdk/types"
)

var Coin, _ = coin.New("Demo Coin", "DEMO", "demo", 6) // base denom udemo

func init() {
	if err := address.Prefix("demo").Apply(sdk.GetConfig()); err != nil {
		panic(err)
	}
}
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-core@latest
```

Requirements:

- Go 1.27
- Cosmos SDK v0.55; v0.1.0 is the release for Cosmos SDK v0.53

## Modules

Cosmos SDK modules compiled into a chain binary.

### blockchain-token

A Cosmos SDK module for additional tokens on an existing chain: create a denom, mint, burn, set metadata, cap the supply and hand over or renounce control.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-token` |
| Status | v0.2.0, first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-token |
| Page | https://chain.itkamianets.com/packages/blockchain-token |

**Purpose.** The native coin pays fees and secures the chain through staking. Projects often need more assets on the same chain: points, stable units, project tokens. blockchain-token lets an account create such a token, called a denom, and control its supply. Balances and transfers stay in the Cosmos SDK bank module, so every wallet, explorer and later IBC transfer treats these tokens like any other coin. It follows the tokenfactory design known from the Cosmos ecosystem and adds a supply cap; why it is its own module is written down in the repository.

**Builds on:**

- Cosmos SDK x/bank: balances, transfers, supply and denom metadata
- The tokenfactory design: denoms named factory/{creator}/{subdenom}

**Usage.** Add the module to the chain's app config with a module account that may mint and burn; the chain constructor will do it for you. Governance or genesis sets the creation fee and, if needed, the accounts allowed to create denoms. An account sends MsgCreateDenom and becomes the admin; the admin mints within the cap, burns from its own balance, sets the bank metadata, and can pass control to another account or renounce it to fix the supply forever.

**Includes:**

- v0.2.0 on Cosmos SDK v0.55
- Create, mint, burn, metadata, supply cap, hand over and renounce control
- Keeper tests, integration tests on blockchain-testing with the real bank module, and the Cosmos SDK simulation in a chain scaffolded by Ignite v30

**API:**

| Member | What it does |
|---|---|
| `MsgCreateDenom{creator, subdenom, max_supply}` | Creates factory/{creator}/{subdenom} and charges the creation fee; the creator becomes the admin. max_supply 0 means no cap. |
| `MsgMint{admin, amount, recipient}` | Mints within the supply cap to a recipient, or to the admin when the recipient is empty. |
| `MsgBurn{admin, amount}` | Burns tokens from the admin's own balance. |
| `MsgChangeAdmin{admin, denom, new_admin}` | Passes control to another account; an empty new_admin renounces it for good. |
| `MsgSetDenomMetadata{admin, metadata}` | Replaces the bank metadata: name, symbol and display units. Its base must be the denom. |
| `Query/Denom, Query/Denoms, Query/DenomsFromCreator` | The creator, admin and supply cap of a denom, every denom, and the denoms of one account. |

**Example:**

```sh
# demod is the chain binary
demod tx token create-denom points --max-supply 1000000 --from alice

demod tx token mint 1000factory/demo1alice.../points demo1bob... --from alice

demod query token denom factory/demo1alice.../points
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-token@latest
```

Requirements:

- Cosmos SDK v0.55 and blockchain-core v0.2.0
- The bank module, and a token module account that may mint and burn

### blockchain-rewards

Reusable reward programs: pools funded with any coin or token and paid out to recipients by rules, on a schedule.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-rewards` |
| Status | v0.1.1, after the first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-rewards |
| Page | https://chain.itkamianets.com/packages/blockchain-rewards |

**Purpose.** Staking rewards already come from the Cosmos SDK distribution module, and blockchain-rewards does not touch them. It is for application rewards: paying users for activity, liquidity or participation from a funded budget. Each program has a budget, a schedule and weights that decide who receives how much, and pays through the bank module.

**Builds on:**

- Cosmos SDK x/bank and module accounts
- The end blocker and the block time for the schedule
- Cosmos SDK x/epochs hooks, where a chain has x/epochs (on master)

**Usage.** An account creates a program with a budget, an amount per payout, a start, an end and an interval; the budget moves into the module account. The reporter, or another module through Keeper.SetWeights, reports the weights. The end blocker pays each due program in proportion to the weights, and the rest of the budget returns to the creator when the program ends.

**Includes:**

- v0.1.1 on Cosmos SDK v0.55; v0.1.1 fixed the report-weights CLI
- Programs, weighted scheduled payouts, refunds, keeper interface for other modules
- Tested over many blocks with the real bank module, and on an in-process network
- On master, not yet released: payouts on x/epochs, wired automatically by depinject when the app has x/epochs

**API:**

| Member | What it does |
|---|---|
| `MsgCreateProgram{creator, name, reporter, budget, amount_per_payout, start_time, end_time, interval, epoch_identifier}` | Creates a program and moves its budget to the module; on master, an epoch_identifier of x/epochs can replace the interval. |
| `MsgReportWeights{reporter, program_id, weights}` | Replaces who receives which share of the next payouts. |
| `MsgFundProgram, MsgCancelProgram` | Add to the budget, or end the program and get the rest back. |
| `keeper.SetWeights(ctx, programID, weights)` | The same report from another module. |
| `Query/Program, Query/Programs, Query/Weights` | Programs with their remaining budget and schedule, and their weights. |
| `rewardskeeper.WithEpochsKeeper(&epochsKeeper), epochsKeeper.SetHooks(...rewardsKeeper.EpochHooks())` | On master: wires x/epochs by hand in a chain without depinject; with depinject the hooks are wired when the app has x/epochs. |

**Example:**

```go
demod tx rewards create-program "weekly activity" 1000000udemo 10000udemo \
  2027-01-01T00:00:00Z 2027-12-31T00:00:00Z 604800s --from alice

demod tx rewards report-weights 1 '[{"address":"demo1bob...","weight":"3"},{"address":"demo1carol...","weight":"1"}]' --from alice
demod query rewards program 1

# on master: pay at the end of each x/epochs week
demod tx rewards create-program "weekly activity" 1000000udemo 10000udemo \
  2027-01-01T00:00:00Z 2027-12-31T00:00:00Z --epoch-identifier week --from alice
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-rewards@latest
```

Requirements:

- Cosmos SDK v0.55 and blockchain-core v0.2.0

### blockchain-identity

Identity and permissions: named roles for accounts that other modules check, such as who may create tokens on a chain.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-identity` |
| Status | v0.1.0, after the first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-identity |
| Page | https://chain.itkamianets.com/packages/blockchain-identity |

**Purpose.** Some chains need to limit actions to known accounts: token issuers, operators of a service, members of a council. The Cosmos SDK already has authz for delegating a message to another account and group for decisions by several accounts. blockchain-identity adds named roles on top of them, which any module checks through one keeper method, and an optional public profile per account.

**Builds on:**

- Cosmos SDK x/authz for delegated permissions
- Cosmos SDK x/group for decisions by several accounts

**Usage.** Governance defines roles with MsgSetRole and can give each an admin, such as an x/group policy, so a council grants and revokes it. Grants can expire. A module that restricts an action calls HasRole(ctx, account, role), taking the identity keeper as an optional depinject input; blockchain-token does this for its creator_role parameter.

**Includes:**

- v0.1.0 on Cosmos SDK v0.55
- Roles with admins, grants with expiry, profiles, HasRole for other modules
- Used by blockchain-token for the creator_role parameter

**API:**

| Member | What it does |
|---|---|
| `MsgSetRole{authority, role{name, description, admin}}` | Creates or changes a role; governance only. |
| `MsgGrantRole{granter, role, account, expires}` | Gives an account a role; the role admin or governance. |
| `MsgRevokeRole, MsgRenounceRole, MsgDeleteRole` | Take a role away, give it up, or remove a role with all its grants. |
| `keeper.HasRole(ctx, account, role)` | The check other modules call; expired grants do not count. |
| `MsgSetProfile, MsgDeleteProfile` | The account's own public profile. |
| `Query/HasRole, Query/RoleMembers, Query/AccountRoles` | Who holds which role now. |

**Example:**

```sh
# governance defines the role, a council administers it
demod tx gov submit-proposal set-issuer-role.json --from alice

demod tx identity grant-role issuer demo1bob... --expires 2027-01-01T00:00:00Z --from council
demod query identity has-role demo1bob... issuer
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-identity@latest
```

Requirements:

- Cosmos SDK v0.55 and blockchain-core v0.2.0

### blockchain-ibc

Interchain communication: IBC wiring for chains built with the framework, token transfers to other chains and relayer configuration.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-ibc` |
| Status | v0.1.0, after the first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-ibc |
| Page | https://chain.itkamianets.com/packages/blockchain-ibc |

**Purpose.** IBC connects independent Cosmos chains so they can move tokens and messages between them. ibc-go implements the protocol, and chains scaffolded by Ignite already wire it with the transfer module, so tokens of blockchain-token cross chains without changes. blockchain-ibc adds what chains still need: the names tokens get on other chains, for clients and explorers, and the relayer configuration for two chains from their chain specs.

**Builds on:**

- ibc-go v11: light clients, connections, channels and ICS-20 transfer
- The Hermes relayer

**Usage.** Use ibcdenom in Go to compute the ibc/<hash> denom of a token on another chain, or to read its trace. Run blockchain-ibc hermes with two chain.yaml files and their endpoints to write the Hermes config, then create the transfer channel with Hermes.

**Includes:**

- v0.1.0: ibcdenom, the Hermes config and the blockchain-ibc tool
- A framework token crosses two in-process chains and back with ibc-go's test framework; the denom rules match ibc-go
- Next: a run of Hermes between two local chains

**API:**

| Member | What it does |
|---|---|
| `ibcdenom.ViaTransfer(base, channel)` | The denom of a token after it arrives on a channel. |
| `ibcdenom.Trace(path), ibcdenom.FromPath(path)` | Reads a trace path into its base and hops, or into its ibc/<hash> denom. |
| `hermes.FromSpec(spec, endpoints, options), hermes.Config(a, b)` | The Hermes config of two chains. |
| `blockchain-ibc hermes -a a.yaml -b b.yaml -o hermes.toml` | The same from the command line. |
| `blockchain-ibc denom transfer/channel-0/udemo` | Prints the denom, base and hops of a path. |

**Example:**

```go
blockchain-ibc hermes -a demo/chain.yaml -b wcoin/chain.yaml \
  -a-rpc http://127.0.0.1:26657 -a-grpc http://127.0.0.1:9090 \
  -b-rpc http://127.0.0.1:26667 -b-grpc http://127.0.0.1:9092 -o hermes.toml

hermes --config hermes.toml create channel --a-chain demo-local-1 --b-chain wcoin-local-1 \
  --a-port transfer --b-port transfer --new-client-connection --yes

blockchain-ibc denom transfer/channel-0/factory/demo1.../points
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-ibc@latest
```

Requirements:

- Chains with ibc-go v11 and the transfer module, as Ignite v30 scaffolds them
- The Hermes relayer v1.13 to relay packets

### blockchain-market

A player-to-player marketplace: sellers list items in escrow at a unit price, buyers pay and receive them, and an optional fee goes to a fee account.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-market` |
| Status | in progress, after the first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | not on GitHub yet |
| Page | https://chain.itkamianets.com/packages/blockchain-market |

**Purpose.** Games and apps on a chain need players to trade items without trusting each other, and the Cosmos SDK has no marketplace module. blockchain-market holds the items of each listing in escrow in its module account and swaps them for the price in one transaction. An item is any bank denom: a fungible token made with blockchain-token, or a denom with a supply of 1 for a unique item. What items are and what the fee is stay decisions of each chain, set in its parameters.

**Builds on:**

- Cosmos SDK x/bank and module accounts
- The end blocker for expired listings
- The fee collector account of x/auth, paid out by x/distribution

**Usage.** A seller creates a listing with an amount of an item denom and a price per unit in another denom; the items move into the module account. A buyer buys any quantity up to what is left and pays the price times the quantity: the fee goes to the fee recipient, the rest to the seller, and the items to the buyer. The seller can cancel and get the rest back; with max_listing_duration set, the end blocker returns the items of expired listings.

**Includes:**

- Built and tested on Cosmos SDK v0.55; the GitHub repository is not created yet and nothing is released
- Listings, partial buys, cancel, expiry, fee parameters, events and an escrow invariant

**API:**

| Member | What it does |
|---|---|
| `MsgCreateListing{seller, item, price_per_unit}` | Escrows the items and returns the listing id; the price denom differs from the item and must be allowed. |
| `MsgBuy{buyer, listing_id, quantity}` | Buys part or all of what is left; returns what was paid and the fee. |
| `MsgCancelListing{seller, listing_id}` | Returns the items still in escrow to the seller. |
| `MsgUpdateParams{authority, params}` | Changes fee_bps, fee_recipient, allowed_price_denoms and max_listing_duration through governance. |
| `Query/Params, Query/Listing, Query/Listings{seller, denom}` | The parameters, one listing, and listings filtered by seller or item denom, paginated. |
| `keeper.EscrowInvariant, Keeper.CheckEscrow` | Checks that the module account holds exactly the items of the open listings. |

**Example:**

```go
demod tx market create-listing 10factory/demo1.../sword 5000udemo --from alice
demod tx market buy 1 3 --from bob
demod tx market cancel-listing 1 --from alice
demod query market listings --seller demo1...
demod query market listing 1
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-market@latest
```

Requirements:

- Cosmos SDK v0.55 and blockchain-core v0.2.0

## Tooling

Chain configuration and testing for developers. Never part of a running node.

### blockchain-chain

Chain creation and configuration: one chain spec file for the chain ID, address prefix, native coin, accounts and module parameters, applied to Ignite and genesis.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-chain` |
| Status | v0.3.0, first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-chain |
| Page | https://chain.itkamianets.com/packages/blockchain-chain |

**Purpose.** A Cosmos SDK chain keeps its configuration in many places: the address prefix in Go code, the native denom in the bank, staking, mint and gov sections of genesis, accounts and validators in the Ignite config, minimum gas prices in app.toml. A mistake in one of them, such as a staking denom that does not match the bank metadata, shows up only when the chain starts. blockchain-chain keeps all of it in one chain spec file, checks it, and writes the Ignite config and the genesis sections from it. Ignite still scaffolds and runs the chain.

**Builds on:**

- Ignite CLI: scaffolding, config.yml and chain serve
- Cosmos SDK genesis of the auth, bank, staking, mint and gov modules

**Usage.** Describe the chain in chain.yaml at the root of its repository. Run blockchain-chain validate in CI and blockchain-chain ignite to write config.yml and the Go constants in app/chainspec. The CLI is downloaded from the GitHub releases for Linux, macOS and Windows; go get adds the spec, ignite and gen packages to your own tools. On master, blockchain-chain genesis writes the genesis of a testnet or mainnet.

**Includes:**

- v0.3.0 on blockchain-core v0.2.0 and Cosmos SDK v0.55
- validate, ignite, site and version commands
- Binaries for Linux, macOS and Windows on amd64 and arm64, with checksums
- Checked against a chain scaffolded by Ignite v30: it builds, starts and produces blocks
- On master, not yet released: the genesis command and module parameters per network

**API:**

| Member | What it does |
|---|---|
| `blockchain-chain validate` | Checks chain.yaml and every network in it, and reports every problem at once with the field to fix. |
| `blockchain-chain ignite --network local` | Writes the Ignite config.yml (accounts, validators, coin metadata, module parameters) and app/chainspec/chainspec.go. It never overwrites a file it did not generate unless you pass -force. |
| `blockchain-chain site -rpc ... -rest ...` | Writes docs/chain.json, the settings of the chain's website, from chain.yaml. |
| `blockchain-chain genesis -network <name> (-base FILE \| -binary BIN) [-o FILE] [-prelaunch] [-check]` | On master, not yet released: writes genesis.<network>.json from chain.yaml (chain ID, genesis time, coin, module parameters, accounts, validators by gentx or pubkey, supply) and prints its sha256. -prelaunch leaves the validators out for their gentxs; -check writes nothing and fails when the committed file is stale. It never runs a chain. |
| `blockchain-chain version` | Prints the version. |
| `spec.Load(path), ignite.Build(r), gen.Constants(r, pkg)` | The same steps in Go, for tests and custom tools. |

**Example:**

```yaml
# chain.yaml
version: 1

chain:
  id: demo-local-1
  name: Demo Chain
  prefix: demo

coin:
  name: Demo Coin
  symbol: DEMO
  display: demo
  exponent: 6          # 1 demo = 10^6 udemo

accounts:              # balances in display units
  - name: alice
    balance: "1000000"
validators:
  - name: alice
    bonded: "100000"

modules:
  staking:
    unbonding_time: 1814400s

networks:
  testnet:
    chain_id: demo-test-1
    genesis_time: "2027-01-15T12:00:00Z"   # for blockchain-chain genesis (on master)
    total_supply: "10000000"
    accounts:
      - { name: founder, address: demo1..., balance: "10000000" }
    validators:
      - { name: founder, bonded: "1000000", gentx: gentx/founder.json }
      # or: pubkey: <base64 ed25519>, moniker, commission
    modules:            # merged over the top level modules (on master)
      gov:
        voting_period: 172800s
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-chain@latest
```

Requirements:

- Go 1.27, only to build it or use it as a library
- Ignite CLI v30 for local development
- A chain created from the chain constructor, or an existing Cosmos SDK chain

### blockchain-testing

Testing for chains and modules: keeper fixtures, in-process test networks, funded accounts, genesis checks and upgrade tests.

| | |
|---|---|
| Go module | `github.com/IT-Kamianets/blockchain-testing` |
| Status | v0.1.2, first release |
| Depends on | [`blockchain-core`](#blockchain-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-testing |
| Page | https://chain.itkamianets.com/packages/blockchain-testing |

**Purpose.** A chain moves real value, so every module change needs tests at three levels: the keeper alone, the whole application, and a running network. The Cosmos SDK ships the pieces, such as its integration test framework and in-process test network; blockchain-testing puts them together for chains built with the framework, reads the chain spec, and adds the checks every chain needs, such as genesis validation and a rehearsal of each software upgrade.

**Builds on:**

- Cosmos SDK testutil: the integration test framework and testutil/network
- Go's testing package

**Usage.** Use it from Go tests in a module or chain repository. chaintest.NewApp builds an in-memory app with the real auth and bank keepers and the modules under test, optionally from chain.yaml; Deliver runs messages and returns their events. GenesisRoundTrip checks export and import, RehearseUpgrade runs a blockchain-core upgrade registry through x/upgrade, and Network starts validators in the test process.

**Includes:**

- v0.1.2 on Cosmos SDK v0.55
- In-memory app, chain spec, genesis round trip, upgrade rehearsal and in-process networks
- Used by the tests of blockchain-token, blockchain-identity and blockchain-rewards
- On master, not yet released: signed transactions with fees on in-process networks, and localnet/ for N validators in Docker, whose Docker run is not verified yet

**API:**

| Member | What it does |
|---|---|
| `chaintest.NewApp(t, Options{Spec, StoreKeys, ModuleAccounts, Codecs, Modules, Upgrade})` | Builds the app for one test; Modules creates your keepers from the real auth and bank keepers. |
| `app.Account(name), app.Fund(addr, coins), app.Balance(addr, denom)` | Stable test addresses, coins through the bank module, balances. |
| `app.Deliver(msg), app.QueryConn(), app.NextBlock()` | Runs a message and returns its response and events; a gRPC connection for query clients; the next block with its blockers. |
| `chaintest.GenesisRoundTrip(t, build, fill)` | Checks that the state survives export and import. |
| `chaintest.RehearseUpgrade(t, app, UpgradeRehearsal{Registry, Name, FromVersions, Before, After})` | Runs a software upgrade and checks the migrated state. |
| `chaintest.Network(t, NetworkOptions{AppConfig, Validators, Spec})` | Starts an in-process network with RPC, REST and gRPC. |
| `chaintest.NewTxClient(t, n): Broadcast(from, opts, msgs...), MustBroadcast, Send(from, to, coins, opts), WaitForTx(hash)` | On master, not yet released: signs with fees and simulated gas, broadcasts, waits for the block and returns a *TxError that errors.Is matches with SDK errors. NetworkOptions gains Accounts and MinGasPrices. |
| `localnet/localnet.sh build\|init\|up\|status\|logs\|down\|clean\|start` | On master, not yet released: N validators of a chain binary in Docker, built from a Dockerfile template. Not yet run in Docker. |

**Example:**

```go
func TestMintRespectsCap(t *testing.T) {
	app, _ := newApp(t) // chaintest.NewApp with the token module and chain.yaml
	alice := app.Account("alice")

	res := app.MustDeliver(&types.MsgCreateDenom{Creator: app.Address(alice), Subdenom: "points", MaxSupply: math.NewInt(100)})
	var created types.MsgCreateDenomResponse
	app.Unpack(res, &created)

	_, err := app.Deliver(&types.MsgMint{Admin: app.Address(alice), Amount: sdk.NewInt64Coin(created.Denom, 101)})
	if !types.IsErr(err, types.ErrSupplyCap) {
		t.Fatal(err)
	}
}
```

**Install:**

```text
go get github.com/IT-Kamianets/blockchain-testing@latest
```

Requirements:

- Go 1.27 and Cosmos SDK v0.55
- blockchain-core and blockchain-chain v0.2.0

## Clients

Libraries applications use to talk to a chain.

### blockchain-client

The TypeScript client SDK for applications: connect to a chain, read balances and tokens, build and sign messages, and give wallets the chain info.

| | |
|---|---|
| npm | `@itkamianets/blockchain-client` |
| Status | in progress, first release |
| Depends on | nothing in the framework |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/blockchain-client |
| Page | https://chain.itkamianets.com/packages/blockchain-client |

**Purpose.** Web, mobile and server applications talk to a chain over CometBFT RPC, REST and gRPC, sign transactions with a wallet, and need types for every module message. CosmJS already does the connecting and signing. blockchain-client adds what is specific to chains built with the framework: generated types for the framework modules, short helpers for common tasks such as creating a token, amounts shown in display units from the chain's metadata, and chain info that wallets such as Keplr accept.

**Builds on:**

- CosmJS: connection, accounts and signing
- Protobuf code generation with buf from the modules' .proto files

**Usage.** Read the chain info from the chain's chain.yaml with chainInfoFromSpec, or write it yourself, and connect with createChainClient. Queries work without a signer; for transactions pass the user's wallet in a browser or a signer from a mnemonic on a server. client.token builds, signs and broadcasts the token messages with a fee estimated from a simulation.

**Includes:**

- v0.1.1 released on GitHub, on CosmJS 0.39; publishing to npm as @itkamianets/blockchain-client is the next step
- Queries, signing, token helpers, display amounts, chain info from chain.yaml and for wallets
- Unit tests and an integration test against a real chain with the token module
- On master, not yet released: identity and rewards helpers, Amino JSON converters for Ledger signing, and the gasAdjustment option

**API:**

| Member | What it does |
|---|---|
| `createChainClient({ chain, rpc?, signer? })` | Connects to a chain; without a signer only queries are available. |
| `chainInfoFromSpec(yamlText, { network?, rpc?, gasPrice? })` | Reads the chain ID, prefix and native coin from chain.yaml. |
| `client.balances(address)` | Every balance of an address, with display amounts from the bank metadata. |
| `client.token.createDenom({ subdenom, maxSupply?, metadata? })` | Creates a denom and returns its full name; mint, burn, changeAdmin, renounceAdmin and setMetadata work the same way. |
| `client.identity.grantRole({ role, account, expires? }), client.identity.hasRole(account, role)` | On master: the identity messages and queries; setProfile, deleteProfile, revokeRole and renounceRole work the same way. |
| `client.rewards.createProgram({ ..., interval \| epochIdentifier })` | On master: creates a reward program and returns its id; fundProgram, reportWeights and cancelProgram work the same way. |
| `createAminoTypes(), frameworkAminoConverters(), aminoSignerFromMnemonic(mnemonic, chain)` | On master: Amino JSON converters for the framework messages, so a Ledger can sign, and an Amino-only signer for tests. |
| `toDisplay(amount, unit) / toBase(amount, unit)` | Converts between base units such as udemo and display units such as demo. |
| `walletChainInfo(chain)` | Returns the chain info a wallet needs to add the chain. |

**Example:**

```ts
import { chainInfoFromSpec, createChainClient, signerFromMnemonic } from '@itkamianets/blockchain-client';

const chain = chainInfoFromSpec(chainYaml, { rpc: 'http://localhost:26657', gasPrice: '0.025' });
const client = await createChainClient({ chain, signer: await signerFromMnemonic(mnemonic, chain) });

const { denom } = await client.token.createDenom({ subdenom: 'points', maxSupply: '1000000' });
await client.token.mint({ amount: { denom, amount: '1000' }, recipient: 'demo1bob...' });
await client.balances('demo1bob...'); // [{ denom, amount: '1000', display: ... }]
```

**Install:**

```text
npm install @itkamianets/blockchain-client
```

Requirements:

- Node.js 22 or later, or a modern browser
- A wallet or a signer from CosmJS for transactions
