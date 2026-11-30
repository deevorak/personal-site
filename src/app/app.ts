import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { Icon } from './shared/components/icon/icon';
import { ContactService } from './core/services/contact.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, Icon],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly contactService = inject(ContactService);
}
