import { Injectable, inject } from '@angular/core';
import { GridCoord, Point } from '../models/portfolio.models';
import { IsoGridService } from './iso-grid.service';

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
}
