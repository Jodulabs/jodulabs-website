# Founder-led company site preview

The company homepage at `/company/` introduces what Jodu Labs does and lists the team together. The revised, signed founder note is under About. The Jodu product page at `/company/product` explains how someone would use the product, with beta access and help. About and platform status retain their existing URLs. The application and survey are out of scope.

## Review locally

From the checkout, run `pnpm exec vite --host 127.0.0.1 --port 4182 --strictPort`. Open `http://127.0.0.1:4182/company/` or `http://127.0.0.1:4182/company/product` on the machine running the server. The review branch is local; this change has not been released.

- Compare the two entry points. Someone arriving at the company site should be able to say why Jodu exists before seeing a product demo.
- Review the founder note, which explains rehearsing construction and both meanings of Jodu. The adviser listing uses the existing role only; no new responsibilities or biography have been inferred.
- No competitor comparisons, claimed customer outcomes, or full workspace screenshots have been added.

## Evidence

The cropped ground-floor plan is from the archived Gable House product capture at `21ffef5:client/public/showcase/plan.png` (revision 268). The selected whole-house quantities are transcribed from `21ffef5:client/public/showcase/estimate.png` for the same revision. No illustrative rates are reproduced. The Gable House is a digital study, not a built project, and the still/3D export shows unchanged geometry from revision 267. See [showcase evidence](showcase-evidence.md) for provenance and limitations.

The Jodu page describes AI-assisted planning and human review without a chat example. The Gable House remains a labelled study of the plan, model and measured quantities.
