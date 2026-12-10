import { Component, inject } from '@angular/core';
import { ContactService } from '../../../../core/services/contact.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  readonly contactService = inject(ContactService);

  readonly microProofs: readonly string[] = [
    '+20 anos em TI corporativa',
    'Atendimento direto sem intermediários',
    'Arquitetura com IA e código próprio',
    'Porto Alegre/RS e remoto',
  ];

  scrollToCase(event: Event): void {
    event.preventDefault();
    this.contactService.scrollToSection('case-synapse');
  }
}
