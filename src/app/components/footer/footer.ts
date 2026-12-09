import { ChangeDetectionStrategy, Component, VERSION, signal } from '@angular/core';
import { Icon } from '../../shared/icon';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <footer>
      <div class="container inner">
        <div class="brand">
          <span class="logo">MZ</span>
          <div>
            <strong>{{ p.name }}</strong>
            <small>{{ p.title }} · .NET & Angular</small>
          </div>
        </div>
        <nav class="links" aria-label="Footer">
          @for (l of links; track l.id) { <a [href]="'#' + l.id">{{ l.label }}</a> }
        </nav>
        <div class="socials">
          <a class="icon-btn" [href]="p.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><app-icon name="linkedin" [size]="17" /></a>
          <a class="icon-btn" [href]="p.github" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" [size]="17" /></a>
          <a class="icon-btn" [href]="'mailto:' + p.email" aria-label="Email"><app-icon name="mail" [size]="17" /></a>
        </div>
      </div>
      <div class="container copy">
        <span>© {{ year }} {{ p.name }}. All rights reserved.</span>
        <span>Designed & built with Angular {{ ngMajor }}</span>
      </div>
    </footer>

    <button type="button" class="to-top" [class.show]="showTop()" (click)="top()" aria-label="Back to top">
      <app-icon name="arrow-up" [size]="20" />
    </button>
  `,
  styles: `
    footer { border-top: 1px solid var(--border); padding: 44px 0 28px; margin-top: 40px; }
    .inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand strong { display: block; font-family: var(--font-head); }
    .brand small { color: var(--dim); font-size: .84rem; }
    .logo { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 13px; color: #fff; font-family: var(--font-head);
            font-weight: 700; font-size: .9rem; background: linear-gradient(135deg, #7c3aed, #0891b2); }
    .links { display: flex; flex-wrap: wrap; gap: 6px 22px; }
    .links a { color: var(--muted); font-size: .92rem; transition: color .2s; }
    .links a:hover { color: var(--text); }
    .socials { display: flex; gap: 10px; }
    .copy { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-top: 32px; padding-top: 22px;
            border-top: 1px solid var(--border); color: var(--dim); font-size: .84rem; }
    .to-top { position: fixed; right: 22px; bottom: calc(22px + env(safe-area-inset-bottom)); z-index: 90; display: grid; place-items: center;
              width: 48px; height: 48px; border-radius: 16px; color: #fff; background: linear-gradient(135deg, #7c3aed, #0891b2);
              box-shadow: 0 12px 30px -8px rgba(124, 58, 237, .8); opacity: 0; transform: translateY(20px) scale(.9);
              pointer-events: none; transition: all .4s var(--ease); }
    .to-top.show { opacity: 1; transform: none; pointer-events: auto; }
    .to-top:hover { transform: translateY(-3px); }
    @media (max-width: 760px) {
      .inner, .copy { flex-direction: column; text-align: center; }
      .links { justify-content: center; }
      .to-top { right: 16px; width: 44px; height: 44px; }
    }
  `,
})
export class Footer {
  protected readonly p = PROFILE;
  protected readonly links = NAV_LINKS;
  protected readonly year = new Date().getFullYear();
  protected readonly ngMajor = VERSION.major;
  protected readonly showTop = signal(false);

  protected onScroll(): void {
    const show = window.scrollY > 700;
    if (show !== this.showTop()) this.showTop.set(show);
  }

  protected top(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
