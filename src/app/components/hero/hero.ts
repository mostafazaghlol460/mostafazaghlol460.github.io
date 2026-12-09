import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { Icon } from '../../shared/icon';
import { MARQUEE, PROFILE, YEARS_OF_EXPERIENCE } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  imports: [Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly p = PROFILE;
  protected readonly years = YEARS_OF_EXPERIENCE;
  protected readonly marquee = [...MARQUEE, ...MARQUEE];
  protected readonly typed = signal('');

  constructor() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.typed.set(PROFILE.roles[0]);
      return;
    }
    let role = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = PROFILE.roles[role];
      chars += deleting ? -1 : 1;
      this.typed.set(word.slice(0, chars));
      let delay = deleting ? 35 : 70;
      if (!deleting && chars === word.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && chars === 0) {
        deleting = false;
        role = (role + 1) % PROFILE.roles.length;
        delay = 350;
      }
      timer = setTimeout(step, delay);
    };
    timer = setTimeout(step, 600);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }

  protected scrollTo(id: string, ev: Event): void {
    ev.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
