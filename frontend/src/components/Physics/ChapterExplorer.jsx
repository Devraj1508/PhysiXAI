
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import physicsChapters from "../../data/physicsChapters";
import "./ChapterExplorer.css";

export default function ChapterExplorer() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(physicsChapters.map((chapter) => chapter.category)),
  ];

  const filteredChapters = physicsChapters.filter((chapter) => {
    const matchesSearch = chapter.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || chapter.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="chapter-explorer">
      <div className="chapter-header">
        <div>
          <h2>Explore Physics</h2>
          <p>Discover concepts and interactive simulations.</p>
        </div>

        <span>{filteredChapters.length} Chapters</span>
      </div>

      <input
        className="chapter-search"
        type="text"
        placeholder="Search physics chapters..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="chapter-categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="chapter-grid">
        {filteredChapters.map((chapter) => (
          <article className="chapter-card" key={chapter.id}>
            <span className="chapter-category">
              {chapter.category}
            </span>

            <h3>{chapter.title}</h3>

            <p>{chapter.concepts.slice(0, 3).join(" • ")}</p>

            <button
              onClick={() => navigate(`/chapter/${chapter.id}`)}
            >
              Explore Chapter →
            </button>
          </article>
        ))}
      </div>

      {filteredChapters.length === 0 && (
        <p className="no-chapters">No chapters found.</p>
      )}
    </section>
  );
}
