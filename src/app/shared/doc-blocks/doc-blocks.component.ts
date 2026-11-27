import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
	catalogPackages,
	installCommand,
	STATUS_LABELS,
	type CatalogStatus,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../code-block/code-block.component';
import { DependencyGraphComponent } from '../dependency-graph/dependency-graph.component';
import { RichPipe, TrPipe } from '../translate/tr.pipe';

export type DocBlock =
	| { type: 'p'; text: string }
	| { type: 'ul'; items: string[] }
	| { type: 'ol'; items: string[] }
	| { type: 'links'; items: { label: string; path: string; text: string }[] }
	| { type: 'code'; code: string }
	| { type: 'install'; packages: string[] }
	| { type: 'table'; head: string[]; rows: string[][] }
	| { type: 'phases'; items: { title: string; status: CatalogStatus; items: string[] }[] }
	| { type: 'graph' }
	| { type: 'packages' };

export interface DocSection {
	title: string;
	blocks: DocBlock[];
}

export interface DocPageContent {
	title: string;
	lead: string;
	sections: DocSection[];
}

/** The anchor of a section, from its English title, so links stay the same in every language. */
export function sectionId(title: string) {
	return title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Renders the sections of a documentation page from `src/data/docs/docs.json`. */
@Component({
	selector: 'app-doc-blocks',
	imports: [RouterLink, CodeBlockComponent, DependencyGraphComponent, TrPipe, RichPipe],
	templateUrl: './doc-blocks.component.html',
})
export class DocBlocksComponent {
	readonly sections = input.required<DocSection[]>();

	protected readonly packages = catalogPackages;
	protected readonly statusLabels = STATUS_LABELS;
	protected readonly installCommand = installCommand;
	protected readonly sectionId = sectionId;
}
