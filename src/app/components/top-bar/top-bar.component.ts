import { Component, input, output } from '@angular/core';
import { RoomSectionId } from '../../models/portfolio.models';

interface NavItem {
  id: RoomSectionId;
  label: string;
}

@Component({
  selector: 'app-top-bar',
  standalone: true,
  template: `
    <header class="w-full border-b border-white/10 bg-[#12161f]/95 backdrop-blur-sm sticky top-0 z-30">
      <div class="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3 md:px-8">
        <!-- Zone 1: Single-line brand wordmark -->
        <button
          type="button"
          (click)="navigate.emit('about')"
          class="font-pixel text-xl font-bold tracking-tight text-[#f7f4ed] hover:text-[#e6a822] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a822]"
        >
          {{ brandName() }}
        </button>

        <!-- Zone 2: Concise single-line navigation links -->
        <nav
          aria-label="Secciones del portfolio"
          class="hidden md:flex items-center gap-6 text-sm font-medium text-[#c8c5bc]"
        >
          @for (item of navItems; track item.id) {
            <button
              type="button"
              (click)="navigate.emit(item.id)"
              [class]="
                activeSection() === item.id
                  ? 'whitespace-nowrap shrink-0 py-1 border-b-2 border-[#e6a822] text-[#f7f4ed] transition-colors cursor-pointer'
                  : 'whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-white/30 hover:text-[#f7f4ed] transition-colors cursor-pointer'
              "
            >
              {{ item.label }}
            </button>
          }
        </nav>

        <!-- Zone 3: Single primary action -->
        <div class="flex items-center shrink-0">
          <button
            type="button"
            (click)="navigate.emit('contact')"
            class="whitespace-nowrap shrink-0 bg-[#e6a822] hover:bg-[#f0b93e] text-[#111318] font-semibold text-xs md:text-sm px-4 py-2 border-2 border-[#111318] habbo-btn-shadow transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7f4ed]"
          >
            Contacto
          </button>
        </div>
      </div>
    </header>
  `,
})
export class TopBarComponent {
  readonly brandName = input.required<string>();
  readonly activeSection = input<RoomSectionId | null>(null);
  readonly navigate = output<RoomSectionId>();

  readonly navItems: NavItem[] = [
    { id: 'projects', label: 'Proyectos' },
    { id: 'education', label: 'Formación' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'badges', label: 'Logros' },
    { id: 'about', label: 'Sobre mí' },
  ];
}
