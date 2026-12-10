import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../core/services/contact.service';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class Privacy {
  readonly contactService = inject(ContactService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  constructor() {
    const pageTitle = 'Política de Privacidade e LGPD | Carlos Rocha Consultoria em TI';
    const pageDescription =
      'Política de Privacidade e tratamento de dados pessoais (LGPD — Lei nº 13.709/2018) do site Carlos Rocha Consultoria em TI.';
    const canonicalUrl = 'https://rocha-consultoria.tech/privacidade';

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: pageDescription });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: pageDescription });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: pageDescription });
    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
  }
}
