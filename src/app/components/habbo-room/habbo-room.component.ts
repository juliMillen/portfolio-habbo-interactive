import {
  Component,
  ElementRef,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  AVATAR_SPRITE_URL,
  AVATAR_TILE_SIZE,
  CHARACTER_ITEM,
  FURNITURE_LAYERS,
  ROOM_ASPECT_RATIO,
  STAGE_ROOM_URL,
  WALL_DECOR_LAYERS,
} from '../../data/portfolio.data';
import {
  AvatarAnimState,
  FurnitureLayerItem,
  GridCoord,
  Point,
  PortfolioProfile,
  RoomSectionId,
  WallDecorItem,
} from '../../models/portfolio.models';
import { IsoGridService } from '../../services/iso-grid.service';
import { PathfindingService } from '../../services/pathfinding.service';
import { RoomLayerComponent } from '../room-layer/room-layer.component';
import { WallArtComponent } from '../wall-art/wall-art.component';

interface TooltipData {
  id: string;
  label: string;
  objectName: string;
  accentColor: string;
  x: number;
  y: number;
}

interface DebugGridLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface DebugTileLabel {
  text: string;
  x: number;
  y: number;
}

interface DebugFootprint {
  id: string;
  points: string;
  anchorX: number;
  anchorY: number;
  labelX: number;
  labelY: number;
  label: string;
  color: string;
}

@Component({
  selector: 'app-habbo-room',
  standalone: true,
  imports: [RoomLayerComponent, WallArtComponent],
  template: `
    <div class="relative w-full max-w-[1000px] mx-auto select-none">
      <!-- isolate z-0 encierra todos los z-index internos de la escena para que el modal quede siempre encima -->
      <div
        #roomContainer
        (click)="onRoomClick($event)"
        [style.aspectRatio]="aspectRatio"
        class="relative isolate z-0 w-full overflow-hidden bg-black border-2 border-[#232b3b] shadow-[0_18px_50px_rgba(0,0,0,0.68)] cursor-crosshair"
        role="application"
        aria-label="Sala de programador isométrica estilo Habbo Hotel armada por capas independientes."
      >
        <!-- ===============================================================
             CAPA 0: ESCENARIO VACÍO (paredes azules, suelo y alfombra)
             =============================================================== -->
        <img
          [src]="stageRoomUrl"
          alt="Escenario isométrico vacío estilo Habbo Hotel con paredes azules y alfombra"
          draggable="false"
          referrerpolicy="no-referrer"
          class="absolute inset-0 h-full w-full object-fill pixel-art pointer-events-none z-0"
        />

        <!-- Marcador romboidal en el suelo al hacer clic -->
        @if (clickMarkerPct(); as marker) {
          <div
            [attr.data-marker-id]="marker.id"
            aria-hidden="true"
            class="absolute pointer-events-none z-10 animate-habbo-tile-ping"
            [style.left.%]="marker.x"
            [style.top.%]="marker.y"
          >
            <div
              class="h-4 w-8 border-2 border-white bg-white/30"
              style="clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);"
            ></div>
          </div>
        }

        <!-- ===============================================================
             CAPA 1: CUADROS Y DECORACIÓN EN PAREDES (proyección isométrica)
             =============================================================== -->
        @for (art of wallDecor; track art.id) {
          <app-wall-art
            [item]="art"
            [highlighted]="isHighlighted(art.id, art.sectionId)"
            [showLabel]="showHotspots() && !modalOpen() && hoveredTip()?.id !== art.id"
            [visited]="visitedSections().has(art.sectionId)"
            [disabled]="modalOpen()"
            (clicked)="wallDecorClick.emit($event)"
            (hovered)="onWallHover($event)"
            (unhovered)="clearTip($event.id)"
          ></app-wall-art>
        }

        <!-- ===============================================================
             CAPA 2: MOBILIARIO INDEPENDIENTE (anclado desde la grilla 2:1)
             =============================================================== -->
        @for (furni of furniture; track furni.id) {
          <app-room-layer
            [item]="furni"
            [highlighted]="isHighlighted(furni.id, furni.sectionId)"
            [showLabel]="showHotspots() && !modalOpen() && hoveredTip()?.id !== furni.id"
            [visited]="!!furni.sectionId && visitedSections().has(furni.sectionId)"
            [disabled]="modalOpen()"
            (clicked)="furnitureClick.emit($event)"
            (hovered)="onFurnitureHover($event)"
            (unhovered)="clearTip($event.id)"
          ></app-room-layer>
        }

        <!-- ===============================================================
             CAPA 2B: PERSONAJE (anclado desde su baldosa en la grilla 2:1)
             =============================================================== -->
        <div
          (click)="onAvatarClick($event)"
          (mouseenter)="onAvatarHoverStart()"
          (mouseleave)="avatarHovered.set(false)"
          (focus)="onAvatarHoverStart()"
          (blur)="avatarHovered.set(false)"
          (keydown.enter)="onAvatarClick($event)"
          (keydown.space)="onAvatarKeySpace($event)"
          [style.left.%]="avatarAnchor().anchorXPct"
          [style.top.%]="avatarAnchor().anchorYPct"
          [style.height.%]="21.0"
          [style.zIndex]="getAvatarZIndex()"
          class="absolute -translate-x-1/2 -translate-y-full pointer-events-auto cursor-pointer flex items-end justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9f8fe6]"
          role="button"
          tabindex="0"
          [attr.aria-label]="'Personaje de ' + profile().name + ': Sobre mí'"
        >
          <!-- Globo de texto flotante -->
          @if (speechText() && !modalOpen(); as text) {
            <div
              class="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 z-[1500] pointer-events-none animate-habbo-pop-in"
            >
              <div class="relative w-max max-w-[230px] border-2 border-[#161922] bg-white px-2.5 py-1.5 text-center text-[11px] sm:text-xs font-medium leading-snug text-[#161922] habbo-bubble-shadow">
                <span class="font-bold text-[#2b5278]">
                  {{ firstName() }}:
                </span>
                <span>{{ text }}</span>
                <span
                  aria-hidden="true"
                  class="absolute -bottom-[7px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#161922] bg-white"
                ></span>
              </div>
            </div>
          }

          <!-- Etiqueta "Sobre mí" sobre el avatar -->
          @if ((avatarHovered() || showHotspots()) && !speechText() && !modalOpen()) {
            <div
              aria-hidden="true"
              class="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-[1400] pointer-events-none whitespace-nowrap"
            >
              <div class="border-2 border-[#111318] bg-[#f7f4ed] px-2 py-1 text-[#14171f] shadow-[2px_2px_0_rgba(0,0,0,0.65)]">
                <div class="flex items-center gap-1.5">
                  <span
                    class="inline-block h-2 w-2 border border-[#111318]"
                    [style.backgroundColor]="characterAccent"
                  ></span>
                  <span class="font-pixel text-[11px] font-bold leading-none">
                    Sobre mí
                  </span>
                </div>
                @if (avatarHovered()) {
                  <p class="mt-0.5 text-[10px] leading-none text-[#475063]">
                    Personaje · Clic para abrir
                  </p>
                }
              </div>
            </div>
          }

          <!-- Sombra de contacto actual (se reemplazará por rombo isométrico en el punto 4) -->
          <div
            aria-hidden="true"
            [style.transform]="'translate(-50%, 34%) scale(' + getScale() + ')'"
            class="absolute bottom-0 left-1/2 h-3.5 w-11 rounded-full bg-black/42 blur-[1.2px] pointer-events-none"
          ></div>

          <!-- Sprite limpio del usuario -->
          <div
            [style.height]="'100%'"
            [style.transform]="
              'scale(' + (facingLeft() ? -getScale() : getScale()) + ', ' + getScale() + ')'
            "
            style="transform-origin: bottom center;"
            class="relative flex items-end justify-center"
          >
            <div [class]="'h-full flex items-end ' + getSpriteAnimClass()">
              @if (!avatarFailed()) {
                <img
                  [src]="animState() !== 'sit' ? avatarSpriteUrl : avatarTile().col > 2 ? '/assets/avatar-sit-back.png' : '/assets/avatar-sit.png'"
                  [alt]="profile().name"
                  draggable="false"
                  referrerpolicy="no-referrer"
                  (error)="avatarFailed.set(true)"
                  class="h-full w-auto max-w-none pixel-art drop-shadow-[0_1px_0_rgba(0,0,0,0.45)]"
                />
              } @else {
                <div class="h-full w-[32px] border-2 border-black bg-[#4a6b8a] flex items-center justify-center font-pixel text-xs text-white">
                  H
                </div>
              }
            </div>
          </div>
        </div>

        @if(animState() === 'sit' && avatarTile().col > 2){
          <img
          src= "/assets/layers/furni-chair-front.png"
          alt=""
          [style.left.%]="deskAnchor.anchorXPct"
          [style.top.%]="deskAnchor.anchorYPct"
          [style.height.%]="29.5"
          class="absolute -translate-x-1/2 -translate-y-full w-auto max-w-none pixel-art pointer-events-none z[152]"
          />
        }

        <!-- ===============================================================
             CAPA DEBUG: GRILLA ISOMÉTRICA 2:1 (64×32 px) Y BASES DE OBJETOS
             =============================================================== -->
        @if (showDebug()) {
          <svg
            [attr.viewBox]="'0 0 ' + grid.stageWidth + ' ' + grid.stageHeight"
            class="absolute inset-0 h-full w-full pointer-events-none z-[1300]"
            aria-hidden="true"
          >
            <!-- Líneas de la grilla 16×16 -->
            @for (line of debugGridLines; track $index) {
              <line
                [attr.x1]="line.x1"
                [attr.y1]="line.y1"
                [attr.x2]="line.x2"
                [attr.y2]="line.y2"
                stroke="#00e5ff"
                stroke-opacity="0.45"
                stroke-width="1"
              />
            }

            <!-- Etiquetas de coordenadas de referencia -->
            @for (lbl of debugTileLabels; track lbl.text) {
              <text
                [attr.x]="lbl.x"
                [attr.y]="lbl.y"
                fill="#7cf4ff"
                font-size="11"
                font-family="monospace"
                text-anchor="middle"
                dominant-baseline="middle"
              >
                {{ lbl.text }}
              </text>
            }

            <!-- Huella en baldosas y punto de anclaje base de cada mueble -->
            @for (fp of debugFurnitureFootprints; track fp.id) {
              <polygon
                [attr.points]="fp.points"
                [attr.fill]="fp.color + '40'"
                [attr.stroke]="fp.color"
                stroke-width="2"
              />
              <circle
                [attr.cx]="fp.anchorX"
                [attr.cy]="fp.anchorY"
                r="5"
                fill="#ff2d55"
                stroke="#ffffff"
                stroke-width="1.5"
              />
              <text
                [attr.x]="fp.labelX"
                [attr.y]="fp.labelY"
                fill="#ffffff"
                stroke="#0b0e14"
                stroke-width="3"
                paint-order="stroke"
                font-size="11"
                font-family="monospace"
                font-weight="bold"
                text-anchor="middle"
              >
                {{ fp.label }}
              </text>
            }

            <!-- Huella 1×1 y anclaje en tiempo real del avatar -->
            <polygon
              [attr.points]="debugAvatarFootprint().points"
              fill="#9f8fe666"
              stroke="#ffffff"
              stroke-width="2"
            />
            <circle
              [attr.cx]="debugAvatarFootprint().anchorX"
              [attr.cy]="debugAvatarFootprint().anchorY"
              r="5"
              fill="#ff2d55"
              stroke="#ffffff"
              stroke-width="1.5"
            />
            <text
              [attr.x]="debugAvatarFootprint().labelX"
              [attr.y]="debugAvatarFootprint().labelY"
              fill="#fff3b0"
              stroke="#0b0e14"
              stroke-width="3"
              paint-order="stroke"
              font-size="11"
              font-family="monospace"
              font-weight="bold"
              text-anchor="middle"
            >
              {{ debugAvatarFootprint().label }}
            </text>
          </svg>

          <!-- Leyenda compacta del modo debug -->
          <div
            (click)="$event.stopPropagation()"
            class="absolute top-2.5 left-2.5 z-[1350] border-2 border-[#00c4d4] bg-[#0b0e14]/92 px-2.5 py-1.5 font-mono text-[10px] leading-tight text-[#d4faff] pointer-events-none"
          >
            <div>Grilla 2:1 · {{ grid.tileWidth }}×{{ grid.tileHeight }} px · {{ grid.cols }}×{{ grid.rows }}</div>
            <div class="text-[#ff94a8]">● Anclaje base (col, fila)</div>
          </div>
        }

        <!-- ===============================================================
             CAPA 3: TOOLTIPS, CARTEL DE SALA Y PROGRESO
             =============================================================== -->
        @if (!modalOpen()) {
          @if (hoveredTip(); as tip) {
            <div
              aria-hidden="true"
              [style.left.%]="clampTooltipX(tip.x)"
              [style.top.%]="clampTooltipY(tip.y)"
              class="absolute z-[1600] -translate-x-1/2 -translate-y-full pointer-events-none animate-habbo-pop-in"
            >
              <div class="border-2 border-[#111318] bg-[#f7f4ed] px-2.5 py-1.5 text-[#14171f] shadow-[3px_3px_0_rgba(0,0,0,0.65)] whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <span
                    class="inline-block h-2.5 w-2.5 border border-[#111318]"
                    [style.backgroundColor]="tip.accentColor"
                  ></span>
                  <span class="font-pixel text-xs font-bold leading-none">
                    {{ tip.label }}
                  </span>
                </div>
                <p class="mt-1 text-[11px] leading-none text-[#475063]">
                  {{ tip.objectName }} · Clic para abrir
                </p>
              </div>
            </div>
          }
        }

        <!-- Cartel de sala abajo a la izquierda -->
        <div
          (click)="$event.stopPropagation()"
          class="absolute bottom-2.5 left-2.5 z-[1200] min-w-[152px] border-2 border-[#14171f] bg-[#161c28]/95 px-2.5 py-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.7)]"
        >
          <p class="font-pixel text-xs sm:text-sm font-bold leading-tight text-[#f7f4ed] whitespace-nowrap">
            {{ profile().roomName }}
          </p>
          <p class="text-[10px] sm:text-[11px] leading-tight text-[#b9c4d6] whitespace-nowrap">
            Dueño: {{ profile().name }}
          </p>
        </div>

        <!-- Progreso de secciones visitadas -->
        <div
          (click)="$event.stopPropagation()"
          class="hidden sm:block absolute bottom-2.5 right-2.5 z-[1200] border-2 border-[#14171f] bg-[#161c28]/90 px-2.5 py-1.5 text-[11px] text-[#c8d0de] tabular-nums shadow-[2px_2px_0_rgba(0,0,0,0.7)]"
        >
          <span>Secciones visitadas: </span>
          <span class="font-mono font-semibold text-[#e6a822]">
            {{ visitedSections().size }}/6
          </span>
        </div>
      </div>
    </div>
  `,
})
export class HabboRoomComponent {
  readonly grid = inject(IsoGridService);
  private readonly pathfinding = inject(PathfindingService);

  @ViewChild('roomContainer', { static: true })
  private roomContainer!: ElementRef<HTMLDivElement>;

  readonly profile = input.required<PortfolioProfile>();
  readonly avatarTile = input.required<GridCoord>();
  readonly facingLeft = input<boolean>(false);
  readonly animState = input<AvatarAnimState>('idle');
  readonly speechText = input<string | null>(null);
  readonly clickMarker = input<{ col: number; row: number; id: number } | null>(null);
  readonly showHotspots = input<boolean>(false);
  readonly showDebug = input<boolean>(false);
  readonly modalOpen = input<boolean>(false);
  readonly visitedSections = input.required<Set<RoomSectionId>>();
  readonly activeSection = input<RoomSectionId | null>(null);

  readonly floorClick = output<Point>();
  readonly furnitureClick = output<FurnitureLayerItem>();
  readonly wallDecorClick = output<WallDecorItem>();
  readonly avatarClick = output<void>();

  readonly stageRoomUrl = STAGE_ROOM_URL;
  readonly avatarSpriteUrl = AVATAR_SPRITE_URL;
  readonly aspectRatio = `${ROOM_ASPECT_RATIO}`;
  readonly furniture = FURNITURE_LAYERS;
  readonly wallDecor = WALL_DECOR_LAYERS;
  readonly characterAccent = CHARACTER_ITEM.accentColor;
  readonly deskAnchor = this.grid.getFootprintAnchor(0,4,4,4);

  readonly hoveredTip = signal<TooltipData | null>(null);
  readonly avatarHovered = signal(false);
  readonly avatarFailed = signal(false);

  readonly avatarAnchor = computed(() => {
    const t = this.avatarTile();
    // Ancla base del avatar en el centro de su baldosa 1×1
    return this.grid.getFootprintAnchor(
      t.col - AVATAR_TILE_SIZE.sizeCol / 2,
      t.row - AVATAR_TILE_SIZE.sizeRow / 2,
      AVATAR_TILE_SIZE.sizeCol,
      AVATAR_TILE_SIZE.sizeRow
    );
  });

  readonly clickMarkerPct = computed(() => {
    const marker = this.clickMarker();
    if (!marker) return null;
    const pt = this.grid.gridToPct(marker.col, marker.row);
    return { x: pt.x, y: pt.y, id: marker.id };
  });

  readonly debugGridLines: DebugGridLine[] = this.buildDebugGridLines();
  readonly debugTileLabels: DebugTileLabel[] = this.buildDebugTileLabels();
  readonly debugFurnitureFootprints: DebugFootprint[] =
    this.buildDebugFurnitureFootprints();

  readonly debugAvatarFootprint = computed<DebugFootprint>(() => {
    const t = this.avatarTile();
    const col0 = t.col - AVATAR_TILE_SIZE.sizeCol / 2;
    const row0 = t.row - AVATAR_TILE_SIZE.sizeRow / 2;
    const poly = this.grid.getFootprintPolygon(
      col0,
      row0,
      AVATAR_TILE_SIZE.sizeCol,
      AVATAR_TILE_SIZE.sizeRow
    );
    const anchor = this.grid.getFootprintAnchor(
      col0,
      row0,
      AVATAR_TILE_SIZE.sizeCol,
      AVATAR_TILE_SIZE.sizeRow
    );
    return {
      id: 'avatar',
      points: this.grid.toSvgPoints(poly),
      anchorX: anchor.anchorX,
      anchorY: anchor.anchorY,
      labelX: anchor.anchorX,
      labelY: anchor.anchorY + 18,
      label: `avatar (${t.col.toFixed(1)}, ${t.row.toFixed(1)})`,
      color: '#9f8fe6',
    };
  });

  constructor() {
    // Limpia cualquier tooltip activo ni bien se abre el modal
    effect(() => {
      if (this.modalOpen()) {
        this.hoveredTip.set(null);
        this.avatarHovered.set(false);
      }
    });
  }

  firstName(): string {
    return this.profile().name.split(' ')[0] || this.profile().name;
  }

  getScale(): number {
    return this.pathfinding.getAvatarScaleForTile(this.avatarTile());
  }

  getAvatarZIndex(): number {
    if(this.animState() === 'sit') return 151;
    const t = this.avatarTile();
    const u = t.col - t.row;
    let above = 20; // debe quedar por encima de estos muebles
    let below = Infinity; // y por debajo de estos
    for (const f of this.furniture) {
      // Solo importan los muebles que pueden cruzarse con el avatar en pantalla
      if (u + 1 <= f.col - f.row - f.sizeRow || u - 1 >= f.col + f.sizeCol - f.row) continue;
      const z = Math.round((f.col + f.sizeCol + f.row + f.sizeRow) * 10);
      const inFront = t.col >= f.col + f.sizeCol || t.row >= f.row + f.sizeRow;
      if (inFront) above = Math.max(above, z);
      else below = Math.min(below, z);
    }
    return Math.min(above + 1, below - 1);
  }

  getSpriteAnimClass(): string {
    const state = this.animState();
    if (state === 'walk') return 'animate-habbo-hop';
    if (state === 'jump') return 'animate-habbo-jump';
    if (state === 'wave') return 'animate-habbo-wave';
    return 'animate-habbo-idle';
  }

  isHighlighted(id: string, sectionId?: RoomSectionId): boolean {
    if (this.modalOpen()) return false;
    if (this.hoveredTip()?.id === id) return true;
    if (sectionId && this.activeSection() === sectionId) return true;
    return this.showHotspots();
  }

  onFurnitureHover(item: FurnitureLayerItem): void {
    if (this.modalOpen()) return;
    const anchor = this.grid.getFootprintAnchor(
      item.col,
      item.row,
      item.sizeCol,
      item.sizeRow
    );
    this.hoveredTip.set({
      id: item.id,
      label: item.label,
      objectName: item.objectName,
      accentColor: item.accentColor,
      x: anchor.anchorXPct,
      y: anchor.anchorYPct - item.heightPct - 1.5,
    });
  }

  onWallHover(item: WallDecorItem): void {
    if (this.modalOpen()) return;
    this.hoveredTip.set({
      id: item.id,
      label: item.label,
      objectName: item.objectName,
      accentColor: item.accentColor,
      x: item.leftPct + item.widthPct / 2,
      y: item.topPct - 1.5,
    });
  }

  onAvatarHoverStart(): void {
    if (this.modalOpen()) return;
    this.avatarHovered.set(true);
  }

  clearTip(id: string): void {
    if (this.hoveredTip()?.id === id) {
      this.hoveredTip.set(null);
    }
  }

  clampTooltipX(value: number): number {
    return Math.min(82, Math.max(18, value));
  }

  clampTooltipY(value: number): number {
    return Math.max(9, value);
  }

  onRoomClick(event: MouseEvent): void {
    if (this.modalOpen()) return;
    const rect = this.roomContainer.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    if (x < 0 || x > 100 || y < 0 || y > 100) return;
    this.floorClick.emit({ x, y });
  }

  onAvatarClick(event: Event): void {
    event.stopPropagation();
    if (this.modalOpen()) return;
    this.avatarClick.emit();
  }

  onAvatarKeySpace(event: Event): void {
    event.preventDefault();
    this.onAvatarClick(event);
  }

  private buildDebugGridLines(): DebugGridLine[] {
    const lines: DebugGridLine[] = [];
    for (let c = 0; c <= this.grid.cols; c++) {
      const a = this.grid.gridToStage(c, 0);
      const b = this.grid.gridToStage(c, this.grid.rows);
      lines.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    }
    for (let r = 0; r <= this.grid.rows; r++) {
      const a = this.grid.gridToStage(0, r);
      const b = this.grid.gridToStage(this.grid.cols, r);
      lines.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    }
    return lines;
  }

  private buildDebugTileLabels(): DebugTileLabel[] {
    const labels: DebugTileLabel[] = [];
    const points: Array<[number, number]> = [
      [0, 0],
      [4, 0],
      [8, 0],
      [12, 0],
      [15, 0],
      [0, 4],
      [0, 8],
      [0, 12],
      [0, 15],
      [8, 8],
      [15, 15],
      [8, 15],
      [15, 8],
    ];
    for (const [c, r] of points) {
      const pt = this.grid.gridToStage(c + 0.5, r + 0.5);
      labels.push({ text: `${c},${r}`, x: pt.x, y: pt.y });
    }
    return labels;
  }

  private buildDebugFurnitureFootprints(): DebugFootprint[] {
    return this.furniture.map((f) => {
      const poly = this.grid.getFootprintPolygon(
        f.col,
        f.row,
        f.sizeCol,
        f.sizeRow
      );
      const anchor = this.grid.getFootprintAnchor(
        f.col,
        f.row,
        f.sizeCol,
        f.sizeRow
      );
      return {
        id: f.id,
        points: this.grid.toSvgPoints(poly),
        anchorX: anchor.anchorX,
        anchorY: anchor.anchorY,
        labelX: anchor.anchorX,
        labelY: anchor.anchorY + 16,
        label: `${f.id} (${f.col},${f.row}) ${f.sizeCol}×${f.sizeRow}`,
        color: f.accentColor,
      };
    });
  }
}

