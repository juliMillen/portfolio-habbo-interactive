import { Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectItem } from '../../models/portfolio.models';

type FilterCategory = 'Todos' | ProjectItem['category'];

@Component({
  selector: 'app-projects-panel',
  standalone: true,
  template: `
    <div class="space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#d4cfc3] pb-4">
        <p class="text-sm text-[#434957] max-w-[44ch]">
          Selección de proyectos donde combino Angular, TypeScript, diseño UI y detalles interactivos.
        </p>

        <div
          class="flex flex-wrap items-center gap-1 border-2 border-[#181b22] bg-[#e5e0d4] p-1 shrink-0"
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
        >
          @for (cat of categories; track cat) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="filter() === cat"
              (click)="filter.set(cat)"
              [class]="
                filter() === cat
                  ? 'px-2.5 py-1 text-xs font-semibold whitespace-nowrap bg-[#181b22] text-[#f7f4ed] cursor-pointer'
                  : 'px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-[#39404f] hover:text-[#181b22] cursor-pointer'
              "
            >
              {{ cat }}
            </button>
          }
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        @for (project of filteredProjects(); track project.id; let idx = $index) {
          <article class="flex flex-col border-2 border-[#181b22] bg-[#fffdf8] shadow-[3px_3px_0_rgba(24,27,34,0.16)]">
            <div
              [style.backgroundColor]="project.palette.bg"
              class="relative h-28 border-b-2 border-[#181b22] p-4 flex flex-col justify-between overflow-hidden"
            >
              <div class="flex items-start justify-between gap-2 relative z-10">
                <span
                  [style.color]="project.palette.accent"
                  class="font-mono text-xs font-semibold tabular-nums"
                >
                  0{{ idx + 1 }} · {{ project.year }}
                </span>
                <span class="text-[11px] text-white/80 font-medium">
                  {{ project.category }}
                </span>
              </div>
              <h3
                [style.color]="project.palette.ink"
                class="font-pixel text-xl font-bold leading-tight relative z-10"
              >
                {{ project.title }}
              </h3>
              <div
                aria-hidden="true"
                class="absolute right-3 bottom-3 grid grid-cols-3 gap-1 opacity-25"
              >
                @for (dot of pixelDots; track dot) {
                  <span
                    [style.backgroundColor]="
                      dot % 2 === 0 ? project.palette.accent : '#ffffff'
                    "
                    class="h-2.5 w-2.5"
                  ></span>
                }
              </div>
            </div>

            <div class="flex flex-1 flex-col p-4">
              <p class="text-xs font-medium text-[#5a6273]">
                {{ project.role }}
              </p>
              <p class="mt-2 text-sm leading-relaxed text-[#252a34] flex-1">
                {{ project.summary }}
              </p>
              <p class="mt-3 text-xs font-semibold text-[#1f5c4e]">
                {{ project.outcome }}
              </p>
              <p class="mt-2 text-[11px] text-[#5e6575]">
                {{ project.stack.join(' · ') }}
              </p>

              <div class="mt-4 flex items-center gap-4 border-t border-[#e5e0d4] pt-3 text-xs font-semibold">
                @if (project.liveUrl) {
                  <a
                    [href]="project.liveUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex items-center gap-1 text-[#2b5278] hover:text-[#181b22] underline underline-offset-4"
                  >
                    <span>Ver proyecto</span>
                  </a>
                }
                @if (project.repoUrl) {
                  <a
                    [href]="project.repoUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex items-center gap-1 text-[#4c5466] hover:text-[#181b22] underline underline-offset-4"
                  >
                    <span>Código</span>
                  </a>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  `,
})
export class ProjectsPanelComponent {
  readonly categories: FilterCategory[] = ['Todos', 'Web', 'Interactivo', 'Diseño UI'];
  readonly filter = signal<FilterCategory>('Todos');
  readonly pixelDots = [0, 1, 2, 3, 4, 5];

  readonly filteredProjects = computed(() => {
    const active = this.filter();
    return active === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);
  });
}
