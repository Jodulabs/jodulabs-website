/* Design philosophy: Editorial Utility — a clear company thesis, architectural system blueprint and honest stage record for investors, collaborators and future team members, without exposing copyable workspace UI chrome. */
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Box, Menu, X } from "lucide-react";
import JoduMark from "../components/brand/JoduMark";
import PersonCard from "../components/PersonCard";
import SiteFooter from "../components/SiteFooter";
import { company, team } from "../company";

const HouseShowcase = lazy(() => import("../components/HouseShowcase"));

const appUrl = "https://jodu.io/";

const thesisPillars = [
  {
    index: "01",
    label: "Beyond flat files & heavy BIM",
    title: "Built for how India actually builds.",
    copy: "Heavyweight Western BIM tools assume large commercial specialist silos; everyday projects fall back to 2D CAD lines, rough spreadsheets and WhatsApp threads. When a wall moves or a finish changes, drawings, quantities and expectations immediately drift apart.",
  },
  {
    index: "02",
    label: "Buildable, not brochureware",
    title: "We don’t model what can’t be built.",
    copy: "Most 3D and generative housing tools produce marketing visuals meant to look convincing on a screen. Jodu models construction reality: plot geometry, Indian masonry assemblies, physical integrity checks, connected drawings and measured quantities in local units.",
  },
  {
    index: "03",
    label: "AI-first, build-order guidance",
    title: "AI leads the steps. The engine owns the truth.",
    copy: "Instead of dropping people onto a blank CAD canvas, Jodu’s AI Builder leads a project in real build order — from site and brief trade-offs to room layouts, exterior, structure and finishes — while a deterministic engine checks every move and waits for human acceptance.",
  },
];

const architectureStages = [
  {
    step: "Stage 01 · Intent",
    title: "Build-order AI Builder & space sketch",
    summary: "Start from a real site (plot, roads, neighbours, setbacks) or a human-checked PDF/CAD drawing. Shape the brief, explore ranked room layouts from the Rust floor planner, and choose exterior and finish directions across phone and web.",
    rule: "Domain AI specialists surface explicit trade-offs and typed proposals — never raw unvalidated geometry.",
  },
  {
    step: "Stage 02 · Digital building",
    title: "One validated building model",
    summary: "Accepted intent lowers into one revisioned digital house with walls, openings, stairs, preliminary structure schemes, Indian masonry and plaster layers, facade elements and room-by-room finishes.",
    rule: "Physical integrity gates block invalid states; precision 2D/3D Plans authoring edits the exact same model.",
  },
  {
    step: "Stage 03 · Applications & record",
    title: "Outputs, diffs & soft-contract revisions",
    summary: "Modelling is only one use of the digital building: 3D site views, PDF drawing sets, DXF/DWG and IFC4 handovers, schedules and priced Indian-unit BOQs all read straight from a pinned revision.",
    rule: "Leads issue frozen revisions (R0, R1…) with model, quantity and estimate diffs, guided live walkthroughs and named approvals.",
  },
];

const stackNotes = [
  {
    name: "Shared Rust geometry & floor-planner core",
    detail: "Pure Rust spatial kernel, bay sizer and 3D viewer core running natively on Flutter mobile (FFI) and via WebAssembly in the browser.",
  },
  {
    name: "Phone-first & web parity",
    detail: "Phone and web act as equal, account-synced surfaces over shared owners — intent and decisions on phone, precision Plans on web, Tauri desktop in prep.",
  },
  {
    name: "Specialist AI & MCP runtime",
    detail: "Multi-provider routed specialists (plus OAuth/MCP for external assistants) operating through typed tools, candidate diffs and explicit human commit gates.",
  },
  {
    name: "Revision-pinned outputs",
    detail: "Every drawing sheet, 3D GLB scene, schedule and Indian-unit quantity row traces back to an immutable building-model commit.",
  },
];

const audiences = [
  {
    tag: "Team expansion",
    title: "Early engineers & co-builders",
    copy: "If you care about geometry kernels (Rust / WebAssembly), 2D/3D graphics on web and mobile, or applied AI agents constrained by real physical rules, let’s talk.",
    cta: "Write about building together",
    subject: "Building with Jodu — Engineering",
  },
  {
    tag: "Domain collaborators",
    title: "Civil engineers, architects & builders",
    copy: "Practitioners across India who see the cost of disconnected drawings, guesswork estimates and site rework — and want to help shape software grounded in real construction.",
    cta: "Share field perspective",
    subject: "Jodu — Domain Collaboration",
  },
  {
    tag: "Investors & supporters",
    title: "Long-term backers & advisors",
    copy: "Investors and operators interested in backing foundational, AI-first software infrastructure for Indian construction from the early live-beta stage.",
    cta: "Start a conversation",
    subject: "Jodu Labs — Investor / Supporter Intro",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    document.title = "Jodu Labs | Rehearsing real construction in software";
  }, []);

  return (
    <div className="site-shell">
      <a className="visually-hidden skip-link" href="#main-heading">
        Skip to main content
      </a>

      <header className="site-nav">
        <a className="brand" href="#top">
          <JoduMark />
          <span className="brand-word">jodu</span>
        </a>
        <nav
          id="main-navigation"
          className={`desktop-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary"
          onClick={() => setMenuOpen(false)}
        >
          <a href="#thesis">Thesis</a>
          <a href="#architecture">Architecture</a>
          <a href="#stage">Horizon &amp; stage</a>
          <a href="#team">Team</a>
          <a href="#connect">Connect</a>
          <a href="/company/downloads">Platform status</a>
        </nav>
        <a className="nav-cta" href={appUrl} target="_blank" rel="noreferrer">
          Live beta <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      <main id="top">
        <section className="showcase-hero container">
          <div className="hero-heading">
            <p className="eyebrow">Jodu Labs · AI-first construction software</p>
            <h1 id="main-heading" tabIndex={-1}>
              Rehearse real construction in software.
              <br />
              <span>Before work starts on site.</span>
            </h1>
          </div>
          <div className="hero-intro">
            <p>
              We are building Jodu to make the construction process in India genuinely
              software-backed — modelling what can actually be built, not marketing
              renders, so spaces, materials, drawings, quantities and decisions align
              while changes are still cheap.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#connect">
                Connect with Jodu Labs <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="button button-outline" href="#thesis">
                Read the thesis
              </a>
            </div>
          </div>

          <div className="hero-model" id="showcase">
            {interactive ? (
              <Suspense
                fallback={
                  <p className="model-status" role="status">
                    Opening the 3D building model…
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
                  alt="The Gable House, a two-storey laterite home model exported from Jodu’s building engine"
                  width={1321}
                  height={623}
                  fetchPriority="high"
                />
                <button
                  className="explore-button"
                  type="button"
                  onClick={() => setInteractive(true)}
                >
                  <Box size={18} aria-hidden="true" /> Inspect 3D model output{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </>
            )}
            <div className="house-label">
              <span className="eyebrow">Output proof / The Gable House</span>
              <span>40 × 60 ft G+1 digital house · exported from Jodu’s building model</span>
            </div>
          </div>
        </section>

        <section className="section container thesis-section" id="thesis">
          <div className="thesis-header">
            <div>
              <p className="eyebrow">01 / The thesis</p>
              <h2>
                Buildable reality,
                <br />
                <em>not marketing outputs.</em>
              </h2>
            </div>
            <p className="thesis-lead">
              In physical construction, discovering a mistake on site costs concrete,
              masonry and trust. Software should let everyone involved build and check
              the project digitally first — grounded in real dimensions, local
              materials and measured work.
            </p>
          </div>

          <div className="role-grid">
            {thesisPillars.map(pillar => (
              <article className="role thesis-pillar" key={pillar.index}>
                <p className="role-name">
                  {pillar.index} · {pillar.label}
                </p>
                <h3 className="role-line">{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="architecture-section" id="architecture">
          <div className="container">
            <div className="thesis-header architecture-header">
              <div>
                <p className="eyebrow">02 / System architecture</p>
                <h2>
                  AI-led intent on top.
                  <br />
                  <em>Deterministic truth underneath.</em>
                </h2>
              </div>
              <p className="thesis-lead">
                AI wrappers fail in construction because language models hallucinate
                geometry. Jodu separates expressive intent from engineering truth: one
                validated building model drives every downstream view, sheet and
                quantity across phone and web.
              </p>
            </div>

            <ol className="blueprint-flow" role="list">
              {architectureStages.map(item => (
                <li className="blueprint-stage" key={item.step}>
                  <span className="blueprint-step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <p className="blueprint-rule">{item.rule}</p>
                </li>
              ))}
            </ol>

            <div className="stack-ledger">
              <h3 className="stack-ledger-title">Engineering foundation</h3>
              <ul className="stack-grid" role="list">
                {stackNotes.map(note => (
                  <li key={note.name}>
                    <strong>{note.name}</strong>
                    <span>{note.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section container stage-section" id="stage">
          <div className="thesis-header">
            <div>
              <p className="eyebrow">03 / Horizon &amp; stage honesty</p>
              <h2>
                A wider horizon.
                <br />
                <em>A disciplined first step.</em>
              </h2>
            </div>
            <p className="thesis-lead">
              The vision is ahead of where the product stands today — and we prefer to
              state that plainly. Rather than promising an end-to-end construction
              suite on slides, Jodu is proving the core software rehearsal on one
              concrete wedge first.
            </p>
          </div>

          <div className="stage-ledger">
            <article className="stage-card stage-card-live">
              <div className="stage-card-head">
                <span className="status-pill status-pill-live">Early live beta · Step 1</span>
                <span className="stage-meta">Phone + Browser</span>
              </div>
              <h3>Individual Indian residential homes, pre-site.</h3>
              <p>
                Built solo and live in early beta today for taking an Indian home from
                first plot and brief to an agreed, buildable record:
              </p>
              <ul className="stage-list" role="list">
                <li>
                  Phone-first and web-parity AI Builder leading projects in build
                  order — starting from a plot or a human-checked PDF/image/CAD
                  drawing reference.
                </li>
                <li>
                  Validated digital house model with real site context, Indian
                  masonry and plaster layers, openings, stairs, facade treatments and
                  room-by-room finishes, plus precision 2D/3D Plans on web.
                </li>
                <li>
                  Model-derived 3D walkthroughs, PDF drawing sets, schedules, DXF/DWG
                  and IFC4 handover, and measured BOQs in Indian units with editable
                  rates.
                </li>
                <li>
                  Role-scoped house membership (Lead, Assistant, Homeowner,
                  Contractor, Reviewer), frozen issued revisions as a soft contract,
                  quantity/estimate diffs and named approvals.
                </li>
              </ul>
            </article>

            <article className="stage-card">
              <div className="stage-card-head">
                <span className="status-pill">Direction &amp; current boundaries</span>
                <span className="stage-meta">Where this leads</span>
              </div>
              <h3>One digital building, many applications ahead.</h3>
              <p>
                Individual homes and pre-construction are Step 1 for proving the
                digital building model — not the ceiling of what Jodu Labs is built
                to do:
              </p>
              <ul className="stage-list" role="list">
                <li>
                  <strong>Beyond modelling:</strong> Once a buildable digital model
                  exists, it unlocks variants and what-if cost comparisons, explicit
                  open-decision tracking, stage-wise payment milestones and material
                  schedules.
                </li>
                <li>
                  <strong>Wider building types &amp; site reality:</strong> Nothing
                  in the core architecture caps Jodu at individual houses — expanding
                  to apartments, multi-unit projects and downstream procurement/site
                  workflows follows as each layer matures.
                </li>
                <li>
                  <strong>Not claimed today:</strong> Jodu does not currently provide
                  procurement, contractor marketplaces, live site-progress tracking,
                  structural engineering calculations, MEP drawings or municipal
                  approval sign-off. Desktop installers are in preparation.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section container team-section" id="team">
          <div className="thesis-header">
            <div>
              <p className="eyebrow">04 / People &amp; origin</p>
              <h2>
                Built close to
                <br />
                <em>real construction.</em>
              </h2>
            </div>
            <p className="thesis-lead">
              Jodu Labs is based in Honavar, Uttara Kannada, Karnataka — grounded in
              everyday Indian building conditions, local materials and real project
              budgets rather than metro-only brochure assumptions.
            </p>
          </div>

          <div className="team-layout">
            <div className="about-card">
              <h3 className="about-label">Team &amp; advisory</h3>
              {team.map(person => (
                <PersonCard person={person} key={person.name} />
              ))}
            </div>

            <aside className="about-card company-facts-card" aria-label="Company facts and recognition">
              <div>
                <h3 className="about-label">Recognition</h3>
                <img
                  className="recognition-badge"
                  src="/company/recognition/nvidia-inception-program-badge.svg"
                  alt="Member of NVIDIA Inception"
                  width={200}
                  height={87}
                  loading="lazy"
                />
                <p className="company-fact-note">
                  Jodu Labs is a member of the NVIDIA Inception program for startups
                  building with AI and graphics.
                </p>
              </div>
              <div className="company-record">
                <h3 className="about-label">Company record</h3>
                <dl className="fact-dl">
                  <div>
                    <dt>Entity</dt>
                    <dd>{company.legalName}</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>{company.location}</dd>
                  </div>
                  <div>
                    <dt>Surfaces</dt>
                    <dd>
                      <a className="text-link" href="/company/downloads">
                        Web &amp; Android live beta · Desktop in prep{" "}
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        <section className="connect-section" id="connect">
          <div className="container">
            <div className="thesis-header">
              <div>
                <p className="eyebrow">05 / Connect with Jodu Labs</p>
                <h2>
                  The foundation is live.
                  <br />
                  <em>Let’s build what’s next.</em>
                </h2>
              </div>
              <p className="thesis-lead">
                Jodu has been built solo to early live beta. Turning software-backed
                construction into an industry standard takes exceptional engineers,
                grounded domain partners and patient supporters.
              </p>
            </div>

            <div className="connect-grid">
              {audiences.map(item => (
                <article className="connect-card" key={item.tag}>
                  <span className="role-name">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <a
                    className="text-link"
                    href={`mailto:${company.email}?subject=${encodeURIComponent(item.subject)}`}
                  >
                    {item.cta} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            <div className="connect-bar">
              <p>
                Direct inquiries:{" "}
                <a className="direct-mail" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
              <div className="connect-bar-links">
                <a className="button button-dark" href={`mailto:${company.email}?subject=${encodeURIComponent("Connecting with Jodu Labs")}`}>
                  Email the founder <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="button button-outline" href={appUrl} target="_blank" rel="noreferrer">
                  Open live beta (jodu.io) <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
