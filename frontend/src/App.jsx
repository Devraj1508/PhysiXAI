
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PhysicsWorkspace from "./features/physics/PhysicsWorkspace";
import physicsChapters from "./data/physicsChapters";
import ChapterWorkspace from "./features/physics/ChapterWorkspace";
import "./features/physics/solvers/testKinematics";

console.log("Total chapters:", physicsChapters.length);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workspace" element={<PhysicsWorkspace />} />
        <Route path="/chapter/:id" element={<ChapterWorkspace />} />
      </Routes>
    </BrowserRouter>
  );
}
