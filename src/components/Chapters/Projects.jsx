import React from "react";

/**
 * Projects.component.jsx
 * Client‑ready portfolio projects section (e‑commerce & SaaS focused)
 * - Uses existing classNames (Sass‑friendly, no Tailwind dependency here)
 * - Reframes projects as mini case studies with business context
 * - Keeps `isBackSide` for book / flip layout
 */

const featuredProjects = [
  {
    id: 1,
    title: "Wealth Platform — FIDT",
    role: "Fullstack Developer (04/2025 – 10/2026)",
    problem:
      "Financial advisors spent 3–4 hours preparing client profiles, asset analyses, and planning reports manually.",
    solution:
      "Built CMS-driven dynamic forms (10+ asset classes, 10-year cash-flow simulation), an AI chatbox extracting Excel/voice data via LiteLLM, and helped migrate the legacy Express backend to Hono with RBAC and Excel/PPTX exports.",
    impact:
      "Cut manual report preparation from hours to minutes and backed releases with 700+ Playwright E2E tests in GitLab CI.",
    stack: ["Vue 3", "TypeScript", "Node.js", "Express → Hono", "PostgreSQL", "Directus", "Playwright", "LiteLLM"],
    link: null,
  },
  {
    id: 2,
    title: "The Wild Oasis — Cabin Booking App",
    role: "Fullstack Developer (Personal Project)",
    problem:
      "Needed a production-hardened booking platform with safe server-side pricing, concurrency protection, and role-based administration.",
    solution:
      "Built with Next.js 16, React 19, strict TypeScript, Auth.js v5 (bcrypt + OAuth), zod validation on every server action, server-recomputed pricing, PostgreSQL anti-double-booking constraints, login rate limiting, CSP/HSTS headers, and 72 Jest unit tests.",
    impact:
      "Deployed live on Vercel with full type safety, automated unit tests, and Docker support.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Auth.js", "Supabase", "zod", "Tailwind", "Jest"],
    link: "https://nextjs-app-xi-one.vercel.app/",
  },
];

const moreProjects = [
  {
    id: 3,
    title: "Wealth For Me — Consumer Fintech (FIDT)",
    role: "Fullstack Developer (07/2025 – 10/2026)",
    problem:
      "Retail users needed an accessible self-service financial health check and real-estate affordability advisor.",
    solution:
      "Built the Financial Health Check from kickoff (CMS-configured surveys, personalized scoring, protection-gap analysis, email delivery) and a real-estate advisor with economic-cycle charts synced to CRM and payment.",
    impact:
      "Launched publicly in Vietnam; owned post-release bug fixes, feature analysis, and stakeholder iterations.",
    stack: ["Nuxt 4", "Vue 3", "TypeScript", "Directus", "PostgreSQL", "PrimeVue", "Tailwind", "Playwright"],
    link: null,
  },
  {
    id: 4,
    title: "Mood Tracking Web App",
    role: "Frontend Developer (Personal Project)",
    problem:
      "Users needed a simple way to track emotional patterns without a complex setup.",
    solution:
      "Implemented a clean, mobile‑first UI based on a Figma design, focusing on clarity and daily usage.",
    impact:
      "Lowered interaction friction and made daily mood logging intuitive and fast.",
    stack: ["React.js", "Tailwind CSS", "Figma"],
    link: "https://moodtrackingweb.netlify.app/",
  },
];

const ProjectCard = ({ project, index }) => (
  <article
    className="project-card animate-scale-in"
    style={{ animationDelay: `${index * 0.12}s` }}
  >
    <h3 className="project-title">{project.title}</h3>
    <span className="project-role">{project.role}</span>

    <p className="project-problem">
      <strong>Problem:</strong> {project.problem}
    </p>
    <p className="project-solution">
      <strong>Solution:</strong> {project.solution}
    </p>
    <p className="project-impact">
      <strong>Impact:</strong> {project.impact}
    </p>

    <div className="project-tags">
      {project.stack.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>

    {project.link && (
      <a
        href={project.link}
        className="project-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        View live demo →
      </a>
    )}
  </article>
);

const Projects = ({ isBackSide = false }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content">
        <div className="page-header">
          <span className="chapter-number">Chapter 3 – Continued</span>
          <h2 className="chapter-title">More Case Studies</h2>
        </div>

        <div className="section">
          <div className="projects-grid">
            {moreProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className="section">
          <p className="view-more-text">
            Interested in code quality and implementation details?
          </p>
          <a href="https://github.com/tuankiet0405" className="github-link" target="_blank" rel="noopener noreferrer">
            View GitHub profile →
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-content">
      <div className="page-header">
        <span className="chapter-number">Chapter 3</span>
        <h2 className="chapter-title">Selected Projects</h2>
      </div>

      <div className="section">
        <h3 className="section-title">Production &amp; Personal Work</h3>
        <p className="section-intro">
          Selected fintech production platforms from FIDT and fullstack personal
          projects highlighting architecture, AI automation, and test coverage.
        </p>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
