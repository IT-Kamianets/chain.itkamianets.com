import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
	catalogChains,
	catalogConstructors,
	catalogPackages,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [NgOptimizedImage, RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './landing.component.html',
})
export class LandingComponent {
	protected readonly packages = catalogPackages;
	protected readonly chains = catalogChains;
	protected readonly constructors = catalogConstructors;

	/** What the dependencies already do; the framework uses them as they are. */
	protected readonly upstream = [
		'Accounts, balances, staking and governance',
		'Consensus and networking between validators',
		'The module system and software upgrades',
		'Scaffolding and a local development chain',
	];

	/** What the framework adds on top. */
	protected readonly framework = [
		'One chain spec for the coin, prefix and parameters',
		'A module for additional tokens',
		'Tests for modules, networks and upgrades',
		'A TypeScript client and starter repositories',
	];

	protected readonly stack = [
		{
			name: 'Cosmos SDK',
			text: 'The application framework: modules, accounts, staking, governance, upgrades.',
		},
		{ name: 'CometBFT', text: 'Byzantine fault tolerant consensus and networking.' },
		{ name: 'Ignite CLI', text: 'Scaffolding and the local development loop.' },
		{ name: 'Go', text: 'The chain binary and every module.' },
		{ name: 'Protobuf', text: 'Module messages, queries and state, shared with clients.' },
		{ name: 'TypeScript', text: 'The client SDK for web, mobile and server applications.' },
	];

	/** How starting a chain is meant to look; the commands are planned. */
	protected readonly session = `$ git clone https://github.com/IT-Kamianets/blockchain-constructor-chain demo-chain
$ cd demo-chain
$ blockchain-chain validate
chain.yaml: demo-local-1, prefix demo, native coin udemo (1 demo = 10^6 udemo)
$ blockchain-chain ignite --network local
$ ignite cosmos chain serve
# the local chain is running, RPC on http://localhost:26657`;
}
