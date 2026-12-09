/* Design philosophy: Utility status sheet — make each platform surface’s role, account requirement and live beta status unambiguous without stale offline claims or placeholder download buttons. */
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Globe2,
  Menu,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import SiteFooter from "../components/SiteFooter";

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
          <a href="/company/#thesis">Design change</a>
          <a href="/company/#showcase">Gable House</a>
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
            Use the same Jodu account on the web and Android to work on the same
            house. The desktop app is not available yet.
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
              <h2>Draw and refine a house.</h2>
              <p>
                Set out rooms, edit precise dimensions, produce drawings and
                quantities, and issue a revision for review.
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
              <h2>Review the house on your phone.</h2>
              <p>
                Shape the brief, sketch rooms, walk through the house in 3D and
                approve design changes. Guests can view shared presentations
                without an account.
              </p>
              <div className="platform-actions">
                <a
                  className="button button-dark"
                  href={playUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="android-download-link"
                >
                  <Smartphone size={16} aria-hidden="true" /> Open on Google
                  Play <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <span className="platform-note">
                  Sign in to work on your own house.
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
              <h2>Desktop app in development.</h2>
              <p>
                No public installer is available. For precision drawing, use the
                browser workspace.
              </p>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
