import { company, privacyUrl } from "../company";
import JoduMark from "./brand/JoduMark";

export default function SiteFooter() {
  return (
    <footer className="site-footer container">
      <div>
        <a className="brand" href="/company/">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <p>Rehearsing real construction in software.</p>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="/company/#thesis">Design change</a>
        <a href="/company/about#technical-note">Technical note</a>
        <a href="/company/downloads">Platform status</a>
        <a href="/company/about">About</a>
        <a href="https://help.jodu.io/">Guides</a>
        <a href={privacyUrl}>Privacy</a>
        <a href={`mailto:${company.email}`}>Contact</a>
      </nav>
      <div className="footer-meta">
        <span>© 2026 {company.legalName}</span>
        <span>
          CIN {company.cin} · {company.location}
        </span>
      </div>
    </footer>
  );
}
