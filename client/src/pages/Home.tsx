import { useEffect } from "react";
import { company, team } from "../company";
import { PreviewFooter, PreviewHeader } from "../components/PreviewChrome";
import JoduMark from "../components/brand/JoduMark";
import "../company-layout.css";

export default function Home() {
  useEffect(() => {
    document.title = `${company.name} | Software for planning homes`;
  }, []);

  return (
    <div className="jc-page">
      <PreviewHeader current="company" />
      <main id="main-content" tabIndex={-1}>
        <section className="jf-wrap jc-hero" aria-labelledby="home-heading">
          <h1 id="home-heading">We build software for planning homes.</h1>
          <div className="jc-intro">
            <p>
              {company.name} builds AI software for construction, starting with
              homes in India. With Jodu, families and engineers can explore
              design options with AI, review what changes, and decide what to
              build before work starts on site.
            </p>
            <div className="jc-actions">
              <a className="jc-button" href="/company/product">
                Explore Jodu
              </a>
              <a className="jc-link" href="#thesis">
                Why we’re building it
              </a>
            </div>
          </div>
        </section>

        <section
          className="jf-wrap jc-purpose"
          id="thesis"
          aria-labelledby="purpose-heading"
        >
          <h2 id="purpose-heading">The decisions before construction</h2>
          <div>
            <p>
              Before building starts, families have to make decisions about
              layout, materials, and budget. A sketch can show where the rooms
              go without showing how a change affects the work. We’re building
              Jodu to help families and engineers see both while there’s still
              time to change the plan.
            </p>
            <a className="jc-link" href="/company/about#founder-note">
              Read the founder’s note
            </a>
          </div>
        </section>

        <section
          className="jf-wrap jc-product"
          id="architecture"
          aria-labelledby="product-heading"
        >
          <div className="jc-product-brand">
            <JoduMark />
            <h2 id="product-heading">Jodu</h2>
            <span>Early beta</span>
          </div>
          <div id="stage">
            <p>
              Our first product is for individual homes in India. Jodu connects
              plans, measured material quantities, and agreed revisions in one
              project.
            </p>
            <a className="jc-link" href="/company/product">
              See how Jodu works
            </a>
          </div>
        </section>

        <section
          className="jf-wrap jc-team"
          id="team"
          aria-labelledby="team-heading"
        >
          <div>
            <h2 id="team-heading">Team &amp; advisers</h2>
            <p>Honavar, Karnataka</p>
          </div>
          <ul>
            {team.map(person => (
              <li key={person.name}>
                {person.photo && (
                  <img
                    src={person.photo}
                    alt=""
                    width="84"
                    height="84"
                    loading="lazy"
                  />
                )}
                <div>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="jf-wrap jc-contact"
          id="connect"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading">Contact {company.name}</h2>
          <a className="jc-link" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </section>
      </main>
      <PreviewFooter />
    </div>
  );
}
