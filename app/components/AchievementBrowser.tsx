import { useEffect, useState, type FormEvent, type KeyboardEvent } from "react";

type AchievementBrowserProps = {
  activeAchievement: number;
  onSelect: (index: number) => void;
  onBack: () => void;
};

const achievements = [
  {
    id: "A-01",
    title: "CodeCircuit Hackathon Finalist",
    year: "2024",
    tags: ["Top 50", "Outlier.ai"],
    description:
      "Selected in the top 50 out of 5,000+ participants at CodeCircuit Hackathon. Developed a Trivia Quiz Web App with interactive features and real-time scoring. Awarded a paid freelance opportunity at Outlier.ai.",
    highlights: [
      "top 50",
      "5,000+ participants",
      "Trivia Quiz Web App",
      "paid freelance opportunity",
    ],
    images: ["/Achievements/Codeciruit%20hackathon%20(finalist)/CodeCircuit.jpg"],
  },
  {
    id: "A-02",
    title: "AI Meme Generator Competition Winner",
    year: "2024",
    tags: ["1st Place", "Epitome 2K24"],
    description:
      "Secured 1st place in AI Meme Generator competition at Epitome-2k24, hosted by AIMIT, St. Aloysius University. Demonstrated creativity and innovation with an AI-powered meme generator.",
    highlights: [
      "1st place",
      "AI Meme Generator competition",
      "creativity and innovation",
      "AI-powered meme generator",
    ],
    images: [
      "/Achievements/AI%20Meme%20Gen%20(winner)/Ai%20meme%20generator.jpg",
      "/Achievements/AI%20Meme%20Gen%20(winner)/ai%20meme%20generator2.jpg",
    ],
  },
  {
    id: "A-03",
    title: "Web Development Workshop Mentor",
    year: "2025",
    tags: ["Mentor", "HTML & CSS"],
    description:
      "Conducted a full-day HTML & CSS workshop for junior developers. Received excellent feedback and strong engagement from participants, helping the next generation of developers.",
    highlights: [
      "full-day HTML & CSS workshop",
      "excellent feedback",
      "strong engagement",
      "next generation of developers",
    ],
    images: [
      "/Achievements/Workshop/The%20workshop.jpg",
      "/Achievements/Workshop/workshop%202.jpg",
    ],
  },
];

function renderDescription(description: string, highlights: string[]) {
  const escapedHighlights = highlights.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const parts = description.split(new RegExp(`(${escapedHighlights.join("|")})`, "gi"));

  return parts.map((part, index) =>
    highlights.some((phrase) => phrase.toLowerCase() === part.toLowerCase())
      ? <strong className="project-description-highlight" key={index}>{part}</strong>
      : part,
  );
}

function achievementSlug(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function achievementAddress(title: string) {
  return `/Achievements/${achievementSlug(title)}`;
}

export function AchievementBrowser({ activeAchievement, onSelect, onBack }: AchievementBrowserProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isEditingPath, setIsEditingPath] = useState(false);
  const [pathInput, setPathInput] = useState("");
  const [pathError, setPathError] = useState("");
  const achievement = achievements[activeAchievement];

  useEffect(() => {
    setCarouselIndex(0);
    setPathInput(achievementAddress(achievement.title));
    setIsEditingPath(false);
    setPathError("");
    if (achievement.images.length < 2) return;

    const timer = window.setInterval(() => {
      setCarouselIndex((index) => (index + 1) % achievement.images.length);
    }, 2500);

    return () => window.clearInterval(timer);
  }, [achievement]);

  const handlePathSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const requestedSlug = pathInput
      .trim()
      .replace(/\\/g, "/")
      .split("/")
      .filter(Boolean)
      .at(-1)
      ?.toLowerCase();
    const matchingIndex = achievements.findIndex(
      (item) => achievementSlug(item.title) === requestedSlug,
    );

    if (matchingIndex < 0) {
      setPathError("Achievement not found");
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
      setPathInput(achievementAddress(achievement.title));
      setPathError("");
    }
  };

  return (
    <div className="project-dashboard achievement-dashboard">
      <nav className="project-dashboard-list" aria-label="Achievements">
        <div
          className={`project-dashboard-breadcrumb ${isEditingPath ? "editing" : ""}`}
          aria-label="Achievement location"
          onDoubleClick={(event) => {
            if (isEditingPath || (event.target as HTMLElement).closest("button")) return;
            setPathInput(achievementAddress(achievement.title));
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
                  setPathInput(achievementAddress(achievement.title));
                  setPathError("");
                }}
                aria-label="Edit achievement path"
                aria-invalid={Boolean(pathError)}
                autoFocus
              />
              {pathError && <span className="project-path-error" role="alert">{pathError}</span>}
            </form>
          ) : (
            <>
              <span className="project-dashboard-path-separator" aria-hidden="true">›</span>
              <span>Achievements</span>
              <span className="project-dashboard-path-separator" aria-hidden="true">›</span>
              <span
                className="project-dashboard-current-path"
                aria-current="page"
                title="Double-click the path to edit"
              >
                {achievement.title}
              </span>
            </>
          )}
        </div>
        {achievements.map((item, index) => (
          <button
            className={`project-dashboard-item ${activeAchievement === index ? "active" : ""}`}
            type="button"
            key={item.id}
            onClick={() => {
              onSelect(index);
              setCarouselIndex(0);
            }}
            aria-pressed={activeAchievement === index}
            aria-label={`Show ${item.title} details`}
          >
            <img
              className="project-dashboard-item-icon"
              src="/Projects/Main_icon.webp"
              alt=""
            />
            <span className="project-dashboard-item-copy">
              <span className="project-dashboard-name">{item.title}</span>
            </span>
          </button>
        ))}
      </nav>
      <section className="project-dashboard-details" aria-live="polite">
        <header className="project-dashboard-heading">
          <h1>{achievement.title}</h1>
          <span className="achievement-dashboard-year">{achievement.year}</span>
        </header>
        <figure className="project-dashboard-preview">
          <img
            src={achievement.images[carouselIndex]}
            alt={`${achievement.title} image ${carouselIndex + 1}`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </figure>
        <div className="project-dashboard-brief">
          <h2>Achievement</h2>
          <p>{renderDescription(achievement.description, achievement.highlights)}</p>
          <span className="project-dashboard-tech-label">Recognition</span>
          <div className="project-dashboard-tags">
            {achievement.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
      </section>
    </div>
  );
}
