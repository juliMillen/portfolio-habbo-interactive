import { Component, input, output } from '@angular/core';
import { WallDecorItem } from '../../models/portfolio.models';

@Component({
  selector: 'app-wall-art',
  standalone: true,
  template: `
    <button
      type="button"
      [disabled]="disabled()"
      (click)="onClick($event)"
      (mouseenter)="onHoverStart()"
      (mouseleave)="unhovered.emit(item())"
      (focus)="onHoverStart()"
      (blur)="unhovered.emit(item())"
      [attr.aria-label]="item().objectName + ': ' + item().label"
      [style.left.%]="item().leftPct"
      [style.top.%]="item().topPct"
      [style.width.%]="item().widthPct"
      [style.height.%]="item().heightPct"
      [style.transform]="
        item().wall === 'left'
          ? 'skewY(-26.565deg)'
          : 'skewY(26.565deg)'
      "
      class="group absolute z-[120] cursor-pointer disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a822]"
    >
      <!-- Sombra proyectada sobre la pared azul -->
      <div
        aria-hidden="true"
        class="absolute inset-0 translate-x-[2px] translate-y-[2px] bg-black/35 pointer-events-none"
      ></div>

      <!-- Marco pixel art -->
      <div
        [class]="
          highlighted() && !disabled()
            ? 'relative h-full w-full border-[3px] border-[#e6a822] bg-[#2a2320] p-[4%] shadow-[0_0_0_2px_rgba(0,0,0,0.65)] transition-transform duration-150 group-hover:scale-[1.03]'
            : 'relative h-full w-full border-[3px] border-[#111318] bg-[#4a3525] p-[4%] shadow-[inset_0_0_0_2px_#7a593d] transition-transform duration-150 group-hover:scale-[1.03]'
        "
      >
        @switch (item().artKind) {
          @case ('sunset-code') {
            <svg viewBox="0 0 32 24" class="h-full w-full pixel-art block" aria-hidden="true">
              <!-- Cielo retro degradado en bandas pixel -->
              <rect x="0" y="0" width="32" height="6" fill="#2d3b66" />
              <rect x="0" y="6" width="32" height="5" fill="#4f6fa3" />
              <rect x="0" y="11" width="32" height="4" fill="#d97b54" />
              <rect x="0" y="15" width="32" height="3" fill="#f0b65e" />
              <!-- Sol -->
              <rect x="12" y="10" width="8" height="6" fill="#ffe28a" />
              <!-- Skyline de edificios -->
              <rect x="2" y="13" width="5" height="11" fill="#182238" />
              <rect x="8" y="10" width="4" height="14" fill="#1e2a45" />
              <rect x="13" y="15" width="5" height="9" fill="#151d30" />
              <rect x="19" y="8" width="6" height="16" fill="#182238" />
              <rect x="26" y="12" width="5" height="12" fill="#202c47" />
              <!-- Ventanas cálidas -->
              <rect x="9" y="12" width="1" height="1" fill="#ffd166" />
              <rect x="10" y="15" width="1" height="1" fill="#ffd166" />
              <rect x="21" y="10" width="1" height="1" fill="#ffd166" />
              <rect x="23" y="12" width="1" height="1" fill="#ffd166" />
              <rect x="21" y="14" width="1" height="1" fill="#ffd166" />
              <rect x="3" y="16" width="1" height="1" fill="#7be0d3" />
            </svg>
          }
          @case ('space-invader') {
            <svg viewBox="0 0 24 28" class="h-full w-full pixel-art block" aria-hidden="true">
              <rect x="0" y="0" width="24" height="28" fill="#1c2738" />
              <!-- Estrellas pixel -->
              <rect x="3" y="3" width="1" height="1" fill="#62c4b0" />
              <rect x="19" y="5" width="1" height="1" fill="#ffd166" />
              <rect x="6" y="23" width="1" height="1" fill="#e6a822" />
              <rect x="18" y="21" width="1" height="1" fill="#7bc4e8" />
              <!-- Invader clásico -->
              <path
                fill="#f4f1ea"
                d="M7 7h2v2H7zM15 7h2v2h-2zM9 9h6v2H9zM5 11h14v2H5zM3 13h4v2H3zM9 13h6v2H9zM17 13h4v2h-4zM3 15h18v2H3zM5 17h2v2H5zM17 17h2v2h-2zM7 19h2v2H7zM15 19h2v2h-2z"
              />
              <!-- Ojos cyan -->
              <rect x="8" y="12" width="2" height="2" fill="#1c2738" />
              <rect x="14" y="12" width="2" height="2" fill="#1c2738" />
            </svg>
          }
          @default {
            <svg viewBox="0 0 20 22" class="h-full w-full pixel-art block" aria-hidden="true">
              <!-- Disquete retro dorado de certificación -->
              <rect x="0" y="0" width="20" height="22" fill="#e6a822" />
              <rect x="4" y="1" width="12" height="6" fill="#d9e2ec" stroke="#181b22" stroke-width="1" />
              <rect x="11" y="2" width="3" height="4" fill="#2c3e50" />
              <rect x="3" y="11" width="14" height="9" fill="#f7f4ed" stroke="#181b22" stroke-width="1" />
              <rect x="5" y="14" width="10" height="1.5" fill="#4a6b8a" />
              <rect x="5" y="17" width="7" height="1.5" fill="#9c5a18" />
            </svg>
          }
        }
      </div>

      @if (showLabel() && !disabled()) {
        <span
          aria-hidden="true"
          [style.backgroundColor]="item().accentColor"
          [style.transform]="
            item().wall === 'left'
              ? 'translate(-50%, 0) skewY(26.565deg)'
              : 'translate(-50%, 0) skewY(-26.565deg)'
          "
          class="absolute -top-4 left-1/2 border border-[#111318] px-1.5 py-0.5 font-pixel text-[10px] leading-none font-bold text-[#111318] whitespace-nowrap shadow-[1px_1px_0_rgba(0,0,0,0.8)]"
        >
          {{ item().objectName }}
          @if (visited()) {
            <span> ✓</span>
          }
        </span>
      }
    </button>
  `,
})
export class WallArtComponent {
  readonly item = input.required<WallDecorItem>();
  readonly highlighted = input<boolean>(false);
  readonly showLabel = input<boolean>(false);
  readonly visited = input<boolean>(false);
  readonly disabled = input<boolean>(false);

  readonly clicked = output<WallDecorItem>();
  readonly hovered = output<WallDecorItem>();
  readonly unhovered = output<WallDecorItem>();

  onHoverStart(): void {
    if (this.disabled()) return;
    this.hovered.emit(this.item());
  }

  onClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled()) return;
    this.clicked.emit(this.item());
  }
}
