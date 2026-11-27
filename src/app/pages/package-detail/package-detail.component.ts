import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
	findPackage,
	installCommand,
	LANGUAGE_LABELS,
	repoUrl,
	STATUS_LABELS,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './package-detail.component.html',
})
export class PackageDetailComponent {
	protected readonly item = findPackage(inject(ActivatedRoute).snapshot.data['slug'] as string)!;
	protected readonly repo = repoUrl(this.item.slug);
	protected readonly status = STATUS_LABELS[this.item.status];
	protected readonly languageLabel = LANGUAGE_LABELS[this.item.language];
	protected readonly install = installCommand([this.item.slug]);
	protected readonly related = this.item.related
		.map((slug) => findPackage(slug))
		.filter((related) => !!related);
}
