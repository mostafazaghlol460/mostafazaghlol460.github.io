import {
  AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, computed, inject, input, output,
  signal, viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Icon } from '../../shared/icon';
import { Mockup } from './mockup';
import { Project } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-modal',
  imports: [Icon, Mockup],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './project-modal.scss',
  host: { '(document:keydown.escape)': 'close()' },
  template: `
    <div class="backdrop" (click)="close()"></div>
    <div class="dialog" role="dialog" aria-modal="true" [attr.aria-labelledby]="'pm-' + project().id" #dialog tabindex="-1">
      <button type="button" class="close icon-btn" (click)="close()" aria-label="Close project details">
        <app-icon name="x" [size]="20" />
      </button>

      <div class="media">
        @if (playing() && videoUrl(); as url) {
          <iframe [src]="url" title="{{ project().title }} demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowfullscreen></iframe>
        } @else {
          @if (project().image) {
            <img [src]="project().image" [alt]="project().title + ' screenshot'" />
          } @else if (project().mockup) {
            <app-mockup [kind]="project().mockup!" [label]="project().title + ' illustrated preview'" />
          }
          @if (project().video) {
            <button type="button" class="play" (click)="playing.set(true)">
              <span><app-icon name="play" [size]="26" /></span> Watch demo
            </button>
          }
        }
      </div>

      <div class="body">
        <div class="meta">
          <span class="year">{{ project().year }}</span>
          @if (project().metric) {
            <span class="metric"><app-icon name="zap" [size]="13" /> {{ project().metric }}</span>
          }
          @if (project().confidential) {
            <span class="conf"><app-icon name="lock" [size]="13" /> Confidential work — illustrated preview</span>
          }
        </div>
        <h3 [id]="'pm-' + project().id">{{ project().title }}</h3>
        <p class="tagline">{{ project().tagline }}</p>
        <p class="desc">{{ project().description }}</p>

        <h4>Highlights</h4>
        <ul class="hl">
          @for (h of project().highlights; track $index) {
            <li><app-icon name="check" [size]="16" /><span>{{ h }}</span></li>
          }
        </ul>

        <h4>Tech stack</h4>
        <ul class="tech">
          @for (t of project().tech; track t) { <li class="chip">{{ t }}</li> }
        </ul>

        @if (project().links.length || project().video) {
          <div class="links">
            @if (project().video) {
              <button type="button" class="btn primary sm" (click)="playing.set(true)">
                <app-icon name="play" [size]="16" /> Watch demo
              </button>
            }
            @for (l of project().links; track l.url) {
              <a class="btn ghost sm" [href]="l.url" target="_blank" rel="noopener">
                <app-icon [name]="l.icon" [size]="16" /> {{ l.label }}
              </a>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class ProjectModal implements AfterViewInit {
  private sanitizer = inject(DomSanitizer);
  project = input.required<Project>();
  autoplay = input(false);
  closed = output<void>();
  protected readonly playing = signal(false);
  private dialog = viewChild.required<ElementRef<HTMLElement>>('dialog');
  private lastFocus = document.activeElement as HTMLElement | null;

  /** Video ids come only from our own static data, so trusting the embed URL is safe. */
  protected readonly videoUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.project().video;
    return id
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`)
      : null;
  });

  constructor() {
    document.body.classList.add('no-scroll');
    inject(DestroyRef).onDestroy(() => {
      document.body.classList.remove('no-scroll');
      this.lastFocus?.focus?.();
    });
  }

  ngAfterViewInit(): void {
    if (this.autoplay()) this.playing.set(true);
    this.dialog().nativeElement.focus();
  }

  protected close(): void {
    this.closed.emit();
  }
}
