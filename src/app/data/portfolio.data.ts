import {
  BadgeItem,
  EducationItem,
  ExperienceItem,
  FurnitureLayerItem,
  GridCoord,
  PortfolioProfile,
  ProjectItem,
  RoomSectionId,
  WallDecorItem,
} from '../models/portfolio.models';

/**
 * Capa 0: Escenario vacío independiente (paredes azules, zócalo, suelo de madera y alfombra).
 * NO incluye muebles ni personajes.
 */
export const STAGE_ROOM_URL = '/assets/layers/stage-room.png';
export const AVATAR_SPRITE_URL = '/assets/avatar-clean.png';
export const ROOM_ASPECT_RATIO = 1200 / 896;

/**
 * Baldosa inicial del avatar (centro de la alfombra en la grilla 16×16).
 */
export const INITIAL_AVATAR_TILE: GridCoord = { col: 7, row: 7 };
export const AVATAR_TILE_SIZE = { sizeCol: 1, sizeRow: 1 };

/**
 * Capa 1: Mobiliario independiente (PNG transparentes) posicionado mediante la grilla
 * isométrica 2:1 única (64×32 px). Nada de top/left puestos a ojo.
 */
export const FURNITURE_LAYERS: FurnitureLayerItem[] = [
  {
    id: 'trophy-display',
    sectionId: 'badges',
    label: 'Logros y certificaciones',
    objectName: 'Pedestal de trofeo',
    spriteUrl: '/assets/layers/furni-trophy-display.png',
    col: 0,
    row: 0,
    sizeCol: 2,
    sizeRow: 2,
    heightPct: 22.0,
    flipX: true,
    shadowWidthPct: 86,
    shadowHeightPct: 22,
    shadowOffsetYPct: 2,
    walkToTile: { col: 2, row: 2 },
    speech: '¡Mis logros y certificaciones!',
    accentColor: '#f2b705',
    showInDirectory: true,
  },
  {
    id: 'dev-desk',
    sectionId: 'projects',
    label: 'Proyectos',
    objectName: 'Computadora',
    spriteUrl: '/assets/layers/furni-dev-desk.png',
    col: 0,
    row: 4,
    sizeCol: 4,
    sizeRow: 4,
    heightPct: 28.5,
    flipX: false,
    shadowWidthPct: 92,
    shadowHeightPct: 22,
    shadowOffsetYPct: 3,
    walkToTile: { col: 4, row: 5 },
    speech: '¡Mira mis proyectos en la computadora!',
    accentColor: '#e6a822',
    showInDirectory: true,
    seatTile: {col:2.8, row: 4.6},
    seatFacingLeft: false,
  },
  {
    id: 'bookcase',
    sectionId: 'education',
    label: 'Formación',
    objectName: 'Biblioteca',
    spriteUrl: '/assets/layers/furni-bookcase.png',
    col: 4,
    row: 0,
    sizeCol: 3,
    sizeRow: 2,
    heightPct: 34.0,
    flipX: true,
    shadowWidthPct: 88,
    shadowHeightPct: 20,
    shadowOffsetYPct: 2,
    walkToTile: { col: 5, row: 2 },
    speech: 'En esta biblioteca está toda mi formación.',
    accentColor: '#4cb992',
    showInDirectory: true,
  },
  {
    id: 'phone-table',
    sectionId: 'contact',
    label: 'Contacto',
    objectName: 'Teléfono',
    spriteUrl: '/assets/layers/furni-phone-table.png',
    col: 9,
    row: 0,
    sizeCol: 2,
    sizeRow: 2,
    heightPct: 19.5,
    flipX: false,
    shadowWidthPct: 88,
    shadowHeightPct: 24,
    shadowOffsetYPct: 3,
    walkToTile: { col: 9, row: 2 },
    speech: '¡Ring ring! Déjame un mensaje.',
    accentColor: '#e05a47',
    showInDirectory: true,
  },
  {
    id: 'green-sofa',
    label: 'Descanso',
    objectName: 'Sillón verde clásico',
    spriteUrl: '/assets/layers/furni-green-sofa.png',
    col: 0,
    row: 9,
    sizeCol: 2,
    sizeRow: 4,
    heightPct: 21.5,
    flipX: false,
    shadowWidthPct: 92,
    shadowHeightPct: 22,
    shadowOffsetYPct: 2,
    walkToTile: { col: 2, row: 10 },
    speech: '¡Modo chill en el sillón clásico de Habbo!',
    accentColor: '#56b569',
    showInDirectory: false,
    seatTile: {col:0.2,row:11}, // mirando al resultado
  },
];

/**
 * Capa de cuadros montados en perspectiva isométrica real sobre las paredes azules.
 * - Cuadro izquierdo (paisaje de código / sunset): Experiencia
 * - Póster derecho (pixel invader): Experiencia
 */
export const WALL_DECOR_LAYERS: WallDecorItem[] = [
  {
    id: 'painting-left',
    sectionId: 'experience',
    label: 'Experiencia',
    objectName: 'Cuadros',
    wall: 'left',
    leftPct: 16.5,
    topPct: 31.0,
    widthPct: 10.6,
    heightPct: 12.8,
    artKind: 'sunset-code',
    walkToTile: { col: 3, row: 8 },
    speech: 'Te muestro mi experiencia en los cuadros.',
    accentColor: '#5da5d9',
    showInDirectory: true,
  },
  {
    id: 'poster-right',
    sectionId: 'experience',
    label: 'Experiencia',
    objectName: 'Cuadro retro dev',
    wall: 'right',
    leftPct: 77.0,
    topPct: 32.5,
    widthPct: 7.8,
    heightPct: 11.8,
    artKind: 'space-invader',
    walkToTile: { col: 8, row: 2 },
    speech: 'Un repaso a mi trayectoria profesional.',
    accentColor: '#5da5d9',
    showInDirectory: false,
  },
  {
    id: 'floppy-right',
    sectionId: 'badges',
    label: 'Logros y certificaciones',
    objectName: 'Insignia disquete',
    wall: 'right',
    leftPct: 70.5,
    topPct: 28.7,
    widthPct: 5.5,
    heightPct: 8.5,
    artKind: 'floppy-cert',
    walkToTile: { col: 8, row: 1 },
    speech: '¡Colección de logros y certificados!',
    accentColor: '#f2b705',
    showInDirectory: false,
  },
];

export const CHARACTER_ITEM = {
  id: 'character',
  sectionId: 'about' as RoomSectionId,
  label: 'Sobre mí',
  objectName: 'Personaje',
  accentColor: '#9f8fe6',
  speech: '¡Hola! Te cuento un poco sobre mí.',
};

export const SECTION_META: Record<
  RoomSectionId,
  { title: string; subtitle: string; accent: string }
> = {
  projects: {
    title: 'Proyectos',
    subtitle: 'Computadora',
    accent: '#9c5a18',
  },
  education: {
    title: 'Formación',
    subtitle: 'Biblioteca',
    accent: '#2b6a58',
  },
  experience: {
    title: 'Experiencia',
    subtitle: 'Cuadros',
    accent: '#356087',
  },
  badges: {
    title: 'Logros y certificaciones',
    subtitle: 'Pedestal de trofeo',
    accent: '#8a6216',
  },
  contact: {
    title: 'Contacto',
    subtitle: 'Teléfono',
    accent: '#9c3a2d',
  },
  about: {
    title: 'Sobre mí',
    subtitle: 'Personaje',
    accent: '#54468c',
  },
};

/** Edita estos datos directamente o desde el botón "Editar" de la interfaz */
export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Mateo Navarro',
  handle: 'mnavarro.dev',
  role: 'Desarrollador Angular & Frontend',
  location: 'Madrid, España',
  availability: 'Disponible para proyectos freelance y colaboraciones',
  motto: 'Construyendo aplicaciones web en Angular con alma retro.',
  bio: [
    '¡Bienvenido a mi sala de programador! Soy desarrollador frontend especializado en Angular, TypeScript e interfaces interactivas que se sienten rápidas y memorables desde el primer clic.',
    'Esta habitación está armada por capas independientes con orden de profundidad dinámico: puedes caminar por delante y por detrás del sillón verde clásico, acercarte al escritorio triple monitor, consultar la biblioteca o usar el teléfono.',
    'Haz clic en cualquier mueble o directamente sobre mí para explorar cada sección de mi recorrido.',
  ],
  languages: ['Español (nativo)', 'Inglés (avanzado)'],
  email: 'hola@tu-dominio.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://x.com',
  roomName: 'Sala Dev Habbo',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'panel-clientes',
    title: 'Panel de Gestión Loft',
    category: 'Web',
    year: '2026',
    role: 'Desarrollador Angular',
    summary:
      'Aplicación de gestión interna con tablas filtrables, formularios reactivos, roles de usuario y actualización instantánea con Angular Signals.',
    outcome: '+35% velocidad en tareas diarias del equipo',
    stack: ['Angular 22', 'TypeScript', 'RxJS', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    palette: { bg: '#203242', accent: '#e6a822', ink: '#f7f4ed' },
  },
  {
    id: 'kiosko-sonoro',
    title: 'Kiosko Sonoro',
    category: 'Interactivo',
    year: '2025',
    role: 'Diseño y desarrollo',
    summary:
      'Estación de radio visual en el navegador que mezcla paisajes sonoros lo-fi con controles táctiles inspirados en equipos de los 90.',
    outcome: '+18.000 oyentes mensuales recurrentes',
    stack: ['Angular', 'Web Audio API', 'TypeScript', 'CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    palette: { bg: '#243c35', accent: '#e08e5a', ink: '#f7f4ed' },
  },
  {
    id: 'kit-cuaderno',
    title: 'Sistema Cuaderno UI',
    category: 'Diseño UI',
    year: '2025',
    role: 'Arquitectura frontend',
    summary:
      'Librería modular de 40 componentes standalone accesibles (modales, pestañas, filtros y formularios) pensada para equipos de producto.',
    outcome: '-45% tiempo de entrega en nuevas vistas',
    stack: ['Angular', 'Storybook', 'Design Tokens', 'Figma'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    palette: { bg: '#3e2c2b', accent: '#f2c14e', ink: '#f7f4ed' },
  },
  {
    id: 'archivo-arcade',
    title: 'Archivo Pixel & Arcade',
    category: 'Interactivo',
    year: '2024',
    role: 'Creador independiente',
    summary:
      'Galería curada sobre la historia visual del pixel art y mundos sociales isométricos con zoom nítido y búsqueda instantánea.',
    outcome: 'Destacado en 3 boletines de desarrollo web',
    stack: ['Angular', 'TypeScript', 'Canvas 2D', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    palette: { bg: '#2e2b44', accent: '#62c4b0', ink: '#f7f4ed' },
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    period: '2020 — 2023',
    title: 'Grado en Ingeniería de Software y Multimedia',
    institution: 'Universidad Politécnica',
    location: 'Madrid',
    description:
      'Formación en arquitectura de software, desarrollo web moderno, interacción persona-ordenador y diseño de interfaces.',
    focus: ['Estructuras de datos', 'Desarrollo web', 'Diseño UX/UI', 'Bases de datos'],
  },
  {
    id: 'edu-2',
    period: '2024',
    title: 'Especialización en Angular Moderno y Signals',
    institution: 'Escuela Digital Contemporánea',
    location: 'Online',
    description:
      'Arquitectura standalone, estado reactivo con Signals y RxJS, lazy loading, optimización de rendimiento y pruebas unitarias.',
    focus: ['Angular Standalone', 'Signals', 'RxJS', 'Testing'],
  },
  {
    id: 'edu-3',
    period: '2022',
    title: 'Bootcamp de Sistemas de Diseño y Accesibilidad',
    institution: 'Academia Web Lab',
    location: 'Remoto',
    description:
      'Creación de bibliotecas reutilizables, tokens de color y tipografía, y cumplimiento de estándares WCAG AA.',
    focus: ['Design Tokens', 'Figma', 'WCAG AA', 'HTML semántico'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2024 — Actualidad',
    role: 'Frontend Lead (Angular)',
    company: 'Estudio Brújula',
    location: 'Madrid · Híbrido',
    description:
      'Lidero el desarrollo de aplicaciones web en Angular con foco en experiencia de usuario, rendimiento y arquitectura limpia.',
    highlights: [
      'Migración de módulos heredados a componentes standalone y signals.',
      'Reducción del tiempo de carga inicial en un 48% con lazy loading.',
    ],
  },
  {
    id: 'exp-2',
    period: '2022 — 2024',
    role: 'Desarrollador Angular Senior',
    company: 'Plataforma Norte',
    location: 'Remoto',
    description:
      'Construcción de paneles colaborativos, formularios complejos y filtros en tiempo real con TypeScript y RxJS.',
    highlights: [
      'Sistema de componentes compartido usado en 5 productos internos.',
      'Mentoría técnica a desarrolladores junior en buenas prácticas Angular.',
    ],
  },
  {
    id: 'exp-3',
    period: '2020 — 2022',
    role: 'Desarrollador Web y Diseñador UI',
    company: 'Taller Pixel',
    location: 'Valencia',
    description:
      'Creación de portfolios interactivos, sitios editoriales y prototipos navegables para estudios creativos y eventos.',
    highlights: [
      'Entrega de más de 18 sitios web a medida con alto rendimiento móvil.',
      'Exploración de interfaces isométricas inspiradas en videojuegos clásicos.',
    ],
  },
];

export const BADGE_ITEMS: BadgeItem[] = [
  {
    id: 'b1',
    title: 'Certificación Angular Avanzado',
    issuer: 'Frontend Institute',
    year: '2026',
    description: 'Arquitectura modular, signals, formularios reactivos y optimización de change detection.',
    kind: 'code',
    bg: '#2c5b4f',
    accent: '#a6e3d0',
  },
  {
    id: 'b2',
    title: 'Mejor Portfolio Interactivo',
    issuer: 'Comunidad Diseño ES',
    year: '2025',
    description: 'Mención destacada por narrativa visual original e interacción lúdica estilo retro.',
    kind: 'trophy',
    bg: '#6f4c1f',
    accent: '#ffdf7e',
  },
  {
    id: 'b3',
    title: 'Accesibilidad Web WCAG AA',
    issuer: 'Fundación Web Abierta',
    year: '2025',
    description: 'Auditoría de contraste, navegación por teclado y compatibilidad con lectores de pantalla.',
    kind: 'heart',
    bg: '#7d3c4d',
    accent: '#f7bfd0',
  },
  {
    id: 'b4',
    title: 'Google UX Design Professional',
    issuer: 'Coursera / Google',
    year: '2024',
    description: 'Investigación de usuarios, wireframing, prototipado interactivo y pruebas de usabilidad.',
    kind: 'star',
    bg: '#3f5a75',
    accent: '#e6a822',
  },
  {
    id: 'b5',
    title: 'Optimización Core Web Vitals',
    issuer: 'Web.dev Challenge',
    year: '2024',
    description: 'Puntuación 98+ en Lighthouse optimizando imágenes, fuentes y carga de scripts.',
    kind: 'bolt',
    bg: '#4e3f6e',
    accent: '#ffd166',
  },
  {
    id: 'b6',
    title: 'Ponente en Meetup Angular',
    issuer: 'Angular Madrid',
    year: '2023',
    description: 'Charla práctica sobre componentes standalone e interfaces lúdicas en Angular.',
    kind: 'compass',
    bg: '#2f5061',
    accent: '#9bd8ef',
  },
];
