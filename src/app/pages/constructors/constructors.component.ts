import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogConstructors, STATUS_LABELS } from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './constructors.component.html',
})
export class ConstructorsComponent {
	protected readonly constructors = catalogConstructors;
	protected readonly statusLabels = STATUS_LABELS;
}
