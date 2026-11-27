import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import docsData from '../../../data/docs/docs.json';
import type { DocsPage } from '../../feature/docs/docs-pages';
import {
	DocBlocksComponent,
	sectionId,
	type DocPageContent,
} from '../../shared/doc-blocks/doc-blocks.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, DocBlocksComponent, TrPipe],
	templateUrl: './development.component.html',
})
export class DevelopmentComponent {
	protected readonly content = (docsData as unknown as Record<DocsPage, DocPageContent>)
		.development;
	protected readonly sectionId = sectionId;
}
