/* Design philosophy: Quiet conviction — ~160 words across three unboxed sections (Hero + 3D house, Thesis, People + Contact), relying on typography and whitespace instead of containers. */
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUpRight, Box } from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import { company, privacyUrl, team } from "../company";

const HouseShowcase = lazy(() => import("../components/HouseShowcase"));

const appUrl = "https://jodu.io/";

const thesis = [
  {
    label: "Buildable, not brochureware.",
    line: "Model-based construction exists on mega-projects, yet remains out of reach for everyday India — too costly, too steep to learn, or reduced to marketing renders.",
  },
  {
    label: "AI-first, deterministic truth.",
    line: "An AI-led workflow guides every step from plot to agreed record, backed by a deterministic building engine so plans, 3D, drawings and quantities stay real.",
  },
  {
    label: "Early beta. Wider horizon.",
    line: "Built solo from Honavar, Karnataka and live in early beta for individual Indian homes — step one toward broader building types and software-backed construction.",
  },
];

export default function Home() {
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    document.title = "Jodu Labs | Rehearse construction in software";
  }, []);

  return (
    <div className="minimal-shell">
      <a className="visually-hidden skip-link" href="#main-heading">
        Skip to main content
      </a>

      <header className="minimal-nav">
        <a className="brand" href="#top">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <nav className="minimal-nav-links" aria-label="Primary">
          <a href="/company/downloads">Platform status</a>
          <a href={appUrl} target="_blank" rel="noreferrer">
            Live beta <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="minimal-hero">
          <div className="minimal-hero-copy">
            <h1 id="main-heading" tabIndex={-1}>
              Rehearse construction
              <br />
              in software.
            </h1>
            <p>
              AI-first software for realistic, buildable construction in India —
              before work starts on site.
            </p>
          </div>

          <div className="minimal-hero-visual" id="showcase">
            {interactive ? (
              <Suspense
                fallback={
                  <p className="model-status" role="status">
                    Opening 3D model…
                  </p>
                }
              >
                <HouseShowcase />
              </Suspense>
            ) : (
              <>
                <img
                  className="hero-poster"
                  src="/company/showcase/hero.png"
                  alt="A two-storey laterite home model exported from Jodu"
                  width={1321}
                  height={623}
                  fetchPriority="high"
                />
                <button
                  className="minimal-explore"
                  type="button"
                  onClick={() => setInteractive(true)}
                >
                  <Box size={15} aria-hidden="true" /> Explore in 3D
                </button>
              </>
            )}
          </div>
        </section>

        <section className="minimal-thesis">
          <ul className="thesis-list" role="list">
            {thesis.map(item => (
              <li className="thesis-item" key={item.label}>
                <h2>{item.label}</h2>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="minimal-people">
          <ul className="people-list" role="list">
            {team.map(person => (
              <li className="people-row" key={person.name}>
                <div>
                  <strong>{person.name}</strong>
                  <span>{person.role}</span>
                </div>
                {person.links.length > 0 && (
                  <div className="people-links">
                    {person.links.map(link => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <p className="minimal-recognition">Member of NVIDIA Inception.</p>

          <p className="minimal-contact">
            Engineers, construction collaborators and long-term supporters —{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </section>
      </main>

      <footer className="minimal-footer">
        <span>
          © 2026 {company.legalName} · CIN {company.cin} · {company.location}
        </span>
        <nav className="minimal-footer-links" aria-label="Footer">
          <a href="/company/downloads">Platform status</a>
          <a href="/company/about">About</a>
          <a href={privacyUrl}>Privacy</a>
        </nav>
      </footer>
    </div>
  );
}
