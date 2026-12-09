# Jodu Labs: company positioning & product ground truth for this website

Register: plainspoken, technical, editorial Indian English. Built for investors,
supporters, domain collaborators and prospective early team members visiting
`jodu.io/company` (while early customers are approached and onboarded directly).

**Positioning verified: 2026-12-09**, against the local product repository's
current architecture and system documentation (`2026-12-07` baseline) and
founder direction.

## Names and company facts

- **Jodu Labs** is the company, based in India. Contact: `support@jodu.io`.
  Registered as Jodulabs (OPC) Private Limited, CIN `U62011KA2025OPC213343`,
  Honavar, Uttara Kannada, Karnataka. Publish the town only, never the street
  address, PAN or TAN. Member of NVIDIA Inception (membership, not an
  investment or endorsement). Facts shown on the site live in
  `client/src/company.ts`.
- **Jodu** is the product and platform name; lowercase `jodu` in the wordmark.
- **Kalakar** is the internal repository name. Never put it in public copy,
  metadata, URLs or alt text.

## Core positioning

- **Company thesis:** Make construction in India software-backed — rehearsing
  real construction in software before work starts on site.
- **Core principle (Buildable, not marketing outputs):** Jodu is not built to
  produce glossy marketing renders or unbuildable dream-house visuals, and it is
  not a clone of heavyweight Western BIM tools built for large commercial silos.
  Every house in Jodu resolves to a single validated digital building model with
  real dimensions, Indian materials and assemblies, physical integrity checks,
  connected drawings, and measured quantities.
- **AI-first over deterministic engineering truth:** Jodu is AI-first in how
  people work, and deterministic in what becomes construction truth. People
  express intent through the AI-led Builder (requirements, plot and space
  sketches, reference PDFs/drawings, exterior and finish choices). Domain
  specialists translate intent into checked proposals; **AI never owns geometry
  or mutates the building silently**. Every proposal requires explicit human
  acceptance before committing to the validated building model, and exact
  manual editing remains available in the precision web/desktop workspace.
- **Big horizon, grounded Step 1 (stage honesty):**
  - *Vision:* Software-backed construction across building types (beyond
    individual homes, such as multi-unit/apartments) and deeper across the
    construction lifecycle.
  - *Where Jodu stands today:* The vision leads the current product. Jodu is a
    solo-built platform in **early live beta**, deliberately focused on Step 1:
    the pre-site planning, design, documentation, estimation, and agreed-record
    stage for individual Indian residential homes.
  - *Explicit boundaries today:* No procurement, vendor marketplace, or site
    execution tracking; no structural engineering calculations, MEP drawings,
    municipal approval sign-off, or automatic CAD-to-BIM conversion.

## Primary audience of `jodu.io/company`

`jodu.io` is the live application and `help.jodu.io` hosts guides. This site
(`jodu.io/company`) is the **company, thesis and proof page**, written primarily
for three groups:

1. **Early engineers & co-builders** interested in joining Jodu to work on
   geometry kernels, 2D/3D graphics, applied AI specialists, and cross-platform
   construction software.
2. **Construction & architecture collaborators** (civil engineers, architects,
   designers, builders) who want to shape grounded software for Indian projects.
3. **Investors & long-term supporters** backing foundational software for Indian
   physical industries.

## Current workflow & surfaces (verified Dec 2026)

### One workflow: Intent → Buildable Model → Agreed Record

Jodu leads a person through the building in **build order**, one active step at
a time, rather than dropping them onto a blank CAD canvas. The validated
building model is a digital building foundation — modelling is one activity
among several (guided authoring, soft-contract revisions, cost/quantity
visibility, open-decision tracking and professional handover):

1. **Intent (AI-led Builder & Sketch):** Start from a plot (with site roads,
   neighbours and setbacks) or from an existing PDF/image/CAD drawing reference
   with human confirmation. Work with the AI Builder across Brief (including
   multi-page reference reading, Vastu and explicit trade-off cards) and Spaces
   (deterministic Rust floor-layout solver + AI co-pilot), and pick exterior
   and finish directions.
2. **Buildable Model:** Lower intent into one validated digital building model
   covering walls, spaces, openings, stairs, preliminary structure schemes,
   Indian masonry and plaster layers (laterite, stone, concrete block, fly-ash,
   clay, brick, AAC), facade elements (chajjas, parapets, railings, jalis,
   porches, pitched roofs) and room-by-room finishes with real tile geometry
   and written allowances. Derive 3D site-contextual views, drawing sheets
   (PDF, DXF/DWG, IFC4), schedules, and measured bills of quantities (BOQ) in
   Indian units with editable rates.
3. **Agreed Record (Soft Contract):** Bring the Lead designer, Assistants,
   Homeowners, Contractors and Reviewers onto one house with role-scoped access
   (including per-person price visibility). Issue frozen revisions (`R0`, `R1`…)
   with model, quantity, and estimate diffs, contextual notes, LiveKit guided
   walkthroughs, and named homeowner approvals.

### Surfaces

Phone and web are equal, connected surfaces over shared owners (Rust cores,
backend domain model, shared Flutter Sketch/Builder engine), with the phone
serving as the primary intent and decision surface and web/desktop adding
precision 2D/3D modelling:

- **Phone (`com.jodulabs.jodu` on Google Play, Live beta):** Account-required
  primary mobile surface built on Flutter with native Rust FFI and Filament 3D.
  Opens to a unified Houses collection for AI-led Builder steps, space
  sketching, exterior and finish selection, 3D walkthroughs, and reviewing,
  issuing or approving revisions (shared live sessions and presentation links
  can still be viewed by guests without an account). *(Note: retired standalone
  offline site-visit vaults and signed-out sketching are gone — never describe
  the phone app as an offline field-capture companion.)*
- **Browser (`jodu.io`, Live beta):** Account-required workspace running the
  same Sketch & AI Builder flow and house revision home, plus **Plans** (the
  precision 2D/3D authoring, sheet composition and BOQ workspace, with touch
  navigation support on tablets).
- **Desktop (In preparation):** Tauri v2 packaged local runtime around the full
  authoring workflow with a local Python sidecar under a cloud lease. No public
  installers yet.

## Visual & UI exposure policy

- **Protect product surface area:** Do not publish full-screen workspace UI
  screenshots, toolbar layouts, or step-by-step workflow screen recordings on
  the public `/company` site.
- **Keep proof architectural and output-focused:**
  - `/showcase/hero.png` and `/showcase/laterite-house.glb` (The Gable House, an
    authored 40 × 60 ft G+1 model exported directly from Jodu, not a built
    client project) remain the interactive 3D output proof for now.
  - Explain the system through clear editorial diagrams and plainspoken
    technical architecture rather than UI chrome tours.
- Keep the existing brand mark `/brand/jodu-icon.svg`; never redraw or recolour.

## Copy rules

1. Lead with the thesis: rehearsing real, buildable construction in software
   before site work starts — AI-first in workflow, deterministic in truth.
2. Separate the long-term horizon from today's early live beta scope plainly.
3. No invented customers, testimonials, traction metrics, or time/cost-saving
   percentages.
4. Never describe the Android app as an offline field-capture tool or promise
   signed-out usage.
5. Do not imply procurement, site progress tracking, contractor marketplaces,
   structural engineering sign-off, MEP, municipal approval, or multi-unit
   apartment complexes in today's beta (individual residential homes are Step 1;
   note that the old G+2 floor-count limit was removed in Dec 2026).
6. Never use the internal repo name (`kalakar`) in public copy or markup.
