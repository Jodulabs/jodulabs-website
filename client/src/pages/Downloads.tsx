/* Design philosophy: Utility status sheet — make each platform surface’s role, account requirement and live beta status unambiguous without stale offline claims or placeholder download buttons. */
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Globe2,
  Menu,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import SiteFooter from "../components/SiteFooter";
import { company } from "../company";

const appUrl = "https://jodu.io/";
const playUrl =
  "https://play.google.com/store/apps/details?id=com.jodulabs.jodu";

export default function Downloads() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Platform Status | Jodu Labs";
  }, []);

  return (
    <div className="utility-page">
      <a className="visually-hidden skip-link" href="#platform-heading">
        Skip to main content
      </a>

      <header className="site-nav" data-testid="downloads-navigation">
        <a className="brand" href="/company/">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <nav
          id="downloads-nav"
          className={`desktop-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary"
          onClick={() => setMenuOpen(false)}
        >
          <a href="/company/#thesis">Thesis</a>
          <a href="/company/#architecture">Architecture</a>
          <a href="/company/#stage">Horizon &amp; stage</a>
          <a className="is-active" href="/company/downloads">
            Platform status
          </a>
          <a href="/company/about">About</a>
          <a href="/company/#connect">Connect</a>
        </nav>
        <a className="nav-cta" href={appUrl} target="_blank" rel="noreferrer">
          Live beta <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="downloads-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      <main className="downloads-main container">
        <p className="downloads-kicker">Jodu Labs / Platform status</p>
        <div className="downloads-header">
          <div>
            <h1 id="platform-heading" tabIndex={-1}>
              Current
              <br />
              <em>platform status.</em>
            </h1>
          </div>
          <p>
            Jodu runs across a live browser workspace, a connected Android app on
            Google Play and a packaged desktop runtime in preparation — thin
            surfaces over the same shared geometry and building-model core.
          </p>
        </div>

        <div className="platform-list">
          <article className="platform-card platform-card-primary">
            <div className="platform-icon" aria-hidden="true">
              <Globe2 size={24} />
            </div>
            <div className="platform-copy">
              <div className="platform-label">
                <span>Browser workspace</span>
                <strong className="status-pill status-pill-live">
                  Early live beta
                </strong>
              </div>
              <h2>AI Builder, space sketch &amp; precision Plans.</h2>
              <p>
                Work through the AI-led Builder, arrange spaces in the shared
                Sketch editor, refine exact construction details in the 2D/3D
                Plans workspace, derive drawing sheets, schedules and Indian-unit
                quantities, and issue or approve frozen house revisions.
              </p>
              <div className="platform-actions">
                <a
                  className="button button-dark"
                  href={appUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="browser-app-link"
                >
                  Open jodu.io <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <span className="platform-note">
                  Requires a signed-in Jodu account.
                </span>
              </div>
            </div>
          </article>

          <article className="platform-card">
            <div className="platform-icon" aria-hidden="true">
              <Smartphone size={24} />
            </div>
            <div className="platform-copy">
              <div className="platform-label">
                <span>Android app</span>
                <strong className="status-pill status-pill-live">
                  Live beta on Google Play
                </strong>
              </div>
              <h2>Primary intent, 3D walkthroughs &amp; house decisions on phone.</h2>
              <p>
                Phone is a first-class Jodu surface built on Flutter, native
                Rust FFI and Filament 3D. Sign in to open your Houses collection,
                step through the AI-led Builder in build order (site, brief,
                spaces, exterior and finishes), walk through the 3D house on its
                site, and issue, compare or approve frozen revisions. Shared
                live walkthroughs and presentation links also open for guests.
                Precision Plans modelling stays on web and desktop.
              </p>
              <div className="platform-actions">
                <a
                  className="button button-dark"
                  href={playUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="android-download-link"
                >
                  <Smartphone size={16} aria-hidden="true" /> Open on Google Play{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <span className="platform-note">
                  Connected account-based app (signed-in Jodu account required).
                </span>
              </div>
            </div>
          </article>

          <article className="platform-card">
            <div className="platform-icon" aria-hidden="true">
              <Monitor size={24} />
            </div>
            <div className="platform-copy">
              <div className="platform-label">
                <span>Desktop runtime</span>
                <strong className="status-pill">In preparation</strong>
              </div>
              <h2>A packaged local workspace for detailed authoring.</h2>
              <p>
                A Tauri v2 desktop shell around the full workspace with a
                packaged Python sidecar and local SQLite storage under account
                handoff. Public installers are not released yet, so no download
                links or public version numbers are published here.
              </p>
              <div className="installer-placeholder-grid">
                <div className="installer-placeholder">
                  <strong>Windows &amp; Linux</strong>
                  <span>Packaging in preparation · no public installer yet</span>
                </div>
                <div className="installer-placeholder">
                  <strong>macOS</strong>
                  <span>Held until public desktop release</span>
                </div>
              </div>
              <span className="platform-note">
                Official installers will appear here only when ready for public
                release.
              </span>
            </div>
          </article>
        </div>

        <section className="download-notes">
          <div>
            <p className="eyebrow">Release discipline</p>
            <h2>
              Plain status,
              <br />
              <em>no vapourware.</em>
            </h2>
          </div>
          <ul className="download-note-list" role="list">
            <li>
              <Check size={16} aria-hidden="true" />
              <p>
                Both the browser workspace and Android app require a signed-in
                Jodu account and connect to the same house projects.
              </p>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <p>
                Today’s live beta focuses on pre-site planning, AI-guided design,
                connected documents, measured quantities and frozen revision
                approvals for individual Indian residential homes.
              </p>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <p>
                Desktop builds remain internal until packaging and cloud-lease
                handoff pass public release checks.
              </p>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <p>
                For beta walkthroughs, domain collaboration, engineering roles or
                investor inquiries, write to{" "}
                <a className="direct-mail" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                .
              </p>
            </li>
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
