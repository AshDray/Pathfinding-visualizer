import { useRef } from "react";
import { Grid } from "./components/Grid";
import { Nav } from "./components/Nav";
import { StatsBar } from "./components/StatsBar";
import { PathfindingProvider } from "./context/PathfindingContext";
import { SpeedProvider } from "./context/SpeedContext";
import { TileProvider } from "./context/TileContext";

function App() {
  const isVisualizationRunningRef = useRef(false);

  return (
    <PathfindingProvider>
      <TileProvider>
        <SpeedProvider>
          <div className="min-h-screen w-screen flex flex-col bg-[#131416] text-white">
            <Nav isVisualizationRunningRef={isVisualizationRunningRef} />
            <StatsBar />
            <Grid isVisualizationRunningRef={isVisualizationRunningRef} />
          </div>
        </SpeedProvider>
      </TileProvider>
    </PathfindingProvider>
  );
}

export default App;