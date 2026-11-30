import { ThemeProvider } from './context/ThemeContext';
import Book from './components/Book/Book';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <nav className="quick-topbar" aria-label="Quick links">
          <a
            href="/CV_NguyenTuanKiet_Fullstack.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-link topbar-link--primary"
          >
            CV (PDF)
          </a>
          <a
            href="https://github.com/tuankiet0405"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/deri0405/"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-link"
          >
            LinkedIn
          </a>
          <a href="mailto:kiet5454aa@gmail.com" className="topbar-link">
            Email
          </a>
        </nav>
        <ThemeToggle />
        <Book />
      </div>
    </ThemeProvider>
  );
}

export default App;
