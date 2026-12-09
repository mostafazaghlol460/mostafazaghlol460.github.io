import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Education } from './components/education/education';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { ThemeService } from './shared/theme.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#about">Skip to content</a>
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-skills />
      <app-experience />
      <app-projects />
      <app-education />
      <app-contact />
    </main>
    <app-footer />
  `,
  styles: `
    .skip { position: absolute; left: 16px; top: -60px; z-index: 300; padding: 10px 16px; border-radius: 10px;
            background: var(--accent); color: #fff; font-weight: 600; transition: top .2s; }
    .skip:focus { top: 12px; }
  `,
})
export class App {
  // Instantiate early so the theme effect runs on startup.
  private readonly theme = inject(ThemeService);

  constructor() {
    // Deep links like /#projects: the section doesn't exist until Angular renders,
    // so the browser's native jump misses it. Scroll once the view is ready.
    afterNextRender(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      requestAnimationFrame(jump);
      // Web fonts can reflow the page after the first jump — correct once they're in.
      document.fonts?.ready.then(() => requestAnimationFrame(jump));
    });
  }
}
