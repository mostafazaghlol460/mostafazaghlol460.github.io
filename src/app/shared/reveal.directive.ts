import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Fades/slides an element in the first time it scrolls into view.
 * Uses a single shared IntersectionObserver for the whole page.
 */
let observer: IntersectionObserver | null = null;
function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer!.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  return observer;
}

@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Delay in ms, handy for staggering items in a list. */
  revealDelay = input<number>(0);
  /** Animation variant: up (default), left, right, zoom */
  appReveal = input<'' | 'up' | 'left' | 'right' | 'zoom'>('');

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const variant = this.appReveal();
    if (variant && variant !== 'up') node.classList.add(`reveal-${variant}`);
    if (this.revealDelay()) node.style.transitionDelay = `${this.revealDelay()}ms`;
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }
    getObserver().observe(node);
  }

  ngOnDestroy(): void {
    observer?.unobserve(this.el.nativeElement);
  }
}
