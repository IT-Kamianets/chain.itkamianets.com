import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { findChain, findConstructor, STATUS_LABELS } from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './chain-detail.component.html',
})
export class ChainDetailComponent {
	protected readonly item = findChain(inject(ActivatedRoute).snapshot.data['slug'] as string)!;
	protected readonly constructorItem = findConstructor(this.item.constructorSlug)!;
	protected readonly status = STATUS_LABELS[this.item.status];
}
