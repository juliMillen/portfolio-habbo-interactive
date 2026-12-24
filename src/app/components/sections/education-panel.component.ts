import { Component } from '@angular/core';
import { EDUCATION_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-education-panel',
  standalone: true,
  template: `
    <div class="space-y-4">
      <p class="text-sm text-[#434957]">
        Estudios universitarios, especializaciones en Angular y formación continua que respaldan mi trabajo.
      </p>

      <div class="space-y-4">
        @for (item of items; track item.id) {
          <article class="border-2 border-[#181b22] bg-[#fffdf8] p-4 shadow-[3px_3px_0_rgba(24,27,34,0.14)]">
            <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div class="flex items-start gap-2.5 min-w-0">
                <svg
                  viewBox="0 0 24 24"
                  class="h-5 w-5 shrink-0 text-[#2b6a58] mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M22 10L12 5 2 10l10 5 10-5z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <h3 class="font-pixel text-lg font-bold leading-snug text-[#14171f]">
                  {{ item.title }}
                </h3>
              </div>
              <span class="font-mono text-xs font-semibold text-[#2b6a58] tabular-nums shrink-0 sm:ml-4">
                {{ item.period }}
              </span>
            </div>

            <p class="mt-1 text-xs font-medium text-[#565e70] sm:pl-7">
              {{ item.institution }} · {{ item.location }}
            </p>
            <p class="mt-2.5 text-sm leading-relaxed text-[#282d38]">
              {{ item.description }}
            </p>
            <p class="mt-3 border-t border-[#e5e0d4] pt-2.5 text-xs text-[#555e70]">
              Enfoque: {{ item.focus.join(' · ') }}
            </p>
          </article>
        }
      </div>
    </div>
  `,
})
export class EducationPanelComponent {
  readonly items = EDUCATION_ITEMS;
}
