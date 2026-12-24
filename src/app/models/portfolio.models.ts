export type RoomSectionId =
  | 'projects'
  | 'education'
  | 'experience'
  | 'badges'
  | 'contact'
  | 'about';

export type AvatarAnimState = 'idle' | 'walk' | 'wave' | 'jump' | 'sit';

export interface Point {
  x: number; // porcentaje 0..100
  y: number; // porcentaje 0..100
}

export interface GridCoord {
  col: number; // eje down-right (0..GRID_COLS)
  row: number; // eje down-left (0..GRID_ROWS)
}

/**
 * Recurso de mobiliario independiente con sprite PNG transparente posicionado
 * matemáticamente sobre la grilla isométrica 2:1 (64×32 px).
 */
export interface FurnitureLayerItem {
  id: string;
  sectionId?: RoomSectionId; // opcional para muebles decorativos (ej. sillón verde)
  label: string;
  objectName: string;
  spriteUrl: string;
  /** Baldosa origen (esquina superior trasera del objeto) en la grilla 2:1 */
  col: number;
  row: number;
  /** Tamaño ocupado en baldosas sobre cada eje */
  sizeCol: number;
  sizeRow: number;
  /** Altura relativa al alto del escenario (%) para coherencia isométrica */
  heightPct: number;
  /** Espeja horizontalmente (cambia entre pared izquierda y derecha en isométrico 2:1) */
  flipX?: boolean;
  /** Dimensiones de la sombra de contacto en porcentaje relativo al sprite (se reemplazará en el punto 4) */
  shadowWidthPct: number;
  shadowHeightPct: number;
  /** Desplazamiento vertical sutil de la sombra de contacto (%) */
  shadowOffsetYPct?: number;
  /** Baldosa objetivo a la que camina el avatar antes de interactuar */
  walkToTile: GridCoord;
  speech: string;
  accentColor: string;
  showInDirectory?: boolean;

  seatTile?:GridCoord;

  seatFacingLeft?:boolean;
}

/**
 * Cuadros y decoración montados directamente en las paredes isométricas con CSS skewY.
 */
export interface WallDecorItem {
  id: string;
  sectionId: RoomSectionId;
  label: string;
  objectName: string;
  wall: 'left' | 'right';
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  artKind: 'sunset-code' | 'space-invader' | 'floppy-cert';
  /** Baldosa objetivo a la que camina el avatar antes de abrir la sección */
  walkToTile: GridCoord;
  speech: string;
  accentColor: string;
  showInDirectory?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web' | 'Diseño UI' | 'Interactivo';
  year: string;
  role: string;
  summary: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  palette: {
    bg: string;
    accent: string;
    ink: string;
  };
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  focus: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface BadgeItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  kind: 'star' | 'code' | 'heart' | 'bolt' | 'trophy' | 'compass';
  bg: string;
  accent: string;
}

export interface PortfolioProfile {
  name: string;
  handle: string;
  role: string;
  location: string;
  availability: string;
  motto: string;
  bio: string[];
  languages: string[];
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  roomName: string;
}

export interface GuestMessage {
  id: string;
  author: string;
  email: string;
  message: string;
  createdAt: string;
}
