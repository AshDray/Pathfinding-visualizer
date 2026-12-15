import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { isEqual } from "../../../utils/helpers";
import {
  initFunctionCost,
  initHeuristicCost,
} from "../../../utils/heuristics";
import { GridType, TileType } from "../../../utils/types";
import { MinHeap } from "../../dataStructures/MinHeap";

type AStarNode = {
  tile: TileType;
  fCost: number;
  gCost: number;
};

export const aStar = (
  grid: GridType,
  startTile: TileType,
  endTile: TileType
) => {
  const traversedTiles: TileType[] = [];
  const heuristicCost = initHeuristicCost(grid, endTile);
  const functionCost = initFunctionCost();

  const base = grid[startTile.row][startTile.col];
  base.distance = 0;
  const baseFCost = heuristicCost[base.row][base.col];
  functionCost[base.row][base.col] = baseFCost;

  const minHeap = new MinHeap<AStarNode>((a, b) => {
    if (a.fCost === b.fCost) {
      return b.gCost - a.gCost;
    }
    return a.fCost - b.fCost;
  });

  minHeap.push({ tile: base, fCost: baseFCost, gCost: 0 });

  while (!minHeap.isEmpty()) {
    const { tile: currentTile, gCost } = minHeap.pop()!;

    if (currentTile.isWall) continue;
    if (currentTile.isTraversed || gCost > currentTile.distance) continue;

    currentTile.isTraversed = true;
    traversedTiles.push(currentTile);
    if (isEqual(currentTile, endTile)) break;

    const neighbors = getUntraversedNeighbors(grid, currentTile);
    for (let i = 0; i < neighbors.length; i += 1) {
      const neighbor = neighbors[i];
      if (neighbor.isWall) continue;

      const distanceToNeighbor = currentTile.distance + neighbor.weight;
      if (distanceToNeighbor < neighbor.distance) {
        neighbor.distance = distanceToNeighbor;
        neighbor.parent = currentTile;
        const fCost =
          distanceToNeighbor + heuristicCost[neighbor.row][neighbor.col];
        functionCost[neighbor.row][neighbor.col] = fCost;
        minHeap.push({ tile: neighbor, fCost, gCost: distanceToNeighbor });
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