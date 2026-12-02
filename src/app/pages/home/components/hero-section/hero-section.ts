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
}
