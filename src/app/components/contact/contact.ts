import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { IconName, PROFILE } from '../../data/portfolio.data';

interface ContactItem {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  copy?: string;
  external?: boolean;
}

@Component({
  selector: 'app-contact',
  imports: [Icon, RevealDirective, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact.scss',
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="box" appReveal="zoom">
          <div class="glow" aria-hidden="true"></div>

          <div class="intro">
            <span class="eyebrow">Contact</span>
            <h2>Let's build something <span class="gradient-text">great together</span></h2>
            <p>Have a role, a project or an idea? I'm always happy to talk about .NET, Angular and building great software. I usually reply within a day.</p>

            <ul class="items">
              @for (c of items; track c.label) {
                <li>
                  <a class="item" [href]="c.href" [attr.target]="c.external ? '_blank' : null" [attr.rel]="c.external ? 'noopener' : null">
                    <span class="icon-badge"><app-icon [name]="c.icon" [size]="20" /></span>
                    <span class="txt"><small>{{ c.label }}</small><strong>{{ c.value }}</strong></span>
                  </a>
                  @if (c.copy) {
                    <button type="button" class="copy" (click)="copy(c)" [attr.aria-label]="'Copy ' + c.label">
                      <app-icon [name]="copied() === c.label ? 'check' : 'copy'" [size]="16" />
                    </button>
                  }
                </li>
              }
            </ul>
          </div>

          <form class="form card" (ngSubmit)="send()" #f="ngForm">
            <h3>Send a message</h3>
            <label>
              <span>Your name</span>
              <input name="name" [(ngModel)]="name" required autocomplete="name" placeholder="Jane Doe" />
            </label>
            <label>
              <span>Subject</span>
              <input name="subject" [(ngModel)]="subject" autocomplete="off" placeholder="Job opportunity / Project" />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" [(ngModel)]="message" required rows="5" placeholder="Tell me a little about it…"></textarea>
            </label>
            <button class="btn primary" type="submit" [disabled]="f.invalid">
              <app-icon name="send" [size]="18" /> Send message
            </button>
            <small class="hint">Opens your email app with the message ready to send.</small>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly p = PROFILE;
  protected readonly copied = signal<string | null>(null);
  protected name = '';
  protected subject = '';
  protected message = '';

  protected readonly items: ContactItem[] = [
    { icon: 'mail', label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, copy: PROFILE.email },
    { icon: 'phone', label: 'Phone', value: PROFILE.phoneDisplay, href: `tel:${PROFILE.phone}`, copy: PROFILE.phone },
    { icon: 'linkedin', label: 'LinkedIn', value: 'in/mostafa-zaghlol', href: PROFILE.linkedin, external: true },
    { icon: 'github', label: 'GitHub', value: 'mostafazaghlol460', href: PROFILE.github, external: true },
  ];

  protected async copy(c: ContactItem): Promise<void> {
    try {
      await navigator.clipboard.writeText(c.copy!);
      this.copied.set(c.label);
      setTimeout(() => this.copied.set(null), 1800);
    } catch { /* clipboard unavailable */ }
  }

  protected send(): void {
    const subject = this.subject.trim() || `Hello from ${this.name.trim()}`;
    const body = `${this.message.trim()}\n\n— ${this.name.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
