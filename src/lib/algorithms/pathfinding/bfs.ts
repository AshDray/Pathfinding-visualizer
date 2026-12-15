import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { isEqual, isInQueue } from "../../../utils/helpers";
import { GridType, TileType } from "../../../utils/types";

export const bfs = (grid: GridType, startTile: TileType, endTile: TileType) => {
  const traversedTiles: TileType[] = [];
  const base = grid[startTile.row][startTile.col];
  base.distance = 0;
  base.isTraversed = true;
  const unTraversed = [base];

  while (unTraversed.length) {
    const tile = unTraversed.shift() as TileType;
    if (tile.isWall) continue;
    if (tile.distance === Infinity) break;
    tile.isTraversed = true;
    traversedTiles.push(tile);
    if (isEqual(tile, endTile)) break;

    const neighbors = getUntraversedNeighbors(grid, tile);
    for (let i = 0; i < neighbors.length; i += 1) {
      if (!neighbors[i].isWall && !isInQueue(neighbors[i], unTraversed)) {
        const neighbor = neighbors[i];
        neighbor.distance = tile.distance + 1;
        neighbor.parent = tile;
        unTraversed.push(neighbor);
      }
    }
  }

  const path: TileType[] = [];
  let tile: TileType | null = grid[endTile.row][endTile.col];
  if (tile.parent !== null) {
    while (tile !== null) {
      tile.isPath = true;
      path.unshift(tile);
      tile = tile.parent;
    }
  }

  return { traversedTiles, path };
};