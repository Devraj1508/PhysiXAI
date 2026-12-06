
import physicsChapters from "../data/physicsChapters";

export function getChapterById(id) {
  return physicsChapters.find((chapter) => chapter.id === Number(id));
}

export function getChaptersByCategory(category) {
  return physicsChapters.filter(
    (chapter) => chapter.category === category
  );
}

export function getAllCategories() {
  return [...new Set(physicsChapters.map((chapter) => chapter.category))];
}

export function searchChapters(query) {
  const normalizedQuery = query.toLowerCase().trim();

  return physicsChapters.filter((chapter) =>
    [
      chapter.title,
      chapter.category,
      ...chapter.concepts,
      ...chapter.recognition,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  );
}
