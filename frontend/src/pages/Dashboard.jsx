import ChapterExplorer from "../components/physics/ChapterExplorer";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const experiments = [
  {
    title: "Projectile Motion",
    category: "Mechanics",
    description: "Explore trajectory, velocity, and gravity.",
    icon: "🎯",
  },
  {
    title: "Newton's Laws",
    category: "Mechanics",
    description: "Understand forces and motion interactively.",
    icon: "⚙️",
  },
  {
    title: "Pendulum Motion",
    category: "Oscillations",
    description: "Study periodic motion and energy transfer.",
    icon: "🔄",
  },
  {
    title: "Electric Fields",
    category: "Electromagnetism",
    description: "Visualize charges and electric field lines.",
    icon: "⚡",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="brand">PhysiX<span>AI</span></h2>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          <button className="nav-item active">▦ Dashboard</button>
          <button className="nav-item">🧪 Experiments</button>
          <button className="nav-item">🧊 3D Workspace</button>
          <button className="nav-item">📈 Analytics</button>
          <button className="nav-item">📚 Learning Library</button>
        </nav>

        <div className="sidebar-bottom">
          <p>Interactive Physics</p>
          <small>Learn · Simulate · Discover</small>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">PHYSICS LEARNING PLATFORM</p>
            <h1>Dashboard</h1>
          </div>

          <div className="profile">
            <div className="avatar">S</div>
            <span>Student</span>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="welcome-label">WELCOME TO PHYSIX AI</p>
            <h2>Physics, beyond the textbook.</h2>
            <p>
              Visualize concepts, explore simulations, and understand
              the science behind everything.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("/workspace")}
            >
              Explore 3D Workspace →
            </button>
          </div>

          <div className="welcome-visual">⚛️</div>
        </section>

        <section className="stats">
          <article className="stat-card">
            <span>Experiments</span>
            <h2>04</h2>
            <small>Available to explore</small>
          </article>

          <article className="stat-card">
            <span>Learning Progress</span>
            <h2>0%</h2>
            <small>Your journey starts here</small>
          </article>

          <article className="stat-card">
            <span>Simulation Engine</span>
            <h2 className="engine-status">Ready</h2>
            <small>Interactive learning</small>
          </article>
        </section>

        <section className="experiments-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DISCOVER</p>
              <h2>Featured Experiments</h2>
            </div>
            <button className="text-button">View all →</button>
          </div>

          <div className="experiment-grid">
            {experiments.map((experiment) => (
              <article className="experiment-card" key={experiment.title}>
                <div className="experiment-icon">{experiment.icon}</div>
                <p className="category">{experiment.category}</p>
                <h3>{experiment.title}</h3>
                <p className="description">{experiment.description}</p>
                <button className="experiment-button">
                  Start Experiment →
                </button>
              </article>
            ))}
          </div>
        </section>
        <ChapterExplorer />
      </main>
    </div>
  );
}
