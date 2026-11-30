import React from "react";

const productionGroups = [
  {
    category: "Frontend",
    badge: "Production · FIDT",
    items: ["Vue 3", "Nuxt 4", "TypeScript", "JavaScript", "PrimeVue", "Tailwind CSS", "HTML / CSS"],
    detail: "Built advisor workspaces, dynamic CMS forms, financial charts, and consumer fintech pages.",
  },
  {
    category: "Backend & Data",
    badge: "Production · FIDT",
    items: ["Node.js", "Express", "Hono", "REST APIs", "RBAC", "PostgreSQL / SQL", "Directus CMS"],
    detail: "Helped migrate legacy Express APIs to Hono (v2), handled data migration, and built Excel/PPTX exports.",
  },
  {
    category: "Testing & CI/CD",
    badge: "Production · FIDT",
    items: ["Playwright (700+ E2E)", "Vitest", "Integration Testing", "TDD", "k6 Load Testing", "GitLab CI/CD"],
    detail: "Integrated automated test pipelines in GitLab CI; traced and fixed 240+ bugs at the root cause.",
  },
  {
    category: "AI / LLM",
    badge: "Production · FIDT",
    items: ["LiteLLM (Claude, OpenAI)", "Prompt Engineering", "Long-Text Processing", "AI-Assisted Dev"],
    detail: "Shipped AI data extraction from Excel/voice and automated report generation (hours → minutes).",
  },
];

const workingKnowledgeGroups = [
  {
    category: "React & Next.js",
    badge: "Internal Tools & Personal",
    items: ["React + TypeScript", "Next.js 16", "React 19", "Auth.js v5", "zod", "Redux Toolkit", "Jest (72 tests)", "Docker"],
    detail: "Built two React + TS internal tools at FIDT; shipped The Wild Oasis with strict TS, zod, and Jest.",
  },
  {
    category: "Tools & Delivery",
    badge: "Daily Workflow",
    items: ["Git", "Figma", "draw.io", "Agile / Scrum", "Feature Specs", "Process Diagrams"],
    detail: "Collaborated directly with POs and stakeholders to discuss user stories and validate releases.",
  },
];

const SkillGroupCard = ({ group }) => (
  <div className="skill-group">
    <div className="skill-group-header">
      <h4 className="skill-group-title">{group.category}</h4>
      <span className="skill-group-badge">{group.badge}</span>
    </div>
    <div className="skill-tags">
      {group.items.map((item) => (
        <span key={item} className="skill-tag">
          {item}
        </span>
      ))}
    </div>
    <p className="skill-group-detail">{group.detail}</p>
  </div>
);

const Skills = ({ isBackSide = false }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content">
        <div className="page-header">
          <span className="chapter-number">Chapter 2 – Continued</span>
          <h2 className="chapter-title">React, Tools &amp; Practices</h2>
        </div>

        <div className="section">
          <div className="skill-groups">
            {workingKnowledgeGroups.map((group) => (
              <SkillGroupCard key={group.category} group={group} />
            ))}
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">Engineering &amp; Team Practices</h3>
          <div className="soft-skills-list">
            <span className="soft-skill">Root-cause debugging</span>
            <span className="soft-skill">Automated CI quality gates</span>
            <span className="soft-skill">Agile / Scrum delivery</span>
            <span className="soft-skill">AI-assisted development</span>
            <span className="soft-skill">PO &amp; stakeholder collaboration</span>
          </div>
        </div>

        <div className="section">
          <p className="section-note">
            Combining fullstack development with strong test automation keeps
            releases predictable and minimizes production regressions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-content">
      <div className="page-header">
        <span className="chapter-number">Chapter 2</span>
        <h2 className="chapter-title">Technical Skills</h2>
      </div>

      <div className="section">
        <h3 className="section-title">Production Stack</h3>
        <div className="skill-groups">
          {productionGroups.map((group) => (
            <SkillGroupCard key={group.category} group={group} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
