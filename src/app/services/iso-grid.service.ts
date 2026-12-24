import { Injectable } from '@angular/core';
import { GridCoord, Point } from '../models/portfolio.models';

/**
 * Grilla isométrica única 2:1 (64×32 px exactos) alineada al escenario lógico 1200×896.
 *
 * Convención de ejes:
 * - (col=0, row=0) = esquina superior trasera de la sala.
 * - +col avanza hacia abajo-derecha (paralelo a la pared derecha).
 * - +row avanza hacia abajo-izquierda (paralelo a la pared izquierda).
 */
export const STAGE_WIDTH = 1200;
export const STAGE_HEIGHT = 896;
export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 32;
export const GRID_COLS = 16;
export const GRID_ROWS = 16;
export const GRID_ORIGIN_X = 600;
export const GRID_ORIGIN_Y = 334;

export interface StagePoint {
  x: number;
  y: number;
}

export interface ItemAnchorMetrics {
  /** Posición X en % del centro horizontal de la base del objeto */
  anchorXPct: number;
  /** Posición Y en % del vértice inferior de la base del objeto */
  anchorYPct: number;
  /** Coordenada X en px lógicos del escenario (0..1200) */
  anchorX: number;
  /** Coordenada Y en px lógicos del escenario (0..896) */
  anchorY: number;
  /** Punto inferior frontal de la huella (col+sizeCol, row+sizeRow) */
  frontVertex: StagePoint;
}

@Injectable({ providedIn: 'root' })
export class IsoGridService {
  readonly stageWidth = STAGE_WIDTH;
  readonly stageHeight = STAGE_HEIGHT;
  readonly tileWidth = TILE_WIDTH;
  readonly tileHeight = TILE_HEIGHT;
  readonly cols = GRID_COLS;
  readonly rows = GRID_ROWS;
  readonly originX = GRID_ORIGIN_X;
  readonly originY = GRID_ORIGIN_Y;

  /**
   * Convierte una coordenada de grilla (col, row) a px lógicos del escenario (1200×896).
   */
  gridToStage(col: number, row: number): StagePoint {
    return {
      x: this.originX + (col - row) * (this.tileWidth / 2),
      y: this.originY + (col + row) * (this.tileHeight / 2),
    };
  }

  /**
   * Convierte una coordenada de grilla (col, row) a porcentaje CSS (0..100%) del escenario.
   */
  gridToPct(col: number, row: number): Point {
    const pt = this.gridToStage(col, row);
    return {
      x: (pt.x / this.stageWidth) * 100,
      y: (pt.y / this.stageHeight) * 100,
    };
  }

  /**
   * Transformación inversa: px lógicos del escenario -> coordenada continua (col, row).
   */
  stageToGrid(x: number, y: number): GridCoord {
    const dx = x - this.originX;
    const dy = y - this.originY;
    const halfW = this.tileWidth / 2;
    const halfH = this.tileHeight / 2;
    return {
      col: (dx / halfW + dy / halfH) / 2,
      row: (dy / halfH - dx / halfW) / 2,
    };
  }

  /**
   * Transformación inversa desde porcentaje CSS (0..100%) -> coordenada de grilla (col, row).
   */
  pctToGrid(xPct: number, yPct: number): GridCoord {
    return this.stageToGrid(
      (xPct / 100) * this.stageWidth,
      (yPct / 100) * this.stageHeight
    );
  }

  /**
   * Restringe una coordenada (col, row) dentro de los límites transitables de la grilla.
   */
  clampToGrid(coord: GridCoord, margin = 0.5): GridCoord {
    return {
      col: Math.max(margin, Math.min(this.cols - margin, coord.col)),
      row: Math.max(margin, Math.min(this.rows - margin, coord.row)),
    };
  }

  /**
   * Calcula el punto de anclaje en la base de un objeto a partir de su celda origen (col, row)
   * y su tamaño en baldosas (sizeCol, sizeRow).
   */
  getFootprintAnchor(
    col: number,
    row: number,
    sizeCol: number,
    sizeRow: number
  ): ItemAnchorMetrics {
    const center = this.gridToStage(col + sizeCol / 2, row + sizeRow / 2);
    const front = this.gridToStage(col + sizeCol, row + sizeRow);
    return {
      anchorX: center.x,
      anchorY: front.y,
      anchorXPct: (center.x / this.stageWidth) * 100,
      anchorYPct: (front.y / this.stageHeight) * 100,
      frontVertex: front,
    };
  }

  /**
   * Devuelve los 4 vértices del rombo de base en px lógicos (para modo debug y huellas).
   */
  getFootprintPolygon(
    col: number,
    row: number,
    sizeCol: number,
    sizeRow: number
  ): StagePoint[] {
    return [
      this.gridToStage(col, row),
      this.gridToStage(col + sizeCol, row),
      this.gridToStage(col + sizeCol, row + sizeRow),
      this.gridToStage(col, row + sizeRow),
    ];
  }

  /**
   * Formatea un arreglo de vértices como cadena `points` válida para SVG `<polygon>`.
   */
  toSvgPoints(points: StagePoint[]): string {
    return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  }

  distanceGrid(a: GridCoord, b: GridCoord): number {
    return Math.hypot(b.col - a.col, b.row - a.row);
  }
}
