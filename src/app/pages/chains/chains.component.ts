import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogChains, STATUS_LABELS } from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './chains.component.html',
})
export class ChainsComponent {
	protected readonly chains = catalogChains;
	protected readonly statusLabels = STATUS_LABELS;
}
