import { useState } from "react";

import type { Project, ProjectCategory } from "../../data/projects";

type Props = {
  projects: readonly Project[];
  isOpen: boolean;
  activeId: number | null;
  onSelect: (project: Project) => void;
  onClose: () => void;
  onClear: () => void;
};

type CategoryConfig = {
  id: ProjectCategory;
  label: string;
};

/**
 * Defines the display order and labels of project categories.
 */
const CATEGORIES: readonly CategoryConfig[] = [
  { id: "client", label: "Client Projects" },
  { id: "personal", label: "Personal Projects" },
  { id: "school", label: "School Projects" },
];

/**
 * Returns the visual styling for individual project buttons.
 */
function getProjectButtonClasses(selected: boolean) {
  const base =
    "w-full rounded border px-3 py-2 text-left text-sm transition " +
    "focus-visible:outline-none focus-visible:ring-2 " +
    "focus-visible:ring-cyan-300/70";

  if (selected) {
    return (
      base +
      " border-white/25 bg-white/10 text-white" +
      " shadow-[0_0_1.0rem_rgba(34,211,238,0.18)]"
    );
  }

  return (
    base +
    " border-white/12 bg-white/5 text-white/85" +
    " hover:bg-white/8 hover:border-white/18"
  );
}

/**
 * Categorized and expandable project navigation.
 * Project selection is managed by the parent component.
 */
export default function ProjectTOC({
  projects,
  isOpen,
  activeId,
  onSelect,
  onClose,
  onClear,
}: Props) {
  const [expandedCategories, setExpandedCategories] = useState<
    ProjectCategory[]
  >([]);

  /**
   * Toggles a category without affecting other expanded categories.
   */
  function toggleCategory(category: ProjectCategory) {
    setExpandedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category],
    );
  }

  return (
    <nav
      aria-label="Project table of contents"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`w-[min(520px,92vw)] rounded-md border border-white/12 bg-zinc-950/85 p-3 shadow-lg transition-all duration-500 min-[901px]:w-[260px] ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
      style={{
        boxShadow: isOpen ? "0 0 1.6rem rgba(34,211,238,0.16)" : undefined,
      }}
    >
      {/* TOC header */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-white">Table of Contents</h3>

        <button
          type="button"
          onClick={onClose}
          className="rounded border border-white/15 bg-white/8 px-2 py-1 text-xs text-white/80 transition hover:bg-white/12"
        >
          Close ✕
        </button>
      </div>

      {/* Project categories */}
      <div className="thin-scroll h-[210px] overflow-auto pr-1">
        <ul className="space-y-2">
          {CATEGORIES.map((category) => {
            const categoryProjects = projects.filter(
              (project) => project.category === category.id,
            );

            // Do not display categories without projects.
            if (categoryProjects.length === 0) return null;

            const isExpanded = expandedCategories.includes(category.id);

            const containsActiveProject = categoryProjects.some(
              (project) => project.id === activeId,
            );

            const panelId = `project-category-${category.id}`;

            return (
              <li
                key={category.id}
                className="rounded-md border border-white/12 bg-white/5"
              >
                {/* Category toggle */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-3 text-left text-sm font-semibold transition hover:bg-white/8 focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:outline-none ${
                    containsActiveProject ? "text-cyan-300" : "text-white/85"
                  }`}
                >
                  <span>{category.label}</span>

                  <span className="flex items-center gap-2">
                    {/* Project count */}
                    <span className="text-xs font-normal text-white/45">
                      {categoryProjects.length}
                    </span>

                    {/* Expand/collapse indicator */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </button>

                {/* Projects within the category */}
                <div id={panelId} hidden={!isExpanded}>
                  <ul className="space-y-2 px-2 pb-2">
                    {categoryProjects.map((project) => {
                      const selected = project.id === activeId;

                      return (
                        <li key={project.id}>
                          <button
                            type="button"
                            onClick={() => onSelect(project)}
                            aria-pressed={selected}
                            className={getProjectButtonClasses(selected)}
                          >
                            {project.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* TOC footer */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-xs text-white/60">
          {activeId !== null
            ? "Selected project is shown on the deck."
            : "Expand a category to explore projects."}
        </p>

        <button
          type="button"
          onClick={onClear}
          disabled={activeId === null}
          className="rounded border border-white/12 bg-white/6 px-2 py-1 text-xs text-white/75 transition hover:bg-white/10 disabled:cursor-default disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </nav>
  );
}
