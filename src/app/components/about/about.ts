import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { CountUpDirective } from '../../shared/count-up.directive';
import { IMPACT, PROFILE, SERVICES, STATS } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective, CountUpDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './about.scss',
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="layout">
          <div class="text" appReveal="left">
            <span class="eyebrow">About me</span>
            <h2>Engineering software that <span class="gradient-text">teams can rely on</span></h2>
            @for (para of p.about; track $index) {
              <p class="para">{{ para }}</p>
            }
            <div class="quick">
              <div><app-icon name="pin" [size]="16" /> {{ p.location }}</div>
              <div><app-icon name="briefcase" [size]="16" /> Senior Software Engineer at Dxify</div>
              <div><app-icon name="globe" [size]="16" /> Arabic · English</div>
            </div>
          </div>

          <div class="stats" appReveal="right">
            @for (s of stats; track s.label) {
              <div class="stat card">
                <strong class="gradient-text" [appCountUp]="s.value" [suffix]="s.suffix">0</strong>
                <span>{{ s.label }}</span>
              </div>
            }
          </div>
        </div>

        <div class="impact" appReveal>
          <div class="impact-head">
            <span class="eyebrow">Impact</span>
            <h3>Results, not just features</h3>
          </div>
          <ul>
            @for (m of impact; track m.label; let i = $index) {
              <li class="card hoverable">
                <div class="icon-badge"><app-icon [name]="m.icon" [size]="20" /></div>
                <div class="nums">
                  @if (m.before) { <span class="before">{{ m.before }}</span><app-icon class="arrow" name="arrow-right" [size]="18" /> }
                  <strong class="gradient-text">{{ m.after }}</strong>
                </div>
                <p>{{ m.label }}</p>
              </li>
            }
          </ul>
        </div>

        <div class="services">
          @for (s of services; track s.title; let i = $index) {
            <article class="service card hoverable" appReveal [revealDelay]="i * 90">
              <div class="icon-badge"><app-icon [name]="s.icon" [size]="22" /></div>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly p = PROFILE;
  protected readonly stats = STATS;
  protected readonly services = SERVICES;
  protected readonly impact = IMPACT;
}
