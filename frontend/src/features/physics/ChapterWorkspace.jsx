import { useParams, useNavigate } from "react-router-dom";
import physicsChapters from "../../data/physicsChapters";
import "./ChapterWorkspace.css";

export default function ChapterWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const chapter = physicsChapters.find(
    (item) => item.id === Number(id)
  );

  if (!chapter) {
    return (
      <div className="chapter-workspace">
        <h2>Chapter not found</h2>
        <button onClick={() => navigate("/")}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="chapter-workspace">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Dashboard
      </button>

      <div className="chapter-hero">
        <span>{chapter.category}</span>
        <h1>{chapter.title}</h1>
        <p>
          Explore this physics chapter through concepts,
          equations, visualizations and interactive simulations.
        </p>
      </div>

      <section className="chapter-content">
        <h2>Core Concepts</h2>

        <div className="concept-grid">
          {chapter.concepts.map((concept, index) => (
            <article className="concept-card" key={index}>
              <span>Concept {index + 1}</span>
              <h3>{concept}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="chapter-content">
        <h2>Simulation Engine</h2>
        <div className="simulation-info">
          <p>
            Engine type: <strong>{chapter.engine}</strong>
          </p>
          <p>Interactive simulation integration is our next milestone.</p>

          <button onClick={() => navigate("/workspace")}>
            Open 3D Workspace →
          </button>
        </div>
      </section>
    </div>
  );
}