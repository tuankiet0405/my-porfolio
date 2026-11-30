import React from "react";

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
    stack: ["Next.js 16", "React 19", "TypeScript", "Auth.js", "Supabase", "zod", "Jest", "Docker"],
    liveUrl: "https://nextjs-app-xi-one.vercel.app/",
    repoUrl: "https://github.com/tuankiet0405/NextjsApp",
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
  },
  {
    id: 4,
    title: "Automated Testing & CI Quality Suite — FIDT",
    role: "Fullstack / QA Automation (2025 – 2026)",
    problem:
      "Calculation-heavy fintech releases and AI-assisted code changes required fast, reliable regression checks before shipping.",
    solution:
      "Authored 700+ Playwright E2E tests alongside Vitest unit tests, integration tests, and k6 load tests; maintained GitLab CI test pipelines and environments.",
    impact:
      "Caught regressions before production and traced/fixed 240+ issues at the root cause across frontend and backend.",
    stack: ["Playwright", "TypeScript", "Vitest", "k6", "GitLab CI/CD", "TDD"],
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

    {(project.liveUrl || project.repoUrl) && (
      <div className="project-links">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo →
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            className="project-link project-link--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source Code →
          </a>
        )}
      </div>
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
          <a
            href="https://github.com/tuankiet0405"
            className="github-link"
            target="_blank"
            rel="noopener noreferrer"
          >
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
