import { MutableRefObject, useState } from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useSpeed } from "../hooks/useSpeed";
import { useTile } from "../hooks/useTile";
import { animatePath } from "../utils/animatePath";
import { clearPath } from "../utils/clearPath";
import {
  MAZES,
  PATHFINDING_ALGORITHMS,
  SPEEDS,
  WEIGHT_VALUE,
} from "../utils/constants";
import { resetGrid } from "../utils/resetGrid";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { runPathfindingAlgorithm } from "../utils/runPathfindingAlgorithm";
import { AlgorithmType, MazeType, SpeedType } from "../utils/types";
import { PlayButton } from "./PlayButton";
import { Select } from "./Select";

export function Nav({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: MutableRefObject<boolean>;
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const {
    maze,
    setMaze,
    grid,
    setGrid,
    isGraphVisualized,
    setIsGraphVisualized,
    algorithm,
    setAlgorithm,
    drawMode,
    setDrawMode,
    setStats,
  } = usePathfinding();
  const { startTile, endTile } = useTile();
  const { speed, setSpeed } = useSpeed();

  const handleGenerateMaze = async (selectedMaze: MazeType) => {
    if (selectedMaze === "NONE") {
      setMaze(selectedMaze);
      resetGrid({ grid, startTile, endTile });
      setGrid(grid.slice());
      setIsGraphVisualized(false);
      setStats(null);
      return;
    }

    setMaze(selectedMaze);
    setIsDisabled(true);
    setStats(null);
    isVisualizationRunningRef.current = true;
    resetGrid({ grid, startTile, endTile });

    await runMazeAlgorithm({
      maze: selectedMaze,
      grid,
      startTile,
      endTile,
      speed,
    });

    setGrid(grid.slice());
    setIsGraphVisualized(false);
    setIsDisabled(false);
    isVisualizationRunningRef.current = false;
  };

  const handleClearPath = () => {
    if (isVisualizationRunningRef.current) return;
    clearPath({ grid, startTile, endTile });
    setGrid(grid.slice());
    setIsGraphVisualized(false);
    setStats(null);
  };

  const handleClearBoard = () => {
    if (isVisualizationRunningRef.current) return;
    resetGrid({ grid, startTile, endTile });
    setGrid(grid.slice());
    setMaze("NONE");
    setIsGraphVisualized(false);
    setStats(null);
  };

  const handleRunVisualizer = () => {
    if (isGraphVisualized) {
      handleClearPath();
      return;
    }

    if (isVisualizationRunningRef.current) return;

    clearPath({ grid, startTile, endTile });

    const startTime = performance.now();
    const { traversedTiles, path } = runPathfindingAlgorithm({
      algorithm,
      grid,
      startTile,
      endTile,
    });
    const computeTime = performance.now() - startTime;

    const pathLength = path.length > 0 ? path.length - 1 : 0;
    const totalCost =
      path.length > 0
        ? path.slice(1).reduce((sum, tile) => sum + tile.weight, 0)
        : 0;

    setIsDisabled(true);
    isVisualizationRunningRef.current = true;

    const totalAnimationTime = animatePath(
      traversedTiles,
      path,
      startTile,
      endTile,
      speed
    );

    setTimeout(() => {
      setGrid(grid.slice());
      setStats({
        nodesExplored: traversedTiles.length,
        pathLength,
        totalCost,
        computeTime,
      });
      setIsGraphVisualized(true);
      setIsDisabled(false);
      isVisualizationRunningRef.current = false;
    }, totalAnimationTime);
  };

  return (
    <div className="flex items-center justify-center min-h-[4.5rem] border-b border-gray-700 sm:px-5 px-2">
      <div className="flex items-center lg:justify-between justify-center w-full max-w-[68rem] gap-4">
        <h1 className="lg:flex hidden text-2xl font-semibold tracking-tight whitespace-nowrap">
          Pathfinding Visualizer
        </h1>
        <div className="flex flex-wrap sm:items-end items-center justify-center sm:justify-end gap-3 sm:py-0 py-3">
          <Select
            label="Maze"
            value={maze}
            options={MAZES}
            isDisabled={isDisabled}
            onChange={(e) => {
              handleGenerateMaze(e.target.value as MazeType);
            }}
          />
          <Select
            label="Graph"
            value={algorithm}
            isDisabled={isDisabled}
            options={PATHFINDING_ALGORITHMS}
            onChange={(e) => {
              setAlgorithm(e.target.value as AlgorithmType);
            }}
          />
          <Select
            label="Speed"
            value={speed}
            options={SPEEDS}
            isDisabled={isDisabled}
            onChange={(e) => {
              setSpeed(parseFloat(e.target.value) as SpeedType);
            }}
          />

          <div className="flex flex-col items-start gap-1">
            <span className="text-xs text-gray-300 ml-1">Brush</span>
            <button
              disabled={isDisabled}
              onClick={() =>
                setDrawMode(drawMode === "WALL" ? "WEIGHT" : "WALL")
              }
              className={`px-3 py-2 rounded-md text-sm font-medium transition ease-in disabled:opacity-50 ${
                drawMode === "WEIGHT"
                  ? "bg-amber-600 hover:bg-amber-700 text-white"
                  : "bg-gray-700 hover:bg-gray-600 text-gray-100"
              }`}
            >
              {drawMode === "WEIGHT" ? `Weight (${WEIGHT_VALUE}x)` : "Wall"}
            </button>
          </div>

          <button
            disabled={isDisabled}
            onClick={handleClearPath}
            className="px-3 py-2 rounded-md text-sm bg-gray-700 hover:bg-gray-600 text-gray-100 transition ease-in disabled:opacity-50"
          >
            Clear Path
          </button>

          <button
            disabled={isDisabled}
            onClick={handleClearBoard}
            className="px-3 py-2 rounded-md text-sm bg-red-900/70 hover:bg-red-800 text-red-100 transition ease-in disabled:opacity-50"
          >
            Clear Board
          </button>

          <PlayButton
            isDisabled={isDisabled}
            isGraphVisualized={isGraphVisualized}
            handleRunVisualizer={handleRunVisualizer}
          />
        </div>
      </div>
    </div>
  );
}