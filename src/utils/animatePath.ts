import {
  EXTENDED_SLEEP_TIME,
  MAX_ROWS,
  PATH_TILE_STYLE,
  SLEEP_TIME,
  SPEEDS,
  TRAVERSED_TILE_STYLE,
} from "./constants";
import { isEqual } from "./helpers";
import { SpeedType, TileType } from "./types";

export const animatePath = (
  traversedTiles: TileType[],
  path: TileType[],
  startTile: TileType,
  endTile: TileType,
  speed: SpeedType
) => {
  const speedValue = SPEEDS.find((s) => s.value === speed)!.value;

  for (let i = 0; i < traversedTiles.length; i++) {
    setTimeout(() => {
      const tile = traversedTiles[i];
      if (!isEqual(tile, startTile) && !isEqual(tile, endTile)) {
        const tileElement = document.getElementById(`${tile.row}-${tile.col}`);
        if (tileElement) {
tileElement.className = `${TRAVERSED_TILE_STYLE} animate-traversed${
  tile.weight > 1 ? " ring-2 ring-inset ring-amber-400" : ""
}`;          if (tile.row === MAX_ROWS - 1) tileElement.classList.add("border-b");
          if (tile.col === 0) tileElement.classList.add("border-l");
        }
      }
    }, SLEEP_TIME * i * speedValue);
  }

  const traversalDuration = SLEEP_TIME * traversedTiles.length * speedValue;

  setTimeout(() => {
    for (let i = 0; i < path.length; i++) {
      setTimeout(() => {
        const tile = path[i];
        if (!isEqual(tile, startTile) && !isEqual(tile, endTile)) {
          const tileElement = document.getElementById(`${tile.row}-${tile.col}`);
          if (tileElement) {
           tileElement.className = `${PATH_TILE_STYLE} animate-path${
  tile.weight > 1 ? " ring-2 ring-inset ring-amber-300" : ""
}`;
            if (tile.row === MAX_ROWS - 1) tileElement.classList.add("border-b");
            if (tile.col === 0) tileElement.classList.add("border-l");
          }
        }
      }, EXTENDED_SLEEP_TIME * i * speedValue);
    }
  }, traversalDuration);

  return (
    traversalDuration + EXTENDED_SLEEP_TIME * path.length * speedValue + 300
  );
};