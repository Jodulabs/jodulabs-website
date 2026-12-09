import { lazy, Suspense, useEffect, useState } from "react";
import { Box } from "lucide-react";
import { PreviewFooter, PreviewHeader } from "../components/PreviewChrome";
import { company } from "../company";
import "../product-preview.css";

const HouseShowcase = lazy(() => import("../components/HouseShowcase"));

function HouseFigure() {
  const [interactive, setInteractive] = useState(false);
  return (
    <figure className="jp-house">
      <div className="jp-figure-head">
        <span>Project study</span>
        <span>40 × 60 ft plot</span>
      </div>
      <div className="jp-house-view" id="jp-house-view">
        {interactive ? (
          <Suspense
            fallback={
              <p role="status" className="jp-loading">
                Opening 3D view…
              </p>
            }
          >
            <HouseShowcase />
          </Suspense>
        ) : (
          <img
            src="/company/showcase/hero.png"
            width="1321"
            height="623"
            alt="Two-storey Gable House with a pitched roof and an upper-floor balcony, exported from Jodu."
          />
        )}
      </div>
      <figcaption className="jp-house-caption">
        <div>
          <strong>The Gable House</strong>
          <span>A digital study made in Jodu.</span>
        </div>
        <button
          type="button"
          onClick={() => setInteractive(!interactive)}
          aria-controls="jp-house-view"
          aria-pressed={interactive}
        >
          <Box size={15} aria-hidden="true" />
          {interactive ? "Return to still" : "Inspect in 3D"}
        </button>
      </figcaption>
    </figure>
  );
}

export default function Product() {
  useEffect(() => {
    document.title = `Jodu | Home planning software by ${company.name}`;
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute("content");
    meta?.setAttribute(
      "content",
      "Plan a home with your engineer. Jodu connects a house brief, its plans, material quantities and the revisions your team agrees on before site work."
    );
    const frame =
      window.location.hash === "#ai"
        ? requestAnimationFrame(() =>
            document.getElementById("ai")?.scrollIntoView()
          )
        : undefined;
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      if (previous != null) meta?.setAttribute("content", previous);
    };
  }, []);
  return (
    <>
      <PreviewHeader current="product" />
      <main id="main-content" tabIndex={-1} className="jp-main">
        <section className="jp-shell jp-hero" aria-labelledby="jp-title">
          <div className="jp-intro">
            <p className="jp-label">
              <span className="jp-dash" /> Jodu · The product
            </p>
            <h1 id="jp-title">Plan your home with your engineer.</h1>
            <p className="jp-lede">
              Jodu brings your brief, plans and material quantities together so
              you can decide what to build before work starts on site.
            </p>
            <a className="jp-open" href="https://jodu.io/">
              Open Jodu
            </a>
            <p className="jp-scope">
              Early beta for individual homes in India. Sign-in required.
            </p>
          </div>
          <HouseFigure />
        </section>

        <section className="jp-record" aria-labelledby="jp-record-title">
          <div className="jp-shell">
            <p className="jp-label jp-label-light">
              Inside the Gable House study
            </p>
            <h2 id="jp-record-title">From a floor plan to materials.</h2>
            <div className="jp-plates">
              <figure className="jp-plan">
                <div className="jp-plan-view">
                  <img
                    src="/company/evidence/gable-plan.webp"
                    loading="lazy"
                    alt="Ground-floor plan from the Gable House project."
                  />
                </div>
                <figcaption>Ground floor · Gable House</figcaption>
              </figure>
              <div className="jp-takeoff">
                <p className="jp-record-intro">
                  A drawing shows where the walls go. Measuring the house tells
                  you how much masonry, plaster and concrete the work calls for.
                </p>
                <table>
                  <caption>Whole-house quantities · selected items</caption>
                  <tbody>
                    <tr>
                      <th scope="row">Laterite masonry</th>
                      <td>
                        3,482.55 <span>ft³</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Plaster area</th>
                      <td>
                        10,614.74 <span>ft²</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Slab concrete</th>
                      <td>
                        755.89 <span>ft³</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p className="jp-source">
                  Measured from the same digital house, across both floors.
                  Prices depend on the rates your team uses.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="jp-shell jp-work" aria-labelledby="jp-work-title">
          <div className="jp-work-heading">
            <p className="jp-label">Working with Jodu</p>
            <h2 id="jp-work-title">From the first sketch to an agreed plan.</h2>
          </div>
          <ol className="jp-steps">
            <li>
              <div>
                <h3>Start with the plot and the brief.</h3>
                <p>
                  Bring a sketch or a reference drawing and describe the rooms
                  you need. Use the AI builder to explore options. You and your
                  engineer choose which suggestions to accept.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Look at the house together.</h3>
                <p>
                  Review the layout in plan and 3D. Check measured quantities
                  with your engineer and use your own material rates to build an
                  estimate.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Agree on a version.</h3>
                <p>
                  When the design changes, compare the revision with the last
                  one. Record which version the homeowner approved so the team
                  can refer back to it.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          className="jp-shell jp-ai"
          id="ai"
          aria-labelledby="jp-ai-title"
        >
          <h2 id="jp-ai-title">What AI does in Jodu</h2>
          <p>
            Jodu’s AI helps turn a brief into a layout you can review with your
            engineer. You decide what to keep. Jodu uses the house model to
            produce drawings and measure materials.
          </p>
        </section>

        <section className="jp-shell jp-use" aria-labelledby="jp-use-title">
          <div>
            <p className="jp-label">Available today</p>
            <h2 id="jp-use-title">Use Jodu on web or Android.</h2>
            <p>
              The beta covers planning before construction. Your engineer
              remains responsible for structural design and approvals.
            </p>
          </div>
          <div className="jp-resources">
            <a href="/company/downloads">Platforms and access</a>
            <a href="https://help.jodu.io/">Product guides</a>
          </div>
        </section>
      </main>
      <PreviewFooter />
    </>
  );
}
