import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { isEqual } from "../../../utils/helpers";
import { GridType, TileType } from "../../../utils/types";
import { MinHeap } from "../../dataStructures/MinHeap";

type HeapNode = {
  tile: TileType;
  distance: number;
};

export const dijkstra = (
  grid: GridType,
  startTile: TileType,
  endTile: TileType
) => {
  const traversedTiles: TileType[] = [];
  const base = grid[startTile.row][startTile.col];
  base.distance = 0;

  const minHeap = new MinHeap<HeapNode>((a, b) => a.distance - b.distance);
  minHeap.push({ tile: base, distance: 0 });

  while (!minHeap.isEmpty()) {
    const { tile: currentTile, distance } = minHeap.pop()!;

    if (currentTile.isWall) continue;
    if (currentTile.isTraversed || distance > currentTile.distance) continue;

    currentTile.isTraversed = true;
    traversedTiles.push(currentTile);
    if (isEqual(currentTile, endTile)) break;

    const neighbors = getUntraversedNeighbors(grid, currentTile);
    for (let i = 0; i < neighbors.length; i += 1) {
      const neighbor = neighbors[i];
      if (neighbor.isWall) continue;

      const newDistance = currentTile.distance + neighbor.weight;
      if (newDistance < neighbor.distance) {
        neighbor.distance = newDistance;
        neighbor.parent = currentTile;
        minHeap.push({ tile: neighbor, distance: newDistance });
      }
    }
  }

  const path: TileType[] = [];
  let current: TileType | null = grid[endTile.row][endTile.col];
  if (current.parent !== null) {
    while (current !== null) {
      current.isPath = true;
      path.unshift(current);
      current = current.parent;
    }
  }

  return { traversedTiles, path };
};