import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AVATAR_SPRITE_URL } from '../../data/portfolio.data';
import { PortfolioProfile } from '../../models/portfolio.models';

@Component({
  selector: 'app-about-panel',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row gap-5 items-center sm:items-start border-2 border-[#181b22] bg-[#fffdf8] p-4 shadow-[3px_3px_0_rgba(24,27,34,0.14)]">
        <div class="relative h-28 w-24 shrink-0 flex items-end justify-center border-2 border-[#181b22] bg-[#d8e3ed] overflow-hidden pt-2">
          <img
            [src]="avatarUrl"
            [alt]="'Avatar de ' + profile().name"
            referrerpolicy="no-referrer"
            class="h-24 w-auto pixel-art"
          />
        </div>

        <div class="flex-1 min-w-0 text-center sm:text-left">
          <h3 class="font-pixel text-2xl font-bold leading-tight text-[#14171f]">
            {{ profile().name }}
          </h3>
          <p class="mt-1 text-sm font-medium text-[#2b5278]">
            {{ profile().role }}
          </p>
          <p class="mt-1 text-xs text-[#596173]">
            {{ profile().location }} · &#64;{{ profile().handle }}
          </p>

          <div class="mt-3 pt-3 border-t border-[#e5e0d4]">
            @if (editingMotto()) {
              <form (ngSubmit)="saveMotto()" class="flex items-center gap-2">
                <input
                  type="text"
                  name="motto"
                  [(ngModel)]="mottoDraft"
                  maxlength="90"
                  aria-label="Editar frase personal"
                  class="flex-1 min-w-0 border-2 border-[#181b22] bg-white px-2.5 py-1 text-xs text-[#181b22] focus:outline-none focus:border-[#4a6b8a]"
                />
                <button
                  type="submit"
                  class="border-2 border-[#181b22] bg-[#2b8a78] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                >
                  Guardar
                </button>
              </form>
            } @else {
              <div class="flex items-center justify-center sm:justify-between gap-2">
                <p class="text-xs italic text-[#3c4352]">
                  “{{ profile().motto }}”
                </p>
                <button
                  type="button"
                  (click)="startEdit()"
                  class="shrink-0 text-[11px] font-semibold text-[#2b5278] hover:text-[#181b22] underline underline-offset-2 cursor-pointer"
                >
                  Editar
                </button>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="space-y-3 text-sm leading-relaxed text-[#262b36]">
        @for (paragraph of profile().bio; track paragraph) {
          <p>{{ paragraph }}</p>
        }
      </div>

      <div class="grid gap-4 sm:grid-cols-2 border-t border-[#d4cfc3] pt-4 text-sm">
        <div>
          <p class="text-xs font-semibold text-[#5a6273]">Disponibilidad</p>
          <p class="mt-1 font-medium text-[#181b22]">
            {{ profile().availability }}
          </p>
        </div>
        <div>
          <p class="text-xs font-semibold text-[#5a6273]">Idiomas</p>
          <p class="mt-1 font-medium text-[#181b22]">
            {{ profile().languages.join(' · ') }}
          </p>
        </div>
      </div>

      <div class="flex justify-end">
        <button
          type="button"
          (click)="openContact.emit()"
          class="border-2 border-[#181b22] bg-[#e6a822] hover:bg-[#f0b93e] px-4 py-2 text-xs font-semibold text-[#111318] habbo-btn-shadow transition-colors cursor-pointer"
        >
          Ir a Contacto
        </button>
      </div>
    </div>
  `,
})
export class AboutPanelComponent {
  readonly profile = input.required<PortfolioProfile>();
  readonly mottoChanged = output<string>();
  readonly openContact = output<void>();

  readonly avatarUrl = AVATAR_SPRITE_URL;
  readonly editingMotto = signal(false);
  mottoDraft = '';

  startEdit(): void {
    this.mottoDraft = this.profile().motto;
    this.editingMotto.set(true);
  }

  saveMotto(): void {
    const cleaned = this.mottoDraft.trim();
    if (cleaned) this.mottoChanged.emit(cleaned);
    this.editingMotto.set(false);
  }
}
