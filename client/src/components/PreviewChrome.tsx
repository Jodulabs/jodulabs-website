import { company, privacyUrl } from "../company";
import JoduMark from "./brand/JoduMark";
import "../founder-preview.css";

type Page = "company" | "product" | "about" | "downloads";

export function PreviewHeader({ current }: { current: Page }) {
  return (
    <header className="jf-header">
      <a className="jf-skip" href="#main-content">
        Skip to content
      </a>
      <div className="jf-wrap jf-navrow">
        <a className="jf-brand" href="/company/">
          <JoduMark /> {company.name}
        </a>
        <nav aria-label="Primary">
          <a
            href="/company/"
            aria-current={current === "company" ? "page" : undefined}
          >
            Company
          </a>
          <a
            href="/company/product"
            aria-current={current === "product" ? "page" : undefined}
          >
            Jodu
          </a>
          <a
            href="/company/about"
            aria-current={current === "about" ? "page" : undefined}
          >
            About
          </a>
          <a className="jc-nav-contact" href="/company/#connect">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export function PreviewFooter() {
  return (
    <footer className="jf-footer">
      <div className="jf-wrap">
        <div className="jf-footrow">
          <a className="jf-brand" href="/company/">
            <JoduMark /> {company.name}
          </a>
          <nav aria-label="Footer">
            <a href="/company/product">Jodu</a>
            <a href="/company/about">About</a>
            <a href="/company/downloads">Platform status</a>
            <a href="https://help.jodu.io/">Help</a>
            <a href={privacyUrl}>Privacy</a>
          </nav>
        </div>
        <p>{company.legalName} · Honavar, Karnataka</p>
      </div>
    </footer>
  );
}
