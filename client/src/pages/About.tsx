/* Design philosophy: Plain record — factual company summary, people and corporate details for visitors checking Jodu Labs directly at /company/about. */
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import PersonCard from "../components/PersonCard";
import SiteFooter from "../components/SiteFooter";
import { company, team } from "../company";

const appUrl = "https://jodu.io/";

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "About | Jodu Labs";
    document
      .getElementById(window.location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="utility-page">
      <a className="visually-hidden skip-link" href="#about-heading">
        Skip to main content
      </a>

      <header className="site-nav">
        <a className="brand" href="/company/">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <nav
          id="about-nav"
          className={`desktop-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary"
          onClick={() => setMenuOpen(false)}
        >
          <a href="/company/#thesis">Design change</a>
          <a href="/company/#showcase">Gable House</a>
          <a href="/company/downloads">Platform status</a>
          <a className="is-active" href="/company/about">
            About
          </a>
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
          aria-controls="about-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      <main className="about-main">
        <p className="eyebrow">Jodu Labs · Company record</p>
        <h1 className="about-title" id="about-heading" tabIndex={-1}>
          About Jodu Labs
        </h1>
        <p className="about-intro">
          We build software for planning individual homes in India. Our team is
          based in Honavar, Karnataka.
        </p>

        <div className="about-grid">
          <section className="about-card">
            <h2 className="about-label">Team &amp; advisory</h2>
            {team.map(person => (
              <PersonCard person={person} key={person.name} />
            ))}
          </section>

          <section className="about-card">
            <h2 className="about-label">Recognition &amp; corporate details</h2>
            <img
              className="recognition-badge"
              src="/company/recognition/nvidia-inception-program-badge.svg"
              alt="Member of NVIDIA Inception"
              width={200}
              height={87}
              loading="lazy"
            />
            <div className="company-record">
              <dl className="fact-dl">
                <div>
                  <dt>Registered entity</dt>
                  <dd>{company.legalName}</dd>
                </div>
                <div>
                  <dt>CIN</dt>
                  <dd>{company.cin}</dd>
                </div>
                <div>
                  <dt>Registered town</dt>
                  <dd>{company.location}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>
                    <a className="direct-mail" href={`mailto:${company.email}`}>
                      {company.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
        <section
          id="technical-note"
          className="technical-note"
          aria-labelledby="technical-heading"
        >
          <p className="eyebrow">Technical note</p>
          <h2 id="technical-heading">What happens to a suggestion?</h2>
          <p>
            Jodu’s AI can propose a layout or a change to the brief. A geometry
            engine checks the proposal against the house’s dimensions and
            constraints. Nothing changes until a person accepts it.
          </p>
          <p>
            Phone and web share the same building record. Drawings, measured
            quantities and revisions refer to that record, so the team can see
            what changed between versions. Today the work stops before
            construction begins. The longer-term aim is to carry that same
            record into more building types and later stages of construction.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
