import {
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  CHARACTER_ITEM,
  FURNITURE_LAYERS,
  INITIAL_AVATAR_TILE,
  SECTION_META,
  WALL_DECOR_LAYERS,
} from './data/portfolio.data';
import {
  AvatarAnimState,
  FurnitureLayerItem,
  GridCoord,
  GuestMessage,
  Point,
  PortfolioProfile,
  RoomSectionId,
  WallDecorItem,
} from './models/portfolio.models';
import { IsoGridService } from './services/iso-grid.service';
import { PathfindingService } from './services/pathfinding.service';
import { PortfolioStateService } from './services/portfolio-state.service';
import { SoundService } from './services/sound.service';
import { HabboModalComponent } from './components/habbo-modal/habbo-modal.component';
import { HabboRoomComponent } from './components/habbo-room/habbo-room.component';
import { RoomDockComponent } from './components/room-dock/room-dock.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { AboutPanelComponent } from './components/sections/about-panel.component';
import { BadgesPanelComponent } from './components/sections/badges-panel.component';
import { ContactPanelComponent } from './components/sections/contact-panel.component';
import { EditorPanelComponent } from './components/sections/editor-panel.component';
import { EducationPanelComponent } from './components/sections/education-panel.component';
import { ExperiencePanelComponent } from './components/sections/experience-panel.component';
import { ProjectsPanelComponent } from './components/sections/projects-panel.component';

interface PendingInteraction {
  sectionId?: RoomSectionId;
  speech: string;
  targetCol: number;
  targetRow: number;
  seat?: GridCoord;
  seatFacingLeft?: boolean;
}

interface DirectoryItem {
  id: string;
  sectionId: RoomSectionId;
  objectName: string;
  label: string;
  furni?: FurnitureLayerItem;
  wallArt?: WallDecorItem;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TopBarComponent,
    HabboRoomComponent,
    RoomDockComponent,
    HabboModalComponent,
    ProjectsPanelComponent,
    EducationPanelComponent,
    ExperiencePanelComponent,
    BadgesPanelComponent,
    ContactPanelComponent,
    AboutPanelComponent,
    EditorPanelComponent,
  ],
  template: `
    <div class="min-h-screen flex flex-col bg-[#0b0e14] text-[#f3efe6]">
      <app-top-bar
        [brandName]="state.profile().roomName"
        [activeSection]="activeSection()"
        (navigate)="navigateToSection($event)"
      ></app-top-bar>

      <main class="flex-1 px-3 py-5 sm:px-6 sm:py-7">
        <div class="mx-auto mb-3 flex w-full max-w-[1000px] flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h1 class="font-pixel text-2xl sm:text-3xl font-bold tracking-tight text-[#f7f4ed] [text-wrap:balance]">
            {{ state.profile().name }}
          </h1>
          <p class="text-xs sm:text-sm text-[#aeb6c7]">
            {{ state.profile().role }} · Haz clic en el suelo, usa flechas/WASD o toca un mueble
          </p>
        </div>

        <app-habbo-room
          [profile]="state.profile()"
          [avatarTile]="avatarTile()"
          [facingLeft]="facingLeft()"
          [animState]="animState()"
          [speechText]="speechText()"
          [clickMarker]="clickMarker()"
          [showHotspots]="showHotspots()"
          [showDebug]="showDebug()"
          [modalOpen]="modalOpen()"
          [visitedSections]="state.visitedSections()"
          [activeSection]="activeSection()"
          (floorClick)="onFloorClick($event)"
          (furnitureClick)="onFurnitureClick($event)"
          (wallDecorClick)="onWallDecorClick($event)"
          (avatarClick)="onAvatarClick()"
        ></app-habbo-room>

        <app-room-dock
          [showHotspots]="showHotspots()"
          [showDebug]="showDebug()"
          [soundEnabled]="soundEnabled()"
          (toggleHotspots)="showHotspots.set(!showHotspots())"
          (toggleDebug)="showDebug.set(!showDebug())"
          (toggleSound)="onToggleSound()"
          (say)="showSpeech($event, 4200)"
          (wave)="triggerWave()"
          (jump)="triggerJump()"
          (openEditor)="editorOpen.set(true)"
        ></app-room-dock>

        <!-- Índice de objetos y secciones de la sala -->
        <section
          aria-label="Objetos y secciones de la sala"
          class="mx-auto mt-4 w-full max-w-[1000px] border-t border-white/10 pt-3.5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <h2 class="text-xs font-semibold text-[#c9d1df]">
              Secciones de la sala
            </h2>
            <p class="text-[11px] text-[#8d97aa] tabular-nums">
              {{ state.visitedSections().size }} de {{ directoryItems.length }} visitadas
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            @for (item of directoryItems; track item.id) {
              <button
                type="button"
                (click)="onDirectoryClick(item)"
                class="group flex flex-col items-start border border-white/12 bg-[#141923] hover:bg-[#1c2332] hover:border-[#e6a822]/70 px-3 py-2.5 text-left transition-colors cursor-pointer"
              >
                <span class="flex w-full items-center justify-between gap-1.5">
                  <span class="font-pixel text-sm font-bold text-[#f3efe6] group-hover:text-[#e6a822] truncate">
                    {{ item.objectName }}
                  </span>
                  @if (state.visitedSections().has(item.sectionId)) {
                    <span
                      aria-label="Visitado"
                      class="font-mono text-[10px] font-semibold text-[#62c4b0] shrink-0"
                    >
                      ✓
                    </span>
                  }
                </span>
                <span class="mt-0.5 text-[11px] text-[#98a2b5] truncate w-full">
                  {{ item.label }}
                </span>
              </button>
            }
          </div>
        </section>
      </main>

      <footer class="border-t border-white/10 py-4 px-4 text-center text-xs text-[#7e889b]">
        <span>{{ state.profile().roomName }}</span>
        <span aria-hidden="true"> · </span>
        <span>{{ state.profile().name }}</span>
        <span aria-hidden="true"> · </span>
        <span>{{ state.profile().location }}</span>
      </footer>

      <!-- Ventana modal de la sección activa -->
      @if (activeMeta(); as meta) {
        <app-habbo-modal
          [title]="meta.title"
          [subtitle]="meta.subtitle"
          [accentColor]="meta.accent"
          [maxWidthClass]="
            activeSection() === 'projects' ? 'max-w-[820px]' : 'max-w-[700px]'
          "
          (closed)="closeModal()"
        >
          @switch (activeSection()) {
            @case ('projects') {
              <app-projects-panel></app-projects-panel>
            }
            @case ('education') {
              <app-education-panel></app-education-panel>
            }
            @case ('experience') {
              <app-experience-panel></app-experience-panel>
            }
            @case ('badges') {
              <app-badges-panel></app-badges-panel>
            }
            @case ('contact') {
              <app-contact-panel
                [profile]="state.profile()"
                [messages]="state.messages()"
                (messageSubmitted)="onAddMessage($event)"
              ></app-contact-panel>
            }
            @case ('about') {
              <app-about-panel
                [profile]="state.profile()"
                (mottoChanged)="state.updateMotto($event)"
                (openContact)="switchToContact()"
              ></app-about-panel>
            }
          }
        </app-habbo-modal>
      }

      <!-- Modal para editar perfil y sala -->
      @if (editorOpen()) {
        <app-habbo-modal
          title="Personalizar Portfolio"
          subtitle="Edita tu nombre, sala, biografía y enlaces"
          accentColor="#3d4b63"
          maxWidthClass="max-w-[680px]"
          (closed)="editorOpen.set(false)"
        >
          <app-editor-panel
            [profile]="state.profile()"
            (saved)="onSaveProfile($event)"
            (resetRequested)="onResetProfile()"
            (cancelled)="editorOpen.set(false)"
          ></app-editor-panel>
        </app-habbo-modal>
      }
    </div>
  `,
})
export class AppComponent implements OnInit, OnDestroy {
  readonly state = inject(PortfolioStateService);
  private readonly grid = inject(IsoGridService);
  private readonly pathfinding = inject(PathfindingService);
  private readonly sound = inject(SoundService);

  readonly avatarTile = signal<GridCoord>({ ...INITIAL_AVATAR_TILE });
  readonly facingLeft = signal(false);
  readonly animState = signal<AvatarAnimState>('idle');
  readonly speechText = signal<string | null>(
    '¡Bienvenido a mi sala dev! Camina o haz clic en un mueble.'
  );
  readonly clickMarker = signal<{ col: number; row: number; id: number } | null>(null);
  readonly showHotspots = signal(false);
  readonly showDebug = signal(false);
  readonly soundEnabled = signal(true);
  readonly activeSection = signal<RoomSectionId | null>(null);
  readonly editorOpen = signal(false);

  readonly modalOpen = computed(
    () => this.activeSection() !== null || this.editorOpen()
  );

  readonly activeMeta = computed(() => {
    const id = this.activeSection();
    return id ? SECTION_META[id] : null;
  });

  readonly directoryItems: DirectoryItem[] = [
    ...FURNITURE_LAYERS.filter((f) => f.showInDirectory && f.sectionId).map(
      (furni) => ({
        id: furni.id,
        sectionId: furni.sectionId!,
        objectName: furni.objectName,
        label: furni.label,
        furni,
      })
    ),
    ...WALL_DECOR_LAYERS.filter((w) => w.showInDirectory).map((wallArt) => ({
      id: wallArt.id,
      sectionId: wallArt.sectionId,
      objectName: wallArt.objectName,
      label: wallArt.label,
      wallArt,
    })),
    {
      id: CHARACTER_ITEM.id,
      sectionId: CHARACTER_ITEM.sectionId,
      objectName: CHARACTER_ITEM.objectName,
      label: CHARACTER_ITEM.label,
    },
  ];

  private targetTile: GridCoord | null = null;
  private pendingInteraction: PendingInteraction | null = null;
  private rafId: number | null = null;
  private lastFrameTime: number | null = null;
  private lastStepSound = 0;
  private speechTimeout: ReturnType<typeof setTimeout> | null = null;
  private gestureTimeout: ReturnType<typeof setTimeout> | null = null;
  private path: GridCoord[] = [];
  private readonly walkSpeedTilesPerSec = 5.4;
  //Propiedad nueva
  private standTile: GridCoord | null = null;

  private seatTimeout: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.speechTimeout = setTimeout(() => {
      this.speechText.set(null);
    }, 4500);
  }

  ngOnDestroy(): void {
    this.stopWalking();
    if (this.speechTimeout) clearTimeout(this.speechTimeout);
    if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
  }

  onToggleSound(): void {
    const next = !this.soundEnabled();
    this.soundEnabled.set(next);
    this.sound.enabled = next;
  }

  showSpeech(text: string, durationMs = 3600): void {
    if (this.speechTimeout) clearTimeout(this.speechTimeout);
    this.speechText.set(text);
    this.sound.playSpeech();
    this.speechTimeout = setTimeout(() => {
      this.speechText.set(null);
    }, durationMs);
  }

  onFloorClick(rawPoint: Point): void {
    this.standUp(); //nueva linea
    const rawTile = this.pathfinding.pctToTile(rawPoint);
    const clamped = this.pathfinding.clampTileToFloor(rawTile);
    this.pendingInteraction = null;
    this.clickMarker.set({ col: clamped.col, row: clamped.row, id: Date.now() });
    this.sound.playClickTile();
    this.walkTo(clamped);
  }

  onFurnitureClick(furni: FurnitureLayerItem): void {
    this.walkAndInteract(furni.walkToTile, {
      sectionId: furni.sectionId,
      speech: furni.speech,
      targetCol: furni.col + furni.sizeCol / 2,
      targetRow: furni.row + furni.sizeRow / 2,
      seat: furni.seatTile,
      seatFacingLeft: furni.seatFacingLeft,
    });
  }

  onWallDecorClick(art: WallDecorItem): void {
    const targetTile = this.pathfinding.pctToTile({
      x: art.leftPct + art.widthPct / 2,
      y: art.topPct + art.heightPct,
    });
    this.walkAndInteract(art.walkToTile, {
      sectionId: art.sectionId,
      speech: art.speech,
      targetCol: targetTile.col,
      targetRow: targetTile.row,
    });
  }

  onAvatarClick(): void {
    this.standUp();
    this.stopWalking();
    this.pendingInteraction = null;
    this.animState.set('wave');
    if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
    this.gestureTimeout = setTimeout(() => this.animState.set('idle'), 850);
    this.openSection('about', CHARACTER_ITEM.speech);
  }

  onDirectoryClick(item: DirectoryItem): void {
    if (item.furni) {
      this.onFurnitureClick(item.furni);
    } else if (item.wallArt) {
      this.onWallDecorClick(item.wallArt);
    } else {
      this.onAvatarClick();
    }
  }

  //Metodo nuevo
  private standUp(): void {
    if(this.seatTimeout) clearTimeout(this.seatTimeout);
    if (!this.standTile) return;
    this.avatarTile.set(this.standTile);
    this.standTile = null;
    this.animState.set('idle');
  }

  navigateToSection(sectionId: RoomSectionId): void {
    this.editorOpen.set(false);
    this.activeSection.set(null);
    if (sectionId === 'about') {
      this.onAvatarClick();
      return;
    }
    const furni = FURNITURE_LAYERS.find(
      (f) => f.sectionId === sectionId && f.showInDirectory
    );
    if (furni) {
      this.onFurnitureClick(furni);
      return;
    }
    const art = WALL_DECOR_LAYERS.find(
      (w) => w.sectionId === sectionId && w.showInDirectory
    );
    if (art) this.onWallDecorClick(art);
  }

  switchToContact(): void {
    this.activeSection.set(null);
    this.navigateToSection('contact');
  }

  triggerWave(): void {
    if (this.targetTile) return;
    this.standUp(); //nueva linea
    this.animState.set('wave');
    this.showSpeech('¡Hola! Explora cada capa de la habitación.');
    if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
    this.gestureTimeout = setTimeout(() => this.animState.set('idle'), 900);
  }

  triggerJump(): void {
    if (this.targetTile) return;
    this.standUp(); //nueva linea
    this.animState.set('jump');
    this.showSpeech('¡Boing!', 1400);
    if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
    this.gestureTimeout = setTimeout(() => this.animState.set('idle'), 460);
  }

  closeModal(): void {
    this.sound.playClose();
    this.activeSection.set(null);
  }

  onAddMessage(msg: Omit<GuestMessage, 'id' | 'createdAt'>): void {
    this.state.addMessage(msg);
    this.showSpeech(`¡Gracias por tu nota, ${msg.author}!`, 3500);
  }

  onSaveProfile(profile: PortfolioProfile): void {
    this.state.updateProfile(profile);
    this.editorOpen.set(false);
    this.showSpeech('¡Perfil actualizado!', 2800);
  }

  onResetProfile(): void {
    this.state.resetProfile();
    this.editorOpen.set(false);
    this.showSpeech('Datos de ejemplo restaurados.', 2800);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      this.activeSection() ||
      this.editorOpen()
    ) {
      return;
    }

    const step = 0.65;
    let dCol = 0;
    let dRow = 0;
    let screenDx = 0;
    const key = event.key.toLowerCase();
    // Controles intuitivos en pantalla proyectados a los ejes isométricos (col, row)
    if (event.key === 'ArrowLeft' || key === 'a') {
      dCol -= step;
      dRow += step;
      screenDx = -1;
    }
    if (event.key === 'ArrowRight' || key === 'd') {
      dCol += step;
      dRow -= step;
      screenDx = 1;
    }
    if (event.key === 'ArrowUp' || key === 'w') {
      dCol -= step;
      dRow -= step;
    }
    if (event.key === 'ArrowDown' || key === 's') {
      dCol += step;
      dRow += step;
    }
    if (dCol === 0 && dRow === 0) return;

    event.preventDefault();
    this.standUp(); //nueva linea
    this.stopWalking();
    this.pendingInteraction = null;
    if (screenDx !== 0) this.facingLeft.set(screenDx < 0);

    const clamped = this.pathfinding.clampTileToFloor({
      col: this.avatarTile().col + dCol,
      row: this.avatarTile().row + dRow,
    });
    if (this.pathfinding.isBlocked(clamped)) return;
    this.avatarTile.set(clamped);
    this.animState.set('walk');

    const now = performance.now();
    if (now - this.lastStepSound > 210) {
      this.sound.playStep();
      this.lastStepSound = now;
    }
    if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
    this.gestureTimeout = setTimeout(() => this.animState.set('idle'), 190);
  }

  private walkAndInteract(walkTo: GridCoord, interaction: PendingInteraction): void {
    this.standUp(); //nueva linea
    const dist = this.pathfinding.distanceTiles(this.avatarTile(), walkTo);
    this.clickMarker.set({ col: walkTo.col, row: walkTo.row, id: Date.now() });

    if (dist < 0.6) {
      this.stopWalking();
      this.updateFacingToward(interaction.targetCol, interaction.targetRow);
      this.animState.set('idle');
      this.triggerInteraction(interaction);
      return;
    }

    this.pendingInteraction = interaction;
    this.sound.playClickTile();
    this.walkTo(walkTo);
  }

  private walkTo(destination: GridCoord): void {
    this.path = this.pathfinding.findPath(this.avatarTile(), destination);
    this.targetTile = this.path.shift() ?? null;
    const end = this.path.at(-1) ?? this.targetTile;
    const marker = this.clickMarker();
    if (end && marker) this.clickMarker.set({ ...marker, ...end });
    this.startWalkLoop();
  }

  private triggerInteraction(interaction: PendingInteraction): void {

    if (interaction.seat) {
      this.standTile = this.avatarTile();
      this.avatarTile.set(interaction.seat);
      this.facingLeft.set(interaction.seatFacingLeft ?? false);
      this.animState.set('sit');
      const section = interaction.sectionId;
      if (!section) {
        this.showSpeech(interaction.speech, 3200);
        return;
      }
      this.seatTimeout = setTimeout(() => this.openSection(section, interaction.speech), 900);
      return;
    }

    if (!interaction.sectionId) {
      this.showSpeech(interaction.speech, 3200);
      this.animState.set('jump');
      if (this.gestureTimeout) clearTimeout(this.gestureTimeout);
      this.gestureTimeout = setTimeout(() => this.animState.set('idle'), 460);
      return;
    }
    this.openSection(interaction.sectionId, interaction.speech);
  }

  private openSection(sectionId: RoomSectionId, speech?: string): void {
    if (speech) this.showSpeech(speech, 3200);
    this.sound.playOpenWindow();
    this.state.markVisited(sectionId);
    this.activeSection.set(sectionId);
  }

  private updateFacingToward(targetCol: number, targetRow: number): void {
    const currentScreenX = this.grid.gridToStage(
      this.avatarTile().col,
      this.avatarTile().row
    ).x;
    const targetScreenX = this.grid.gridToStage(targetCol, targetRow).x;
    this.facingLeft.set(targetScreenX < currentScreenX);
  }

  private stopWalking(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastFrameTime = null;
    this.targetTile = null;
    this.path = [];
  }

  private startWalkLoop(): void {
    if (this.rafId !== null) return;
    this.animState.set('walk');
    this.lastFrameTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (this.lastFrameTime ?? now)) / 1000);
      this.lastFrameTime = now;

      const target = this.targetTile;
      if (!target) {
        this.rafId = null;
        this.lastFrameTime = null;
        this.animState.set('idle');
        const arrived = this.pendingInteraction;
        this.pendingInteraction = null;
        if (arrived) {
          this.updateFacingToward(arrived.targetCol, arrived.targetRow);
          this.triggerInteraction(arrived);
        }
        return;
      }

      const current = this.avatarTile();
      const dCol = target.col - current.col;
      const dRow = target.row - current.row;
      const dist = Math.hypot(dCol, dRow);
      const step = this.walkSpeedTilesPerSec * dt;

      const screenDx = (dCol - dRow) * (this.grid.tileWidth / 2);
      if (Math.abs(screenDx) > 1.5) {
        this.facingLeft.set(screenDx < 0);
      }
      if (now - this.lastStepSound > 220) {
        this.sound.playStep();
        this.lastStepSound = now;
      }

      if (dist <= step) {
        this.avatarTile.set({ col: target.col, row: target.row });
        this.targetTile = this.path.shift() ?? null;
      } else {
        this.avatarTile.set({
          col: current.col + (dCol / dist) * step,
          row: current.row + (dRow / dist) * step,
        });
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
