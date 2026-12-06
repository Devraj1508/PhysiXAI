
import { useState } from "react";
import PhysicsScene from "./PhysicsScene";
import "./PhysicsWorkspace.css";

export default function PhysicsWorkspace() {
  const [running, setRunning] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  function resetSimulation() {
    setRunning(false);
    setResetKey((previous) => previous + 1);
  }

  return (
    <div className="workspace">
      <header className="workspace-header">
        <div>
          <p className="workspace-label">PHYSIX AI / LAB</p>
          <h1>Gravity Simulation</h1>
        </div>

        <div className="simulation-actions">
          <button
            className="simulation-button"
            onClick={() => setRunning((previous) => !previous)}
          >
            {running ? "Pause" : "Start"}
          </button>

          <button className="reset-button" onClick={resetSimulation}>
            Reset
          </button>
        </div>
      </header>

      <div className="workspace-layout">
        <section className="scene-panel">
          <div className="scene-toolbar">
            <span>Real Physics Engine</span>
            <span className="scene-status">
              {running ? "Running" : "Paused"}
            </span>
          </div>

          <PhysicsScene running={running} resetKey={resetKey} />
        </section>

        <aside className="physics-panel">
          <h2>Simulation Controls</h2>

          <label>Experiment</label>
          <p>Free Fall</p>

          <label>Gravity</label>
          <p>9.81 m/s²</p>

          <label>Initial Height</label>
          <p>4 meters</p>

          <label>Status</label>
          <p>{running ? "Simulation Running" : "Simulation Paused"}</p>

          <div className="physics-note">
            The sphere falls under Earth's gravitational acceleration
            and collides with the ground using Rapier physics.
          </div>
        </aside>
      </div>
    </div>
  );
}
