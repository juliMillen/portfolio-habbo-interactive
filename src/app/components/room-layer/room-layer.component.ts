import { Component, computed, inject, input, output } from '@angular/core';
import { FurnitureLayerItem } from '../../models/portfolio.models';
import { IsoGridService } from '../../services/iso-grid.service';

@Component({
  selector: 'app-room-layer',
  standalone: true,
  template: `
    <div
      [style.left.%]="anchor().anchorXPct"
      [style.top.%]="anchor().anchorYPct"
      [style.height.%]="item().heightPct"
      [style.zIndex]="zIndex()"
      class="absolute -translate-x-1/2 -translate-y-full pointer-events-none select-none"
    >
      <!-- Sombra de contacto actual (se reemplazará por rombo isométrico en el punto 4) -->
      <div
        aria-hidden="true"
        [style.width.%]="item().shadowWidthPct"
        [style.height.%]="item().shadowHeightPct"
        [style.transform]="
          'translate(calc(-50% + 4%), ' + (item().shadowOffsetYPct ?? 2) + '%)'
        "
        class="absolute bottom-0 left-1/2 rounded-full bg-black/38 blur-[1.5px] pointer-events-none"
      ></div>

      <!-- Sprite PNG transparente independiente -->
      <img
        [src]="item().spriteUrl"
        [alt]="item().objectName"
        draggable="false"
        referrerpolicy="no-referrer"
        [style.transform]="item().flipX ? 'scaleX(-1)' : 'none'"
        [class]="
          highlighted() && !disabled()
            ? 'h-full w-auto max-w-none block pixel-art drop-shadow-[0_0_6px_rgba(230,168,34,0.85)] transition-[filter] duration-150'
            : 'h-full w-auto max-w-none block pixel-art transition-[filter] duration-150'
        "
      />

      <!-- Capa interactiva transparente alineada estrictamente sobre el mueble -->
      <button
        type="button"
        [disabled]="disabled()"
        (click)="onClick($event)"
        (mouseenter)="onHoverStart()"
        (mouseleave)="unhovered.emit(item())"
        (focus)="onHoverStart()"
        (blur)="unhovered.emit(item())"
        [attr.aria-label]="item().objectName + ': ' + item().label"
        class="absolute inset-[8%] pointer-events-auto cursor-pointer bg-transparent disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a822]"
      >
        @if (showLabel() && !disabled()) {
          <span
            aria-hidden="true"
            [style.backgroundColor]="item().accentColor"
            class="absolute -top-3 left-1/2 -translate-x-1/2 border border-[#111318] px-1.5 py-0.5 font-pixel text-[10px] leading-none font-bold text-[#111318] whitespace-nowrap shadow-[1px_1px_0_rgba(0,0,0,0.8)]"
          >
            {{ item().objectName }}
            @if (visited()) {
              <span> ✓</span>
            }
          </span>
        }
      </button>
    </div>
  `,
})
export class RoomLayerComponent {
  private readonly grid = inject(IsoGridService);

  readonly item = input.required<FurnitureLayerItem>();
  readonly highlighted = input<boolean>(false);
  readonly showLabel = input<boolean>(false);
  readonly visited = input<boolean>(false);
  readonly disabled = input<boolean>(false);

  readonly clicked = output<FurnitureLayerItem>();
  readonly hovered = output<FurnitureLayerItem>();
  readonly unhovered = output<FurnitureLayerItem>();

  /** Punto de anclaje calculado matemáticamente desde (col, row, sizeCol, sizeRow) */
  readonly anchor = computed(() => {
    const it = this.item();
    return this.grid.getFootprintAnchor(it.col, it.row, it.sizeCol, it.sizeRow);
  });

  readonly zIndex = computed(() => {
    const it = this.item();
    // Ordenamiento base por profundidad de la esquina frontal en la grilla (se refinará en el punto 3)
    return Math.round((it.col + it.sizeCol + it.row + it.sizeRow) * 10);
  });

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
