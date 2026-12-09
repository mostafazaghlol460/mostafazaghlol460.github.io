import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { Icon } from '../../shared/icon';
import { ThemeService } from '../../shared/theme.service';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()',
    '(document:keydown.escape)': 'open.set(false)',
  },
})
export class Navbar {
  protected readonly theme = inject(ThemeService);
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly active = signal('home');
  protected readonly progress = signal(0);
  private ticking = false;

  constructor() {
    effect(() => document.body.classList.toggle('no-scroll', this.open()));
    inject(DestroyRef).onDestroy(() => document.body.classList.remove('no-scroll'));
  }

  protected onScroll(): void {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      this.scrolled.set(y > 20);
      this.progress.set(max > 0 ? Math.min(1, y / max) : 0);

      let current = this.links[0].id;
      const probe = y + window.innerHeight * 0.35;
      for (const l of this.links) {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= probe) current = l.id;
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = this.links[this.links.length - 1].id;
      }
      this.active.set(current);
    });
  }

  protected onResize(): void {
    if (window.innerWidth > 960 && this.open()) this.open.set(false);
  }

  protected go(id: string, ev: Event): void {
    ev.preventDefault();
    this.open.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);
  }
}
