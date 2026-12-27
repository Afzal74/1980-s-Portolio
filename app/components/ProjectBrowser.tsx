import { useEffect, useState, type FormEvent, type KeyboardEvent } from "react";
import type { Project } from "./types";

type ProjectBrowserProps = {
  projects: Project[];
  activeProject: number;
  onSelect: (index: number) => void;
  onBack: () => void;
};

function renderDescription(project: Project) {
  if (project.descHighlights.length === 0) return project.desc;
  const escapedHighlights = project.descHighlights.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const parts = project.desc.split(new RegExp(`(${escapedHighlights.join("|")})`, "gi"));

  return parts.map((part, index) =>
    project.descHighlights.some((phrase) => phrase.toLowerCase() === part.toLowerCase())
      ? <strong className="project-description-highlight" key={index}>{part}</strong>
      : part,
  );
}

function projectSlug(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function projectAddress(title: string) {
  return `/Projects/${projectSlug(title)}`;
}

export function ProjectBrowser({ projects, activeProject, onSelect, onBack }: ProjectBrowserProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isEditingPath, setIsEditingPath] = useState(false);
  const [pathInput, setPathInput] = useState("");
  const [pathError, setPathError] = useState("");
  const project = projects[activeProject];

  useEffect(() => {
    setCarouselIndex(0);
    setPathInput(projectAddress(project.title));
    setIsEditingPath(false);
    setPathError("");
  }, [activeProject]);

  useEffect(() => {
    if (project.carouselImages.length < 2) return;
    const timer = window.setInterval(() => {
      setCarouselIndex((index) => (index + 1) % project.carouselImages.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [project]);

  const handlePathSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const requestedSlug = pathInput
      .trim()
      .replace(/\\/g, "/")
      .split("/")
      .filter(Boolean)
      .at(-1)
      ?.toLowerCase();
    const matchingIndex = projects.findIndex((item) => projectSlug(item.title) === requestedSlug);

    if (matchingIndex < 0) {
      setPathError("Project not found");
      return;
    }

    onSelect(matchingIndex);
    setCarouselIndex(0);
    setIsEditingPath(false);
    setPathError("");
  };

  const handlePathKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setIsEditingPath(false);
      setPathInput(projectAddress(project.title));
      setPathError("");
    }
  };

  return (
    <div className="project-dashboard">
      <nav className="project-dashboard-list" aria-label="Projects">
        <div
          className={`project-dashboard-breadcrumb ${isEditingPath ? "editing" : ""}`}
          aria-label="Project location"
          onDoubleClick={(event) => {
            if (isEditingPath || (event.target as HTMLElement).closest("button")) return;
            setPathInput(projectAddress(project.title));
            setIsEditingPath(true);
            setPathError("");
          }}
        >
          <button
            className="project-dashboard-computer-button"
            type="button"
            onClick={onBack}
            aria-label="Back to desktop"
            title="Back to desktop"
          >
            <span className="project-dashboard-computer" aria-hidden="true" />
          </button>
          {isEditingPath ? (
            <form className="project-path-form" onSubmit={handlePathSubmit}>
              <input
                className="project-path-input"
                value={pathInput}
                onChange={(event) => {
                  setPathInput(event.target.value);
                  setPathError("");
                }}
                onKeyDown={handlePathKeyDown}
                onFocus={(event) => event.currentTarget.select()}
                onBlur={() => {
                  setIsEditingPath(false);
                  setPathInput(projectAddress(project.title));
                  setPathError("");
                }}
                aria-label="Edit project path"
                aria-invalid={Boolean(pathError)}
                autoFocus
              />
              {pathError && <span className="project-path-error" role="alert">{pathError}</span>}
            </form>
          ) : (
            <>
              <span className="project-dashboard-path-separator" aria-hidden="true">›</span>
              <span>Projects</span>
              <span className="project-dashboard-path-separator" aria-hidden="true">›</span>
              <span className="project-dashboard-current-path" aria-current="page" title="Double-click the path to edit">
                {project.title}
              </span>
            </>
          )}
        </div>
        {projects.map((item, index) => (
          <button
            className={`project-dashboard-item ${activeProject === index ? "active" : ""}`}
            type="button"
            key={item.id}
            onClick={() => {
              onSelect(index);
              setCarouselIndex(0);
            }}
            aria-pressed={activeProject === index}
            aria-label={`Show ${item.title} project details`}
          >
            <img className="project-dashboard-item-icon" src="/Projects/Main_icon.webp" alt="" />
            <span className="project-dashboard-item-copy">
              <span className="project-dashboard-name">{item.title}</span>
            </span>
          </button>
        ))}
      </nav>
      <section className="project-dashboard-details" aria-live="polite">
        <header className="project-dashboard-heading">
          <h1>{project.title}</h1>
        </header>
        <figure className="project-dashboard-preview">
          <img
            src={project.carouselImages[carouselIndex]}
            alt={`${project.title} screenshot ${carouselIndex + 1}`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </figure>
        <div className="project-dashboard-brief">
          <h2>Overview</h2>
          <p>{renderDescription(project)}</p>
          <span className="project-dashboard-tech-label">Tech stack</span>
          <div className="project-dashboard-tags">
            {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              Visit Project <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
