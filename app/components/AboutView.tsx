import { useEffect, useState, type RefObject } from "react";

type AboutViewProps = {
  characterRef: RefObject<HTMLImageElement | null>;
  headingRef: RefObject<HTMLHeadingElement | null>;
  descriptionRef: RefObject<HTMLParagraphElement | null>;
  eyeOverlayRef: RefObject<SVGSVGElement | null>;
  isCharacterHovered: boolean;
  onCharacterEnter: () => void;
  onCharacterLeave: () => void;
};

const technologies = ["Python", "TypeScript", "Git", "GitHub", "VS Code", "Canva"];
const roles = [
  "Web Developer",
  "AI Engineer",
  "Designer",
  "Forward Deployed Engineer",
  "Full-stack Developer",
];

export function AboutView({
  characterRef,
  headingRef,
  descriptionRef,
  eyeOverlayRef,
  isCharacterHovered,
  onCharacterEnter,
  onCharacterLeave
}: AboutViewProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="profile">
        <div className="about-character-column">
          <div className="character-wrap" onMouseEnter={onCharacterEnter} onMouseLeave={onCharacterLeave}>
            {isCharacterHovered ? (
              <svg ref={eyeOverlayRef} className="character wake-diagram" viewBox="175 109 228 228" aria-label="Awake illustrated character">
                <image href="/assets/wake.webp" x="189" y="123" width="200" height="200" preserveAspectRatio="none" />
                <g className="d2c-eye-group" data-cx="274" data-cy="224" data-r="14" data-pr="5.6" data-boundary="125">
                  <circle cx="274" cy="224" r="14" fill="#fff" stroke="#fff" strokeWidth="2" />
                  <circle className="d2c-pupil" cx="274" cy="224" r="5.6" fill="#000" />
                </g>
                <g className="d2c-eye-group" data-cx="321" data-cy="234" data-r="14" data-pr="5.6" data-boundary="125">
                  <circle cx="321" cy="234" r="14" fill="#fff" stroke="#fff" strokeWidth="2" />
                  <circle className="d2c-pupil" cx="321" cy="234" r="5.6" fill="#000" />
                </g>
              </svg>
            ) : (
              <img
                ref={characterRef}
                className="character sleep-character"
                src="/assets/sleep.webp"
                alt="Sleeping illustrated character"
                width={350}
                height={326}
                fetchPriority="high"
                decoding="async"
              />
            )}
          </div>
          <div className="about-role" aria-label="Role">
            <span className="about-role-text" key={roles[roleIndex]}>
              {roles[roleIndex]}
            </span>
          </div>
        </div>
        <div className="profile-copy">
          <h1 ref={headingRef}>AFZAL BASHEER</h1>
          <p ref={descriptionRef} className="about-bio">
            <strong>Full-stack developer</strong> (he/him) based in India. I craft interactive experiences that are functional and delightful. Experienced at <strong>Anvelos Softwares</strong>
          </p>
          <nav className="about-social-links" aria-label="Social links">
            <a href="https://www.linkedin.com/in/afzal-basheer-127878264/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 9h3.1v10H5.2V9Zm1.55-4.1a1.8 1.8 0 1 1-.02 3.6 1.8 1.8 0 0 1 .02-3.6ZM10.3 9h3v1.37h.04c.42-.8 1.44-1.64 2.96-1.64 3.16 0 3.75 2.08 3.75 4.78V19h-3.12v-4.87c0-1.16-.02-2.66-1.62-2.66-1.63 0-1.88 1.27-1.88 2.57V19H10.3V9Z" />
              </svg>
            </a>
            <a href="https://github.com/Afzal74" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.77 10.77 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
              </svg>
            </a>
            <a href="https://leetcode.com/u/appuafzal777/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode" data-icon="leetcode">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
              </svg>
            </a>
            <a href="mailto:appuafzal777@gmail.com" aria-label="Email Afzal" title="Email" data-icon="email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a href="/Afzal%20Basheer.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open resume" title="Resume" data-icon="resume">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
      <div className="tech-showcase" aria-label="Technology stack">
        <div className="marquee-track">
          {[...technologies, ...technologies].map((technology, index) => (
            <span className="marquee-logo" key={`${technology}-${index}`}>{technology}</span>
          ))}
        </div>
      </div>
    </>
  );
}
