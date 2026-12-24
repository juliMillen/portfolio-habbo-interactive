import { Component } from '@angular/core';
import { EXPERIENCE_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience-panel',
  standalone: true,
  template: `
    <div class="space-y-4">
      <p class="text-sm text-[#434957]">
        Recorrido profesional por equipos de producto, proyectos Angular y estudios digitales.
      </p>

      <div class="space-y-4">
        @for (item of items; track item.id) {
          <article class="border-2 border-[#181b22] bg-[#fffdf8] p-4 shadow-[3px_3px_0_rgba(24,27,34,0.14)]">
            <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 class="font-pixel text-lg font-bold text-[#14171f]">
                {{ item.role }}
              </h3>
              <span class="font-mono text-xs font-semibold text-[#8c5f08] tabular-nums shrink-0">
                {{ item.period }}
              </span>
            </div>
            <p class="mt-0.5 text-xs font-medium text-[#565e70]">
              {{ item.company }} · {{ item.location }}
            </p>
            <p class="mt-3 text-sm leading-relaxed text-[#282d38]">
              {{ item.description }}
            </p>
            <ul class="mt-3 space-y-1.5 border-t border-[#e5e0d4] pt-3 text-xs text-[#3e4554]">
              @for (h of item.highlights; track h) {
                <li class="flex gap-2">
                  <span aria-hidden="true" class="text-[#c07f0b] font-bold">+</span>
                  <span>{{ h }}</span>
                </li>
              }
            </ul>
          </article>
        }
      </div>
    </div>
  `,
})
export class ExperiencePanelComponent {
  readonly items = EXPERIENCE_ITEMS;
}
