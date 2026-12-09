import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { EXPERIENCE } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './experience.scss',
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">Experience</span>
          <h2>Where I've <span class="gradient-text">made an impact</span></h2>
          <p>From freelance storefronts to leading enterprise platforms — a track record of shipping.</p>
        </div>

        <ol class="timeline">
          @for (job of jobs; track job.company + job.role; let i = $index) {
            <li class="item" appReveal [revealDelay]="60">
              <div class="marker" [class.current]="job.current" aria-hidden="true">
                <app-icon name="briefcase" [size]="16" />
              </div>
              <article class="card hoverable entry">
                <header>
                  <div>
                    <h3>{{ job.role }}</h3>
                    <div class="company">
                      <span class="name">{{ job.company }}</span>
                      <span class="sep">•</span><span>{{ job.type }}</span>
                      @if (job.location) {
                        <span class="sep">•</span><span>{{ job.location }}</span>
                      }
                    </div>
                  </div>
                  <div class="when">
                    @if (job.current) { <span class="now"><span class="dot"></span>Current</span> }
                    <span class="period">{{ job.period }}</span>
                  </div>
                </header>
                @if (job.promotedFrom) {
                  <p class="promo"><app-icon name="arrow-up" [size]="14" /> Promoted from {{ job.promotedFrom }}</p>
                }
                <p class="summary">{{ job.summary }}</p>
                <ul class="points">
                  @for (pt of job.points; track $index) {
                    <li><app-icon name="check" [size]="16" /><span>{{ pt }}</span></li>
                  }
                </ul>
                <ul class="tech">
                  @for (t of job.tech; track t) { <li class="chip">{{ t }}</li> }
                </ul>
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly jobs = EXPERIENCE;
}
