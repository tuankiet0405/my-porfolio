import React from "react";

/**
 * Experience.component.jsx
 * Freelance‑focused experience section
 * - Honest positioning (1 year experience)
 * - Optimized for SaaS / product‑driven clients
 * - Sass‑friendly classNames preserved
 * - Emphasizes impact, responsibility, and growth
 */

const mainExperience = [
  {
    id: 1,
    date: "02/2025 – 10/2026",
    title: "Fullstack Developer",
    company: "FIDT — Wealth Management & Financial Advisory (Ho Chi Minh City)",
    highlights: [
      "Built and maintained production features for an internal wealth-management platform used by hundreds of employees (Vue 3, Nuxt 4, TypeScript, Node.js, PostgreSQL)",
      "Automated AI-assisted report generation via LiteLLM (Claude, OpenAI), cutting 3–4 hours of manual work to minutes",
      "Wrote 700+ Playwright E2E tests integrated into GitLab CI; traced and fixed 240+ issues at the root cause",
      "Helped migrate the legacy Express backend to Hono (v2) with RBAC, financial simulations, data migration, and Excel/PPTX exports",
      "Built React + TypeScript frontends for two internal tools (a Data team file dashboard and a developer documentation portal)",
    ],
    impact:
      "Delivered calculation-heavy fintech workflows, LLM automation, and CI test coverage across both internal and public-facing products.",
  },
];

const education = [
  {
    date: "2020 – 2025",
    title: "B.Sc. Information Systems",
    institution: "Industrial University of Ho Chi Minh City (IUH)",
    description:
      "Focused on information systems, databases, software engineering, and full-stack web development.",
  },
];

const Experience = ({ isBackSide = false }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content">
        <div className="page-header">
          <span className="chapter-number">Chapter 4 – Continued</span>
          <h2 className="chapter-title">Education & Professional Mindset</h2>
        </div>

        <div className="section">
          <h3 className="section-title">Education</h3>
          <div className="timeline">
            {education.map((edu, index) => (
              <div key={index} className="timeline-item">
                <span className="timeline-date">{edu.date}</span>
                <h4 className="timeline-title">{edu.title}</h4>
                <span className="timeline-company">{edu.institution}</span>
                <p className="timeline-description">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">Certifications &amp; Languages</h3>
          <ul className="achievements-list">
            <li>TOEIC 915 (IIG Vietnam, 2024)</li>
            <li>Google Project Management Certificate (Coursera, 2023)</li>
            <li>Available immediately for Fullstack, QA Automation, or BA roles in HCMC / Remote</li>
          </ul>
        </div>

        <div className="section">
          <p className="section-note">
            Experienced in working with real production constraints, complex
            financial business rules, and automated CI quality gates.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-content">
      <div className="page-header">
        <span className="chapter-number">Chapter 4</span>
        <h2 className="chapter-title">Experience</h2>
      </div>

      <div className="section">
        <h3 className="section-title">Professional Experience</h3>
        <div className="timeline">
          {mainExperience.map((exp) => (
            <div key={exp.id} className="timeline-item animate-slide-up">
              <span className="timeline-date">{exp.date}</span>
              <h4 className="timeline-title">{exp.title}</h4>
              <span className="timeline-company">{exp.company}</span>

              <ul className="timeline-highlights">
                {exp.highlights.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <p className="timeline-impact">
                <strong>Impact:</strong> {exp.impact}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Core Strengths</h3>
        <ul className="achievements-list">
          <li>End-to-end delivery across Vue/Nuxt, React/Next.js, Node.js &amp; PostgreSQL</li>
          <li>Strong test automation culture: Playwright E2E, Vitest, Jest &amp; k6 in CI</li>
          <li>Hands-on LLM integration (LiteLLM) and AI-assisted development</li>
          <li>Clear communication with Product Owners, QA, and stakeholders</li>
        </ul>
      </div>
    </div>
  );
};

export default Experience;
