# JoduLabs Research surveys (jodu.io/survey)

Small standalone pages, built apart from the company site by `vite.survey.config.ts` so a slow phone downloads
only the survey. Answers go to `POST /api/survey` on api.jodu.io (`VITE_API_URL` overrides it locally).

| URL | Page | Draft key on the phone |
|---|---|---|
| `/survey` | list of surveys (`survey.html`, `list.ts`), English only | none |
| `/survey/home-design` | home survey | `jodu-survey-draft` |
| `/survey/home-construction` | residential construction market survey | `jodu-survey-draft:residential-construction-market` |

`/survey` keeps old links working: `src`, `lang` and `utm_*` carry on to the survey picked, and a phone with one
unfinished survey goes straight back into it. `/survey?list` always shows the list.

- **Engine:** `engine.ts` runs every survey from its definition: role paths, `show_if` follow-on questions,
  optional give-back choices and contact fields. `catalog.ts` lists the surveys, their pages and draft keys.
- **Definitions:** `surveys/<id>/v<N>.json` must stay byte-identical to
  `services/backend/modules/survey/surveys/` in kalakar, which checks every submission against it. Check with
  `diff -r -x locales <kalakar>/services/backend/modules/survey/surveys client/survey/surveys`. A version is frozen
  once its link is shared: a change to questions, options, branching or consent purposes is a new `v<N+1>.json` in
  both repositories, and the survey's entry file (`survey/<page>.ts`) imports the new version.
- **Text:** `surveys/<id>/locales/<code>.json` holds that survey's words; `locales/<code>.json` holds the shared
  buttons and messages, state names and the list page. A survey's own file wins over the shared one, and any key
  missing in a language falls back to English.
- **Add a language to a survey:** drop `surveys/<id>/locales/<code>.json` (`<code>` is 2–3 lowercase letters) and
  redeploy. Its `"language"` value names the language button.
- **Add a survey:** its definition and locales under `surveys/<id>/`, a `catalog.ts` entry, a page in `survey/`
  (HTML plus entry file) added to `vite.survey.config.ts`, and its copy in kalakar.
- **Local run:** `pnpm dev:survey`, then open `/survey`, `/survey/home-design?lang=kn&src=test` or
  `/survey/home-construction`.
