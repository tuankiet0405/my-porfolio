import React from "react";

/**
 * Skills.component.jsx
 * Client-focused skills section for e-commerce & SaaS freelance positioning
 * - Uses existing classNames (Sass-friendly, no Tailwind)
 * - Reframes skills around business impact, not percentages alone
 * - Keeps `isBackSide` for flip / book-style layout
 */

const coreSkills = [
  {
    name: "Vue 3 / Nuxt 4",
    level: 92,
    value: "Production fintech apps, dynamic CMS forms & financial dashboards",
  },
  {
    name: "TypeScript / JavaScript",
    level: 92,
    value: "Strict typing across frontend, backend APIs, and test suites",
  },
  {
    name: "Node.js (Express / Hono)",
    level: 88,
    value: "REST APIs, RBAC, backend migration & Excel/PPTX exports",
  },
  {
    name: "PostgreSQL / Directus",
    level: 85,
    value: "Relational schemas, SQL queries, constraints & data migration",
  },
  {
    name: "React / Next.js",
    level: 78,
    value: "Internal tools at FIDT & full-stack Next.js 16 + Auth.js project",
  },
  {
    name: "Tailwind CSS / PrimeVue",
    level: 88,
    value: "Consistent, responsive UI systems built from Figma specs",
  },
];

const toolSkills = [
  {
    name: "Playwright / Vitest / Jest / k6",
    level: 92,
    value: "700+ E2E tests, unit/integration tests, TDD & load testing",
  },
  {
    name: "GitLab CI/CD & Git",
    level: 88,
    value: "Automated test pipelines, CI environments & clean workflows",
  },
  {
    name: "AI / LLM (LiteLLM)",
    level: 85,
    value: "Claude & OpenAI integration, prompt optimization & data extraction",
  },
  {
    name: "Figma / draw.io / Agile",
    level: 82,
    value: "Process diagrams, feature specs & Scrum collaboration with POs",
  },
];

const SkillItem = ({ skill, index }) => (
  <div
    className="skill-item animate-slide-up"
    style={{ animationDelay: `${index * 0.08}s` }}
  >
    <div className="skill-header">
      <span className="skill-name">{skill.name}</span>
    </div>
    <div className="skill-bar">
      <div className="skill-progress" data-level={skill.level} />
    </div>
    <p className="skill-value">{skill.value}</p>
  </div>
);

const Skills = ({ isBackSide = false }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content">
        <div className="page-header">
          <span className="chapter-number">Chapter 2 – Continued</span>
          <h2 className="chapter-title">Tools, Process & Collaboration</h2>
        </div>

        <div className="section">
          <h3 className="section-title">Development & Delivery Tools</h3>
          <div className="skills-grid">
            {toolSkills.map((skill, index) => (
              <SkillItem key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">
            Engineering &amp; Team Practices
          </h3>
          <div className="soft-skills-list">
            <span className="soft-skill">
              Root-cause debugging
            </span>
            <span className="soft-skill">Agile / Scrum delivery</span>
            <span className="soft-skill">Automated testing mindset</span>
            <span className="soft-skill">AI-assisted development</span>
            <span className="soft-skill">Stakeholder &amp; PO collaboration</span>
          </div>
        </div>

        <div className="section">
          <p className="section-note">
            Combining fullstack development with strong test automation keeps
            releases predictable and reduces production regressions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-content">
      <div className="page-header">
        <span className="chapter-number">Chapter 2</span>
        <h2 className="chapter-title">Skills & Expertise</h2>
      </div>

      <div className="section">
        <h3 className="section-title">Fullstack Engineering</h3>
        <div className="skills-grid">
          {coreSkills.map((skill, index) => (
            <SkillItem key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">What this means for your team</h3>
        <p>
          I build end-to-end web features across frontend, backend APIs, and
          databases — backed by automated tests in CI so teams can ship faster
          with confidence.
        </p>
      </div>
    </div>
  );
};

export default Skills;
