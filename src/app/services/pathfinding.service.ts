import { Injectable, inject } from '@angular/core';
import { GridCoord, Point } from '../models/portfolio.models';
import { IsoGridService } from './iso-grid.service';
import { FURNITURE_LAYERS } from '../data/portfolio.data';

/** Resolución del camino: nodos cada media baldosa. */
const STEP = 0.5;
/** Separación mínima entre el centro del avatar y un mueble. */
const MARGIN = 0.25;

@Injectable({ providedIn: 'root' })
export class PathfindingService {
  private readonly grid = inject(IsoGridService);

  clampTileToFloor(tile: GridCoord): GridCoord {
    return this.grid.clampToGrid(tile, 0.5);
  }

  getAvatarScaleForTile(tile: GridCoord): number {
    // Escala sutil por profundidad en la grilla (col + row va de 0 en el fondo a 32 al frente)
    const depth = (tile.col + tile.row) / (this.grid.cols + this.grid.rows);
    return 0.9 + Math.max(0, Math.min(0.14, (depth - 0.15) * 0.18));
  }

  distanceTiles(a: GridCoord, b: GridCoord): number {
    return this.grid.distanceGrid(a, b);
  }

  pctToTile(point: Point): GridCoord {
    return this.grid.pctToGrid(point.x, point.y);
  }

  isBlocked(t: GridCoord): boolean {
    return FURNITURE_LAYERS.some(
      (f) =>
        t.col > f.col - MARGIN && t.col < f.col + f.sizeCol + MARGIN &&
        t.row > f.row - MARGIN && t.row < f.row + f.sizeRow + MARGIN
    );
  }

  /** Camino (A*) que rodea los muebles. Si el destino está ocupado, termina en el punto libre más cercano. */
  findPath(from: GridCoord, to: GridCoord): GridCoord[] {
    const key = (t: GridCoord) => `${t.col},${t.row}`;
    const free = (t: GridCoord) =>
      t.col >= 0.5 && t.row >= 0.5 &&
      t.col <= this.grid.cols - 0.5 && t.row <= this.grid.rows - 0.5 &&
      !this.isBlocked(t);
    const snap = (v: number) => Math.round(v / STEP) * STEP;

    let start = { col: snap(from.col), row: snap(from.row) };
    if (!free(start)) start = from;

    const open = [{ t: start, cost: 0, score: this.distanceTiles(start, to) }];
    const costs = new Map<string, number>([[key(start), 0]]);
    const parents = new Map<string, GridCoord>();
    let best = start;

    while (open.length) {
      open.sort((a, b) => a.score - b.score);
      const { t, cost } = open.shift()!;
      if (this.distanceTiles(t, to) < this.distanceTiles(best, to)) best = t;
      if (this.distanceTiles(best, to) < STEP / 2) break;

      for (const dc of [-STEP, 0, STEP]) {
        for (const dr of [-STEP, 0, STEP]) {
          const next = { col: t.col + dc, row: t.row + dr };
          if ((!dc && !dr) || !free(next)) continue;
          // En diagonal no se permite cortar la esquina de un mueble
          if (dc && dr && (!free({ col: next.col, row: t.row }) || !free({ col: t.col, row: next.row }))) continue;
          const g = cost + Math.hypot(dc, dr);
          if (g >= (costs.get(key(next)) ?? Infinity)) continue;
          costs.set(key(next), g);
          parents.set(key(next), t);
          open.push({ t: next, cost: g, score: g + this.distanceTiles(next, to) });
        }
      }
    }

    const path: GridCoord[] = [];
    for (let t: GridCoord | undefined = best; t; t = parents.get(key(t))) path.unshift(t);
    // El primer nodo es la posición actual (redondeada)
    return path.length > 1 ? path.slice(1) : path;
  }
}
