import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-room-dock',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="mx-auto mt-3 w-full max-w-[1000px] border-2 border-[#232b3b] bg-[#161b26] p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
      <div class="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
        <!-- Barra de chat para que hable el avatar -->
        <form (ngSubmit)="submitSpeech()" class="flex flex-1 items-center gap-2 min-w-0">
          <label for="habbo-say-input" class="sr-only">
            Escribe un mensaje para el avatar
          </label>
          <input
            id="habbo-say-input"
            name="speech"
            type="text"
            [(ngModel)]="draft"
            maxlength="90"
            placeholder="Escribe aquí para que hable el avatar..."
            class="flex-1 min-w-0 h-10 border-2 border-[#0d111a] bg-[#f4f1ea] px-3 text-sm text-[#14171f] placeholder:text-[#667085] focus:outline-none focus:border-[#e6a822]"
          />
          <button
            type="submit"
            [disabled]="!draft.trim()"
            class="h-10 shrink-0 whitespace-nowrap flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#4a6b8a] hover:bg-[#587fa3] disabled:opacity-45 disabled:cursor-not-allowed px-3.5 text-xs font-semibold text-[#f7f4ed] habbo-btn-shadow transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
            <span>Decir</span>
          </button>
        </form>

        <!-- Controles de sala -->
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            (click)="wave.emit()"
            class="h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] px-3 text-xs font-medium text-[#e8e5dc] habbo-btn-shadow transition-colors cursor-pointer"
          >
            <span>Saludar</span>
          </button>

          <button
            type="button"
            (click)="jump.emit()"
            class="h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] px-3 text-xs font-medium text-[#e8e5dc] habbo-btn-shadow transition-colors cursor-pointer"
          >
            <span>Saltar</span>
          </button>

          <button
            type="button"
            (click)="toggleHotspots.emit()"
            [attr.aria-pressed]="showHotspots()"
            [class]="
              showHotspots()
                ? 'h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#e6a822] text-[#111318] px-3 text-xs font-semibold habbo-btn-shadow transition-colors cursor-pointer'
                : 'h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] text-[#e8e5dc] px-3 text-xs font-medium habbo-btn-shadow transition-colors cursor-pointer'
            "
          >
            <span>{{ showHotspots() ? 'Ocultar guía' : 'Ver objetos' }}</span>
          </button>

          <button
            type="button"
            (click)="toggleDebug.emit()"
            [attr.aria-pressed]="showDebug()"
            [class]="
              showDebug()
                ? 'h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#00c4d4] text-[#0b0e14] px-3 text-xs font-semibold habbo-btn-shadow transition-colors cursor-pointer'
                : 'h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] text-[#e8e5dc] px-3 text-xs font-medium habbo-btn-shadow transition-colors cursor-pointer'
            "
          >
            <span>Debug grilla</span>
          </button>

          <button
            type="button"
            (click)="toggleSound.emit()"
            [attr.aria-label]="soundEnabled() ? 'Silenciar sonidos' : 'Activar sonidos'"
            [attr.aria-pressed]="soundEnabled()"
            class="h-10 w-10 shrink-0 flex items-center justify-center border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] text-[#e8e5dc] habbo-btn-shadow transition-colors cursor-pointer"
          >
            @if (soundEnabled()) {
              <svg viewBox="0 0 24 24" class="h-4 w-4 text-[#e6a822]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path stroke-linecap="round" d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" class="h-4 w-4 text-[#8c97aa]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path stroke-linecap="round" d="M23 9l-6 6M17 9l6 6" />
              </svg>
            }
          </button>

          <button
            type="button"
            (click)="openEditor.emit()"
            class="h-10 whitespace-nowrap shrink-0 flex items-center gap-1.5 border-2 border-[#0d111a] bg-[#222c3e] hover:bg-[#2c384f] px-3 text-xs font-medium text-[#e8e5dc] habbo-btn-shadow transition-colors cursor-pointer"
          >
            <span>Editar</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class RoomDockComponent {
  readonly showHotspots = input<boolean>(false);
  readonly showDebug = input<boolean>(false);
  readonly soundEnabled = input<boolean>(true);
  readonly toggleHotspots = output<void>();
  readonly toggleDebug = output<void>();
  readonly toggleSound = output<void>();
  readonly say = output<string>();
  readonly wave = output<void>();
  readonly jump = output<void>();
  readonly openEditor = output<void>();

  draft = '';

  submitSpeech(): void {
    const cleaned = this.draft.trim();
    if (!cleaned) return;
    this.say.emit(cleaned);
    this.draft = '';
  }
}
