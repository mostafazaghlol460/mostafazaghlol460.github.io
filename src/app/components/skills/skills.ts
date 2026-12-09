import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { SKILL_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './skills.scss',
  template: `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-head center" appReveal>
          <span class="eyebrow">Skills</span>
          <h2>My <span class="gradient-text">technical toolkit</span></h2>
          <p>The technologies, patterns and practices I use to design and ship production software.</p>
        </div>

        <div class="groups">
          @for (g of groups; track g.title; let i = $index) {
            <article class="group card" appReveal [revealDelay]="(i % 3) * 100"
                     (pointermove)="track($event)">
              <div class="glow" aria-hidden="true"></div>
              <header>
                <div class="icon-badge"><app-icon [name]="g.icon" [size]="22" /></div>
                <div>
                  <h3>{{ g.title }}</h3>
                  <span class="count">{{ g.skills.length }} skills</span>
                </div>
              </header>
              <ul class="chips">
                @for (s of g.skills; track s) {
                  <li class="chip">{{ s }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;

  /** Spotlight effect that follows the pointer across a card. */
  protected track(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
