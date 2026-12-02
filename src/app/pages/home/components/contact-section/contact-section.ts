import { Component, inject } from '@angular/core';
import { ContactService } from '../../../../core/services/contact.service';
import { SolutionTopicKey } from '../../../../core/models/site-content.model';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSection {
  readonly contactService = inject(ContactService);

  onTopicChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.contactService.selectTopic(select.value as SolutionTopicKey);
  }

  onMessageInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.contactService.updateMessage(textarea.value);
  }
}
