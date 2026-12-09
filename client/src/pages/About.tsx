/* Design philosophy: Plain record — factual company summary, people and corporate details for visitors checking jodulabs directly at /company/about. */
import { useEffect } from "react";
import { PreviewFooter, PreviewHeader } from "../components/PreviewChrome";
import { company } from "../company";
import "../company-layout.css";

export default function About() {
  useEffect(() => {
    document.title = `About | ${company.name}`;
    if (window.location.hash !== "#founder-note") return;
    const frame = requestAnimationFrame(() =>
      document.getElementById("founder-note")?.scrollIntoView()
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="utility-page jc-about">
      <PreviewHeader current="about" />

      <main className="about-main" id="main-content" tabIndex={-1}>
        <p className="eyebrow">{company.name} · Company record</p>
        <h1 className="about-title" id="about-heading" tabIndex={-1}>
          About {company.name}
        </h1>
        <p className="about-intro">
          We build Jodu from Honavar, Karnataka. Our work starts with helping
          people plan individual homes before construction begins.
        </p>

        <section
          className="jc-note"
          id="founder-note"
          aria-labelledby="story-heading"
        >
          <h2 id="story-heading">Why we built Jodu</h2>
          <p>
            We built Jodu to rehearse building a house in software before work
            starts on site. Building a home costs a lot, and families often have
            to make big decisions from a rough sketch. We wanted the people
            planning the house to have a clearer picture of what they were
            building.
          </p>
          <p>
            In Kannada, Jodu can mean “twin” and “join.” The twin is a version
            of the house in software. It gives the homeowner, designer, engineer
            and builder one plan to work from together.
          </p>
          <p className="jf-signature">
            Guruprasad Hegde <span>Founder of {company.name}</span>
          </p>
        </section>

        <div className="about-record">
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

      <PreviewFooter />
    </div>
  );
}
