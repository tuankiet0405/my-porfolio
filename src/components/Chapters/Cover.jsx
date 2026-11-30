/**
 * Cover - The front cover of the portfolio book
 * Clean HTML/CSS cover aligned with Fullstack Developer profile
 */
const Cover = ({ isBackSide }) => {
  if (isBackSide) {
    return (
      <div className="chapter-content inside-cover">
        <div className="inside-cover-content">
          <p className="edition-text">Fullstack · QA Automation · Fintech</p>
          <div className="inside-decoration">❧</div>
          <p className="copyright-text">
            © 2026 Nguyen Tuan Kiet
            <br />
            Ho Chi Minh City · Available immediately
          </p>
          <div className="inside-quote">
            <p>
              &ldquo;Ship reliable features, verify them with automated tests,
              and fix issues at the root cause.&rdquo;
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cover-content cover-design">
      <span className="cover-badge">Available immediately · HCMC / Remote</span>

      <div className="cover-decoration" />

      <h1 className="cover-title">Nguyen Tuan Kiet</h1>
      <p className="cover-subtitle">Fullstack Developer</p>

      <p className="cover-stack">
        Vue 3 / Nuxt · TypeScript · Node.js · PostgreSQL · Playwright
      </p>

      <div className="cover-decoration" />

      <div className="cover-actions">
        <span className="cover-cta-primary">Open Portfolio →</span>
        <a
          href="/CV_NguyenTuanKiet_Fullstack.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="cover-cta-secondary"
        >
          Download CV (PDF)
        </a>
      </div>

      <div className="cover-year">2026</div>
    </div>
  );
};

export default Cover;
