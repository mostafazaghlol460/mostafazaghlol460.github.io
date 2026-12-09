import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Animates a number from 0 to the target value when it becomes visible. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  appCountUp = input.required<number>();
  suffix = input<string>('');
  private io?: IntersectionObserver;
  private raf = 0;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const target = this.appCountUp();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.textContent = `${reduced ? target : 0}${this.suffix()}`;
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    this.io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      this.io?.disconnect();
      const start = performance.now();
      const duration = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = `${Math.round(target * eased)}${this.suffix()}`;
        if (p < 1) this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    this.io.observe(node);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
    cancelAnimationFrame(this.raf);
  }
}
