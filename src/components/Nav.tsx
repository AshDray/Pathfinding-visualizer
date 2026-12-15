import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { MutableRefObject, useState } from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useSpeed } from "../hooks/useSpeed";
import { useTile } from "../hooks/useTile";
import {
  MAZES,
  PATHFINDING_ALGORITHMS,
  SPEEDS,
} from "../utils/constants";
import { resetGrid } from "../utils/resetGrid";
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
  } = usePathfinding();
  const { startTile, endTile } = useTile();
  const { speed, setSpeed } = useSpeed();

  const handleGenerateMaze = async (selectedMaze: MazeType) => {
    if (selectedMaze === "NONE") {
      setMaze(selectedMaze);
      resetGrid({ grid, startTile, endTile });
      setGrid(grid.slice());
      setIsGraphVisualized(false);
      return;
    }

    setMaze(selectedMaze);
    setIsDisabled(true);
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

  const handleRunVisualizer = () => {
    if (isGraphVisualized) {
      setIsGraphVisualized(false);
      resetGrid({ grid: grid.slice(), startTile, endTile });
      setGrid(grid.slice());
      return;
    }

    if (isVisualizationRunningRef.current) return;
    setIsGraphVisualized(true);
    // Step 6 will wire runPathfindingAlgorithm & animatePath here
  };

  return (
    <div className="flex items-center justify-center min-h-[4.5rem] border-b shadow-gray-600 sm:px-5 px-0">
      <div className="flex items-center lg:justify-between justify-center w-full sm:w-[52rem]">
        <h1 className="lg:flex hidden w-[40%] text-2xl pl-1">
          Pathfinding Visualizer
        </h1>
        <div className="flex sm:items-end items-center justify-start sm:justify-between sm:flex-row flex-col sm:space-y-0 space-y-3 sm:py-0 py-4 sm:space-x-4">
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