# Pathfinding & Maze Visualizer

An interactive 39×49 (1,911-node) graph algorithm visualizer built with **React, TypeScript, Tailwind CSS, and Vite**. Draw walls or weighted terrain, generate animated mazes, and benchmark classic pathfinding algorithms side-by-side with live compute telemetry.

🔗 **[Live Demo](https://pathfinding-visualizer-sand.vercel.app)**

---

## Key Features

* **4 Pathfinding Algorithms:** Compare **Breadth-First Search (BFS)**, **Depth-First Search (DFS)**, **Dijkstra's Algorithm**, and **A\* Search** (Manhattan distance heuristic).
* **2 Animated Maze Generators:** Generate perfect, guaranteed-solvable mazes using **Binary Tree** (subtractive wall carving) and **Recursive Division** (additive divide-and-conquer).
* **Weighted Terrain Brush (5x Cost):** Toggle between **Wall** and **Weight (5x)** drawing modes to visually prove why Dijkstra and A\* route around expensive terrain while unweighted BFS plows straight through.
* **Live Stats & Benchmarking Bar:** Measures **Visited Nodes**, **Path Steps**, **Total Path Cost**, and pure **Compute Time (`ms`)** via `performance.now()`, decoupled from animation delays.
* **Clear Path vs. Clear Board:** Preserve your maze or weighted terrain with **Clear Path** to run multiple algorithms back-to-back on the exact same board.
* **Adjustable Playback Speed:** Switch between Slow, Medium, and Fast visualization speeds.

---

## Algorithm Comparison

| Algorithm | Weighted? | Guarantees Shortest Path? | Time Complexity (Implemented) | Space Complexity |
| :--- | :---: | :---: | :--- | :--- |
| **BFS** | No | Yes (unweighted) | `O(V + E)`* | `O(V)` |
| **DFS** | No | No | `O(V + E)`* | `O(V)` |
| **Dijkstra** | Yes | Yes | `O((V + E) log V)` | `O(V)` |
| **A\* Search** | Yes | Yes (admissible heuristic) | `O((V + E) log V)` | `O(V)` |

*\*Dijkstra and A\* use a custom generic `MinHeap<T>` with lazy deletion instead of `Array.prototype.sort()`, reducing priority queue overhead from `O(V² log V)` to `O((V + E) log V)`.*

---

## Engineering Highlights

* **Custom Generic `MinHeap<T>` (`src/lib/dataStructures/MinHeap.ts`):** Implements binary heap `bubbleUp` / `bubbleDown` with a custom comparator and lazy deletion in `dijkstra.ts` and `aStar.ts` to skip stale entries cleanly in `O(log V)` without an index map.
* **60 FPS Animation Without Re-Render Storms (`src/utils/animatePath.ts`):** Updating React state 1,500+ times across a 1,911-cell grid triggers millions of Virtual DOM reconciliations. The visualizer runs graph compute synchronously in memory, locks user input via `useRef` (`isVisualizationRunningRef`), animates tiles via direct DOM class mutations (`document.getElementById`), and reconciles React state once playback finishes.
* **Odd-Dimension Parity Math (`39 × 49`):** Even rows/columns are reserved for walls and borders while odd indices hold corridors, ensuring both Binary Tree and Recursive Division generate symmetric outer frames and never seal off passages.
* **Scoped Context Architecture:** Splits global state across `PathfindingContext`, `TileContext`, and `SpeedContext` with typed custom hooks (`usePathfinding`, `useTile`, `useSpeed`).

---

## Tech Stack

* **Frontend:** React, TypeScript
* **Styling:** Tailwind CSS, `tailwind-merge`, `react-icons`
* **Build & Deployment:** Vite, Vercel

---

## Project Structure

```text
src/
├── components/           # Grid, Tile, Nav, Select, PlayButton, StatsBar
├── context/              # PathfindingContext, TileContext, SpeedContext
├── hooks/                # Custom typed context hooks
├── lib/
│   ├── algorithms/
│   │   ├── maze/         # binaryTree, recursiveDivision, horizontal/verticalDivision
│   │   └── pathfinding/  # bfs, dfs, dijkstra, aStar
│   └── dataStructures/   # Generic MinHeap<T> priority queue
└── utils/                # Grid builders, heuristics, DOM animator, reset helpers
```

---

## Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/AshDray/Pathfinding-visualizer.git](https://github.com/AshDray/Pathfinding-visualizer.git)
cd Pathfinding-visualizer

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

---

## Try This Comparison Demo

1. Select **Brush → Weight (5x)** and paint a thick amber barrier between the green Start tile and red End tile.
2. Run **Breadth First Search** and note the high **Cost** in the stats bar.
3. Click **Clear Path** (your weights stay intact), switch to **A-Star**, and press **Play** to watch it route around the heavy terrain with fewer visited nodes and a lower total cost.
