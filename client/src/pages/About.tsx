/* Design philosophy: Plain record — factual company summary, people and corporate details for visitors checking Jodu Labs directly at /company/about. */
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import PersonCard from "../components/PersonCard";
import SiteFooter from "../components/SiteFooter";
import { company, team } from "../company";

const appUrl = "https://jodu.io/";

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "About | Jodu Labs";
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
          <a href="/company/#thesis">Thesis</a>
          <a href="/company/#architecture">Architecture</a>
          <a href="/company/#stage">Horizon &amp; stage</a>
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
          Jodu Labs is an Indian software company building AI-first tools to
          rehearse real, buildable construction in software before work starts on
          site — starting with individual residential homes in India.{" "}
          <a className="text-link" href="/company/#thesis">
            Read the full company thesis <ArrowRight size={14} aria-hidden="true" />
          </a>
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
      </main>

      <SiteFooter />
    </div>
  );
}
