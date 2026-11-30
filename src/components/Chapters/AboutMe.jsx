const AboutMe = ({ isBackSide }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content">
        <div className="page-header">
          <span className="chapter-number">Chapter 1 - Continued</span>
          <h2 className="chapter-title">My Journey</h2>
        </div>

        <div className="section">
          <h3 className="section-title">What Drives Me</h3>
          <p>
            I build reliable, production-ready web applications that solve real
            business problems — from calculation-heavy financial planning tools
            to AI-assisted workflows and automated test suites.
          </p>
          <p>
            With nearly 2 years of fintech experience, I focus on clean
            architecture, root-cause debugging, and shipping features backed by
            automated tests.
          </p>
        </div>

        <div className="section">
          <h3 className="section-title ">How I Work</h3>
          <p>
            I collaborate closely with Product Owners, stakeholders, and
            engineers in Agile/Scrum teams to turn business requirements into
            tested, maintainable software.
          </p>
          <ul className="tech-list">
            <li>End-to-end delivery: UI, REST APIs, database &amp; CI tests</li>
            <li>Root-cause debugging across frontend and backend (240+ issues fixed)</li>
            <li>
              Automated quality gates with Playwright E2E, Vitest, Jest &amp; GitLab CI
            </li>
          </ul>
        </div>

        <div className="section">
          <h3 className="section-title">Core Focus Areas</h3>
          <p>
            I choose pragmatic tools that balance development speed, type safety,
            and long-term maintainability:
          </p>
          <ul className="tech-list">
            <li>Vue 3 / Nuxt 4 &amp; React / Next.js with TypeScript</li>
            <li>Node.js (Express, Hono), REST APIs &amp; RBAC</li>
            <li>PostgreSQL / SQL, Directus CMS &amp; data migration</li>
            <li>Playwright (700+ E2E tests), Vitest, Jest &amp; k6</li>
            <li>AI / LLM integration via LiteLLM (Claude, OpenAI)</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-content">
      <div className="page-header">
        <span className="chapter-number">Chapter 1</span>
        <h2 className="chapter-title">About Me</h2>
      </div>

      <div className="section">
        <div className="profile-intro">
          <div className="profile-avatar">
            <div className="avatar-placeholder">👨‍💻</div>
          </div>
          <div className="profile-text">
            <h3>Hello, I'm</h3>
            <h2 className="name-highlight">Nguyen Tuan Kiet</h2>
            <p className="tagline">Fullstack Developer</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Introduction</h3>
        <p>
          Fullstack Developer based in Ho Chi Minh City with nearly 2 years of
          production experience building fintech and wealth-management platforms
          using Vue 3/Nuxt, TypeScript, Node.js, and PostgreSQL. Available
          immediately.
        </p>
      </div>
      <div className="section">
        <h6 className="section-title">Key Highlights:</h6>
        <ul className="facts-list">
          <li>Vue 3 / Nuxt 4, TypeScript &amp; React / Next.js</li>
          <li>Node.js (Express → Hono), REST APIs &amp; PostgreSQL</li>
          <li>700+ Playwright E2E tests integrated in GitLab CI</li>
          <li>LLM-powered data extraction &amp; report automation (LiteLLM)</li>
          <li>B.Sc. Information Systems (IUH) · TOEIC 915</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutMe;
