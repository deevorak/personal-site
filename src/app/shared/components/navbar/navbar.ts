import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { Subscription, filter } from 'rxjs';
import { ContactService } from '../../../core/services/contact.service';
import { ThemeService } from '../../../core/services/theme.service';
import { Icon } from '../icon/icon';

interface NavLinkItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgbCollapseModule, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit, OnDestroy {
  readonly contactService = inject(ContactService);
  readonly themeService = inject(ThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  readonly isMenuCollapsed = signal(true);
  readonly activeSection = signal<string>(this.isHomeRoute() ? 'inicio' : '');
  readonly isScrolled = signal(!this.isHomeRoute());

  readonly navLinks: readonly NavLinkItem[] = [
    { id: 'impacto', label: 'Impacto' },
    { id: 'solucoes', label: 'Soluções' },
    { id: 'case-synapse', label: 'Case Synapse' },
    { id: 'por-que-trabalhar', label: 'Diferenciais' },
    { id: 'tecnologias', label: 'Tecnologia' },
    { id: 'como-funciona', label: 'Processo' },
    { id: 'faq', label: 'Dúvidas' },
    { id: 'contato', label: 'Contato' },
  ];

  private readonly sectionIds: readonly string[] = ['inicio', ...this.navLinks.map((item) => item.id)];
  private scrollListener?: () => void;
  private rafId?: number;
  private routerSub?: Subscription;

  ngOnInit(): void {
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const onHome = this.isPathHome(event.urlAfterRedirects);
        this.isScrolled.set(!onHome || (typeof window !== 'undefined' && window.scrollY > 24));
        if (!onHome) {
          this.activeSection.set('');
          return;
        }
        if (typeof window !== 'undefined') {
          this.scheduleScrollUpdate();
        }
      });

    if (typeof window === 'undefined') return;

    this.scrollListener = () => this.scheduleScrollUpdate();
    window.addEventListener('scroll', this.scrollListener, { passive: true });
    window.addEventListener('resize', this.scrollListener, { passive: true });

    this.updateScrollState();
    this.scheduleScrollUpdate();
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      if (this.scrollListener) {
        window.removeEventListener('scroll', this.scrollListener);
        window.removeEventListener('resize', this.scrollListener);
      }
      if (this.rafId !== undefined) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = undefined;
      }
    }
    this.routerSub?.unsubscribe();
  }

  toggleMenu(): void {
    this.isMenuCollapsed.update((collapsed) => !collapsed);
  }

  navigateTo(sectionId: string, event: Event): void {
    event.preventDefault();
    this.isMenuCollapsed.set(true);
    if (this.isHomeRoute()) {
      this.activeSection.set(sectionId);
    }
    this.contactService.scrollToSection(sectionId);
  }

  private isHomeRoute(): boolean {
    const rawUrl = this.router.navigated ? this.router.url : this.location.path();
    return this.isPathHome(rawUrl);
  }

  private isPathHome(rawUrl: string): boolean {
    const path = rawUrl.split(/[?#]/)[0];
    return path === '' || path === '/';
  }

  private scheduleScrollUpdate(): void {
    if (typeof window === 'undefined' || this.rafId !== undefined) return;

    this.rafId = window.requestAnimationFrame(() => {
      this.rafId = undefined;
      this.updateScrollState();
    });
  }

  private updateScrollState(): void {
    const onHome = this.isHomeRoute();
    this.isScrolled.set(!onHome || window.scrollY > 24);
    if (!onHome) {
      this.activeSection.set('');
      return;
    }
    this.updateActiveSection();
  }

  private updateActiveSection(): void {
    const sections: HTMLElement[] = [];
    for (const id of this.sectionIds) {
      const el = this.document.getElementById(id);
      if (el) {
        sections.push(el);
      }
    }
    if (sections.length === 0) return;

    const docEl = this.document.documentElement;
    if (
      window.scrollY > 24 &&
      docEl.scrollHeight > window.innerHeight &&
      window.scrollY + window.innerHeight >= docEl.scrollHeight - 2
    ) {
      this.activeSection.set(sections[sections.length - 1].id);
      return;
    }

    const activationOffset = Math.min(Math.max(120, window.innerHeight * 0.25), 240);
    let currentId = sections[0].id;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= activationOffset) {
        currentId = section.id;
      }
    }

    this.activeSection.set(currentId);
  }
}
