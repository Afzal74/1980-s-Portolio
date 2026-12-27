export type Project = {
  id: string;
  title: string;
  tech: string[];
  desc: string;
  descHighlights: string[];
  carouselImages: string[];
  link?: string;
};

export type ActiveSection = "about" | "achievements" | "projects" | "terminal" | "flappy" | "music" | "contact" | "rating";
