import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { CERTIFICATIONS, EDUCATION, LANGUAGES } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './education.scss',
  template: `
    <section id="education" class="section">
      <div class="container">
        <div class="section-head center" appReveal>
          <span class="eyebrow">Education</span>
          <h2>Learning & <span class="gradient-text">credentials</span></h2>
          <p>A solid computer science foundation, sharpened by intensive professional training.</p>
        </div>

        <div class="layout">
          <div class="edu">
            @for (e of education; track e.title; let i = $index) {
              <article class="card hoverable item" appReveal [revealDelay]="i * 90">
                <div class="icon-badge"><app-icon name="graduation" [size]="22" /></div>
                <div class="info">
                  <span class="period">{{ e.period }}</span>
                  <h3>{{ e.title }}</h3>
                  <p class="org">{{ e.org }} — {{ e.place }}</p>
                  <p class="note">{{ e.note }}</p>
                </div>
              </article>
            }
          </div>

          <div class="side">
            <div class="card panel" appReveal="right">
              <h3 class="panel-title"><app-icon name="award" [size]="20" /> Certifications</h3>
              <ul class="certs">
                @for (c of certs; track c.title) {
                  <li>
                    <span class="seal"><app-icon name="check" [size]="14" /></span>
                    <div><strong>{{ c.title }}</strong><small>{{ c.org }} · {{ c.date }}</small></div>
                  </li>
                }
              </ul>
            </div>

            <div class="card panel" appReveal="right" [revealDelay]="120">
              <h3 class="panel-title"><app-icon name="globe" [size]="20" /> Languages</h3>
              <ul class="langs">
                @for (l of languages; track l.name) {
                  <li>
                    <div class="row"><strong>{{ l.name }}</strong><small>{{ l.level }}</small></div>
                    <div class="meter"><span [style.width.%]="l.value"></span></div>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Education {
  protected readonly education = EDUCATION;
  protected readonly certs = CERTIFICATIONS;
  protected readonly languages = LANGUAGES;
}
