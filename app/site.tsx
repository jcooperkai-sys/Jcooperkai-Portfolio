import { icons, type IconName } from "./icons";
import { Logo } from "./logo";

export const EMAIL = "jcooperkai@gmail.com";
export const PHOTOS_URL = "https://photos.jcooperkai.com/";
export const ORCID_URL = "https://orcid.org/0009-0001-5157-6718";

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

function OrcidIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 1 0 0 22a11 11 0 1 0 0-22zM6.3 6.6a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0zM6.6 9h2v9h-2zM10.6 9h3.6c2.9 0 4.6 1.9 4.6 4.5S17.1 18 14.2 18h-3.6zM12.6 10.8v5.4h1.5c1.7 0 2.7-1.1 2.7-2.7s-1-2.7-2.7-2.7z"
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
              <a href={ORCID_URL} rel="me noopener noreferrer" aria-label="ORCID">
                <OrcidIcon />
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
