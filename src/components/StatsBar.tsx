import { usePathfinding } from "../hooks/usePathfinding";
import { WEIGHT_VALUE } from "../utils/constants";

export function StatsBar() {
  const { stats } = usePathfinding();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 w-full max-w-[68rem] mx-auto px-5 py-2.5 text-xs text-gray-300 border-b border-gray-800">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" />
          Start
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-red-600 inline-block" />
          End
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gray-200 inline-block" />
          Wall
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-amber-600 inline-block" />
          Weight ({WEIGHT_VALUE}x)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-cyan-500 inline-block" />
          Visited
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-green-600 inline-block" />
          Path
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-5 font-mono">
        <div>
          <span className="text-gray-400">Visited: </span>
          <span className="text-white font-semibold">
            {stats ? stats.nodesExplored : "—"}
          </span>
        </div>
        <div>
          <span className="text-gray-400">Steps: </span>
          <span className="text-white font-semibold">
            {stats ? (stats.pathLength > 0 ? stats.pathLength : "No Path") : "—"}
          </span>
        </div>
        <div>
          <span className="text-gray-400">Cost: </span>
          <span className="text-amber-400 font-semibold">
            {stats ? (stats.totalCost > 0 ? stats.totalCost : "—") : "—"}
          </span>
        </div>
        <div>
          <span className="text-gray-400">Compute: </span>
          <span className="text-cyan-400 font-semibold">
            {stats ? `${stats.computeTime.toFixed(2)} ms` : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}