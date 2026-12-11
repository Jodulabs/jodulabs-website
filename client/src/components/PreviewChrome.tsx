import { useState } from "react";
import { ArrowRight, Pause, Play, Trophy } from "lucide-react";
import { award, company, privacyUrl } from "../company";
import JoduMark from "./brand/JoduMark";
import "../founder-preview.css";

type Page = "company" | "product" | "about" | "downloads";

export function PreviewHeader({ current }: { current: Page }) {
  return (
    <header className="jf-header">
      <a className="jf-skip" href="#main-content">
        Skip to content
      </a>
      <AwardStrip />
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

// Each group holds the message twice and the track holds two identical groups,
// so sliding the track left by half loops without a gap on wide screens.
const groups = [0, 1];
const repeats = [0, 1];

function AwardStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="jf-announce" data-paused={paused || undefined}>
      <a className="jf-announce-link" href={award.href}>
        <span className="jf-announce-viewport">
          <span className="jf-announce-track">
            {groups.map(group => (
              <span
                key={group}
                className={
                  group
                    ? "jf-announce-group jf-announce-copy"
                    : "jf-announce-group"
                }
                aria-hidden={group ? true : undefined}
              >
                {repeats.map(repeat => (
                  <span
                    key={repeat}
                    className={
                      repeat
                        ? "jf-announce-item jf-announce-copy"
                        : "jf-announce-item"
                    }
                    aria-hidden={repeat ? true : undefined}
                  >
                    <Trophy className="jf-announce-icon" aria-hidden="true" />
                    <span>
                      <strong>Jodu wins {award.title}</strong> at {award.event},
                      announced on stage at {award.stage}.
                    </span>
                    <span className="jf-announce-more">
                      Read more <ArrowRight aria-hidden="true" />
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </span>
      </a>
      <button
        type="button"
        className="jf-announce-toggle"
        aria-label={paused ? "Play announcement" : "Pause announcement"}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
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
