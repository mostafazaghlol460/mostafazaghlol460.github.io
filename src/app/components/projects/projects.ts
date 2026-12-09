import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { Mockup } from './mockup';
import { ProjectModal } from './project-modal';
import { PROFILE, PROJECTS, Project, ProjectCategory } from '../../data/portfolio.data';

type Filter = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective, Mockup, ProjectModal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly github = PROFILE.github;
  protected readonly filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Front-End' },
  ];
  protected readonly filter = signal<Filter>('all');
  protected readonly selected = signal<Project | null>(null);
  protected readonly selectedPlay = signal(false);

  protected readonly visible = computed(() => {
    const f = this.filter();
    return f === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === f);
  });

  protected count(f: Filter): number {
    return f === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
  }

  protected openProject(p: Project, play = false, ev?: Event): void {
    ev?.stopPropagation();
    this.selectedPlay.set(play);
    this.selected.set(p);
  }

  protected categoryLabel(c: ProjectCategory): string {
    return c === 'enterprise' ? 'Enterprise' : c === 'fullstack' ? 'Full-Stack' : 'Front-End';
  }
}
