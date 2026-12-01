import { useState } from "react";

import { withBase } from "../../lib/paths";
import { projects, type Project } from "../../data/projects";

import ProjectTOC from "./ProjectTOC";
import ProjectStatus from "./ProjectStatus";

type Props = {
  onInfo: (project: Project) => void;
};

function getStackOffset(index: number) {
  if (index === 0) return "translate-x-0 translate-y-0";
  if (index === 1) return "translate-x-[3px] translate-y-[3px]";
  return "translate-x-[6px] translate-y-[6px]";
}

const COVER_TINT = "from-violet-500/22 via-black/15 to-cyan-400/18";
const COVER_GLOW = "0 0 1.6rem rgba(34,211,238,0.16)";
const COVER_TEXT = "text-white [text-shadow:0_0_10px_rgba(34,211,238,0.18)]";

const ACTIVE_SPOT = "translate-x-[240px] translate-y-0 rotate-[10deg]";

const ACTIVE_SPOT_MOBILE =
  "max-[900px]:translate-x-0 max-[900px]:-translate-y-[18px] max-[900px]:rotate-0 max-[900px]:scale-[1.03]";

export default function ProjectDeck({ onInfo }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);

  function openTOC() {
    setIsOpen(true);
  }

  function clearSelection() {
    setActiveId(null);
  }

  function closeTOC() {
    setIsOpen(false);
    clearSelection();
  }

  function toggleCover() {
    if (isOpen) {
      closeTOC();
    } else {
      openTOC();
    }
  }

  function selectProject(project: Project) {
    setActiveId(project.id);
    onInfo(project);
  }

  return (
    <section className="flex flex-col-reverse items-center gap-6 min-[901px]:flex-row min-[901px]:items-start">
      {/* Categorized table of contents */}
      <ProjectTOC
        projects={projects}
        isOpen={isOpen}
        activeId={activeId}
        onSelect={selectProject}
        onClose={closeTOC}
        onClear={clearSelection}
      />

      {/* Project card deck */}
      <div className="relative h-75 w-50 shrink-0 overflow-visible">
        {projects.map((card, index) => {
          const isActive = isOpen && activeId === card.id;
          const stackOffset = getStackOffset(index);

          return (
            <div
              key={card.id}
              className={`absolute inset-0 rounded-lg border border-white/12 shadow-md transition-transform duration-500 ${card.bg} ${card.origin} ${stackOffset} ${
                isActive
                  ? `z-[40] max-[900px]:z-[60] ${ACTIVE_SPOT} ${ACTIVE_SPOT_MOBILE} shadow-[0_0_1.6rem_rgba(34,211,238,0.22)]`
                  : card.z
              }`}
            >
              <div className="relative flex h-full w-full flex-col items-center justify-between p-4">
                {/* Project title and logo */}
                <div className="flex w-full flex-1 flex-col rounded">
                  <div className="flex flex-col items-center gap-1">
                    <h3 className="text-center text-[11px] font-semibold tracking-wide text-white">
                      {card.title}
                    </h3>

                    <ProjectStatus status={card.status} />
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <img
                      src={withBase(card.logoSrc)}
                      alt={card.logoAlt}
                      className="max-h-28 w-auto object-contain"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                </div>

                {/* External project links */}
                {isActive ? (
                  <div className="flex min-h-6.5 gap-2 pb-1">
                    {card.repoUrl && (
                      <a
                        href={card.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${card.title} repository`}
                        className="rounded border border-white/15 bg-white/8 px-3 py-1 text-xs text-white/90 transition hover:border-white/25 hover:bg-white/14 focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:outline-none"
                        style={{
                          boxShadow: "0 0 0.6rem rgba(34, 211, 238, 0.18)",
                        }}
                      >
                        repo
                      </a>
                    )}

                    {card.liveUrl && (
                      <a
                        href={card.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${card.title} live website`}
                        className="rounded border border-white/15 bg-white/8 px-3 py-1 text-xs text-white/90 transition hover:border-white/25 hover:bg-white/14 focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:outline-none"
                        style={{
                          boxShadow: "0 0 0.6rem rgba(124, 58, 237, 0.18)",
                        }}
                      >
                        live
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="h-6.5" />
                )}
              </div>
            </div>
          );
        })}

        {/* Interactive book cover */}
        <button
          type="button"
          onClick={toggleCover}
          aria-expanded={isOpen}
          aria-label="Toggle project table of contents"
          style={{
            backgroundImage: `url(${withBase("assets/book-cover.png")})`,
            boxShadow: COVER_GLOW,
          }}
          className={`group absolute inset-0 rounded-lg bg-cover bg-center shadow-lg transition-[opacity,filter,box-shadow] duration-300 ${
            isOpen
              ? "opacity-80 max-[900px]:pointer-events-none max-[900px]:z-0 max-[900px]:opacity-25 min-[901px]:z-50 min-[901px]:opacity-95"
              : "z-50 opacity-100"
          } hover:brightness-110`}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${COVER_TINT}`}
          />

          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: COVER_GLOW }}
          />

          <div className="relative flex h-full w-full items-center justify-center">
            <h2
              className={`rounded px-3 py-2 text-sm font-semibold ${COVER_TEXT}`}
            >
              {isOpen ? "Choose a project" : "My Projects"}
            </h2>
          </div>
        </button>
      </div>
    </section>
  );
}
