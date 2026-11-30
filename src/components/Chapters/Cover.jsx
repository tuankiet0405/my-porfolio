/**
 * Cover - The front cover of the portfolio book
 * Clean HTML/CSS + crisp inline SVG circuit art & code emblem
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
      {/* Decorative circuit-board lines (top-right & bottom-left) */}
      <svg
        className="cover-circuit cover-circuit--tr"
        viewBox="0 0 220 260"
        fill="none"
        aria-hidden="true"
      >
        <path d="M180 0 V70 L140 110 V180 L110 210" stroke="currentColor" strokeWidth="1.5" />
        <path d="M210 0 V115 L175 150 V235" stroke="currentColor" strokeWidth="1.2" />
        <path d="M145 0 V45 L115 75 V130" stroke="currentColor" strokeWidth="1" />
        <circle cx="110" cy="210" r="3.5" fill="currentColor" />
        <circle cx="175" cy="235" r="3" fill="currentColor" />
        <circle cx="115" cy="130" r="2.5" fill="currentColor" />
        <circle cx="140" cy="110" r="2.5" fill="currentColor" />
      </svg>

      <svg
        className="cover-circuit cover-circuit--bl"
        viewBox="0 0 220 260"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 260 V185 L80 145 V85 L105 60" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 260 V140 L52 102 V30" stroke="currentColor" strokeWidth="1.2" />
        <path d="M72 260 V210 L102 180 V125" stroke="currentColor" strokeWidth="1" />
        <circle cx="105" cy="60" r="3.5" fill="currentColor" />
        <circle cx="52" cy="30" r="3" fill="currentColor" />
        <circle cx="102" cy="125" r="2.5" fill="currentColor" />
      </svg>

      <div className="cover-inner-frame" aria-hidden="true" />

      <div className="cover-body">
        <span className="cover-badge">Available immediately · HCMC / Remote</span>

        <h1 className="cover-title">PORTFOLIO</h1>
        <p className="cover-subtitle">Fullstack Developer</p>

        {/* Glowing code-window emblem */}
        <div className="cover-emblem" aria-hidden="true">
          <svg viewBox="0 0 88 66" fill="none">
            <rect
              x="2"
              y="2"
              width="84"
              height="62"
              rx="8"
              stroke="url(#emblemGrad)"
              strokeWidth="2.5"
            />
            <line
              x1="2"
              y1="17"
              x2="86"
              y2="17"
              stroke="url(#emblemGrad)"
              strokeWidth="2"
            />
            <circle cx="13" cy="9.5" r="2.2" fill="#64ffda" />
            <circle cx="22" cy="9.5" r="2.2" fill="#4cc9f0" />
            <circle cx="31" cy="9.5" r="2.2" fill="#8892b0" />
            <path
              d="M32 32 L21 41 L32 50"
              stroke="url(#emblemGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M56 32 L67 41 L56 50"
              stroke="url(#emblemGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="48"
              y1="29"
              x2="40"
              y2="53"
              stroke="url(#emblemGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="emblemGrad" x1="0" y1="0" x2="88" y2="66">
                <stop offset="0%" stopColor="#64ffda" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <p className="cover-author-name">By Nguyen Tuan Kiet</p>

        <p className="cover-stack">
          Vue 3 / Nuxt · TypeScript · Node.js · PostgreSQL · Playwright
        </p>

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
      </div>

      <div className="cover-year">2026</div>
    </div>
  );
};

export default Cover;
