import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-habbo-modal',
  standalone: true,
  template: `
    <div
      class="fixed inset-0 z-[100] isolate flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      (click)="closed.emit()"
      role="dialog"
      aria-modal="true"
      [attr.aria-label]="title()"
    >
      <div
        class="relative w-full max-h-[86vh] flex flex-col border-[3px] border-[#111318] bg-[#f4f1ea] text-[#181b22] habbo-window-shadow animate-habbo-pop-in"
        [class]="maxWidthClass()"
        (click)="$event.stopPropagation()"
      >
        <!-- Barra de título estilo Habbo -->
        <div
          [style.backgroundColor]="accentColor()"
          class="flex items-center justify-between gap-4 border-b-[3px] border-[#111318] px-4 py-2.5 text-[#f7f4ed] select-none shrink-0"
        >
          <div class="min-w-0">
            <h2 class="font-pixel text-lg font-bold leading-tight tracking-tight truncate drop-shadow-[1px_1px_0_rgba(0,0,0,0.45)]">
              {{ title() }}
            </h2>
            @if (subtitle()) {
              <p class="text-[11px] leading-tight text-white/85 truncate mt-0.5">
                {{ subtitle() }}
              </p>
            }
          </div>
          <button
            type="button"
            (click)="closed.emit()"
            aria-label="Cerrar ventana"
            class="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111318] bg-[#d9534f] hover:bg-[#e36864] text-white shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_2px_0_rgba(0,0,0,0.35)] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <!-- Contenido desplazable -->
        <div class="overflow-y-auto p-5 sm:p-6 flex-1">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class HabboModalComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly accentColor = input<string>('#4a6b8a');
  readonly maxWidthClass = input<string>('max-w-[720px]');
  readonly closed = output<void>();

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }
}
