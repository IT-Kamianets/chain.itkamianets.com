import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import docsData from '../../../data/docs/docs.json';
import { DOCS_PAGES, type DocsPage } from '../../feature/docs/docs-pages';
import {
	DocBlocksComponent,
	sectionId,
	type DocPageContent,
} from '../../shared/doc-blocks/doc-blocks.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [
		NgTemplateOutlet,
		RouterLink,
		RouterLinkActive,
		DocBlocksComponent,
		IconComponent,
		TrPipe,
	],
	templateUrl: './docs.component.html',
})
export class DocsComponent {
	private readonly _index = DOCS_PAGES.findIndex(
		(item) => item.page === inject(ActivatedRoute).snapshot.data['page'],
	);

	protected readonly content = (docsData as unknown as Record<DocsPage, DocPageContent>)[
		DOCS_PAGES[this._index].page
	];
	protected readonly nav = DOCS_PAGES;
	protected readonly previous = DOCS_PAGES[this._index - 1];
	protected readonly next = DOCS_PAGES[this._index + 1];
	protected readonly sectionId = sectionId;
}
