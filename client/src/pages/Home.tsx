import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Box, X } from "lucide-react";
import DesignChange from "../components/DesignChange";
import JoduMark from "../components/brand/JoduMark";
import { company, privacyUrl, team } from "../company";

const HouseShowcase = lazy(() =>
  import("../components/HouseShowcase").catch(() => ({
    default: () => (
      <p className="model-status" role="status">
        The 3D viewer is unavailable.
      </p>
    ),
  }))
);

export default function Home() {
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    // Links from About and Downloads can arrive before React renders the target.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({
      behavior: "instant",
    });
  }, []);

  return (
    <div className="company-page" id="top">
      <a className="visually-hidden skip-link" href="#main-heading">
        Skip to main content
      </a>

      <header className="company-nav container" id="main-navigation">
        <a className="brand" href="/company/" aria-label="Jodu Labs home">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <a className="company-link" href="https://jodu.io/">
          Open beta <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <main>
        <section
          className="company-hero container"
          aria-labelledby="main-heading"
        >
          <div className="company-hero-copy">
            <p className="eyebrow">Jodu Labs</p>
            <h1 id="main-heading" tabIndex={-1}>
              Rehearse construction <em>in software.</em>
            </h1>
          </div>
          <div className="hero-summary">
            <p className="company-intro">
              Plan your home before work starts on site. Jodu’s AI suggests
              changes for you to review. When you approve a change, the drawings
              and material quantities update together.
            </p>
            <a className="study-cta" href="#thesis">
              See a design change <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <DesignChange />

        <section
          className="house-proof container"
          aria-labelledby="house-heading"
        >
          <div className="study-label">
            <span>02 / From Jodu</span>
            <span>3D export + project Q&A</span>
          </div>
          <div className="house-heading">
            <h2 id="house-heading">The Gable House</h2>
            <p>
              A two-storey laterite house on a 40 × 60 ft plot. An example
              designed in Jodu, not a built client project.
            </p>
          </div>
          <figure className="company-house" id="showcase">
            <div className="company-house-stage" id="house-view">
              <img
                className="company-house-poster"
                src="/company/showcase/hero.png"
                alt="Two-storey laterite house with a terracotta pitched roof, timber gable and covered entrance"
                width={1321}
                height={623}
                loading="lazy"
              />
              {viewerOpen && (
                <Suspense
                  fallback={
                    <p className="model-status" role="status">
                      Opening the 3D viewer…
                    </p>
                  }
                >
                  <HouseShowcase />
                </Suspense>
              )}
            </div>
            <figcaption className="company-house-caption">
              <div>
                <span>Model exported from Jodu</span>
              </div>
              <button
                type="button"
                className="company-link"
                aria-expanded={viewerOpen}
                aria-controls="house-view"
                onClick={() => setViewerOpen(open => !open)}
              >
                {viewerOpen ? (
                  <>
                    <X size={16} aria-hidden="true" /> Close 3D
                  </>
                ) : (
                  <>
                    <Box size={16} aria-hidden="true" /> Explore in 3D
                  </>
                )}
              </button>
            </figcaption>
          </figure>
          <aside className="house-qa" aria-label="Recorded Ask Jodu example">
            <p className="eyebrow">Ask Jodu · From this project</p>
            <dl>
              <dt>How many rooms are on each storey?</dt>
              <dd>Ground floor: 10. First floor: 11.</dd>
            </dl>
            <p className="study-caption">
              Ask Jodu read the project data to answer. No change was made to the plan.
            </p>
          </aside>
        </section>

        <section
          className="company-people container"
          id="team"
          aria-labelledby="people-heading"
        >
          <div>
            <p className="eyebrow" id="stage">
              Early beta · India
            </p>
            <h2 id="people-heading">Starting with homes.</h2>
            <p>
              We’re starting with individual homes in India, from the first
              brief to an agreed design before site work begins.
            </p>
            <ul className="company-team" role="list">
              {team.map(person => (
                <li key={person.name}>
                  {person.photo && (
                    <img
                      src={person.photo}
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <strong>{person.name}</strong>
                    <span>{person.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="company-contact" id="connect">
            <p className="eyebrow">Honavar, Karnataka</p>
            <p>
              We’d like to hear from engineers, construction practitioners and
              investors.
            </p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </section>
      </main>

      <footer className="company-footer container">
        <p>
          © 2026 {company.legalName} · CIN {company.cin}
        </p>
        <nav aria-label="Footer">
          <a href="/company/about">About</a>
          <a href="/company/about#technical-note">Technical note</a>
          <a href="/company/downloads">Platform status</a>
          <a href={privacyUrl}>Privacy</a>
        </nav>
      </footer>
    </div>
  );
}
