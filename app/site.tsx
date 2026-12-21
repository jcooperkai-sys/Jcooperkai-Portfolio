import { icons, type IconName } from "./icons";
import { Logo } from "./logo";

export const EMAIL = "jcooperkai@gmail.com";
export const PHOTOS_URL = "https://photos.jcooperkai.com/";

function BrandIcon({ name }: { name: IconName }) {
  const icon = icons[name];
  return (
    <svg className="icon" viewBox={icon.viewBox} aria-hidden="true" focusable="false">
      <path d={icon.d} />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        d="M4 7h3.2l1.5-2.4A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.3.6L16.8 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM12 9a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM12 11a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5zM18 9.2h1.8v1.4H18z"
      />
    </svg>
  );
}

export function Site({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <header className="head">
        <a className="logo" href="/" aria-label="Cooper Eckert, home">
          <Logo />
        </a>
        <nav aria-label="Site">
          <ul className="nav">
            <li><a href="/blog">Blog</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href={`mailto:${EMAIL}`}>Contact</a></li>
          </ul>
          <ul className="nav nav-icons">
            <li>
              <a href="https://github.com/jcooperkai-sys" rel="me noopener noreferrer" aria-label="GitHub">
                <BrandIcon name="github" />
              </a>
            </li>
            <li>
              <a href="https://x.com/jcooperkai" rel="me noopener noreferrer" aria-label="X">
                <BrandIcon name="x-twitter" />
              </a>
            </li>
            <li>
              <a href={PHOTOS_URL} rel="noopener noreferrer" aria-label="Photography">
                <CameraIcon />
              </a>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <p>&copy; 2026 Cooper Eckert. Florida, USA.</p>
        <p>
          <a href="/privacy">Privacy &amp; local files</a>
          <a href="/security-policy">Responsible disclosure</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </footer>
    </div>
  );
}
