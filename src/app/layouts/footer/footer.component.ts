import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateService } from '@wawjs/ngx-translate';
import {
	GITHUB_ORG_URL,
	catalogChains,
	catalogConstructors,
	catalogPackages,
} from '../../feature/catalog/catalog.data';
import { companyProfile } from '../../feature/company/company.data';
import { DOCS_PAGES } from '../../feature/docs/docs-pages';
import { TrPipe } from '../../shared/translate/tr.pipe';

/** English source text; translated through the dictionary so the footer follows the active language. */
const FOOTER_DESCRIPTION =
	'An open-source framework for independent blockchains on Cosmos SDK: reusable modules, a chain spec, testing, a TypeScript client and constructors.';

@Component({
	selector: 'app-footer',
	imports: [RouterLink, TrPipe],
	templateUrl: './footer.component.html',
})
export class FooterComponent {
	private readonly _translateService = inject(TranslateService);

	protected readonly company = companyProfile;
	protected readonly currentYear = new Date().getFullYear();
	protected readonly githubUrl = GITHUB_ORG_URL;
	protected readonly packages = catalogPackages;
	protected readonly constructors = catalogConstructors;
	protected readonly chains = catalogChains;
	protected readonly docLinks = DOCS_PAGES;
	protected readonly companyDescription = computed(() =>
		this._translateService.translate(FOOTER_DESCRIPTION)(),
	);
}
