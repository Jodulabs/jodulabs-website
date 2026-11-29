// Every survey listed at jodu.io/survey: its page and where that page keeps an unfinished draft on the phone.
// Home-design keeps the draft key it had when it was the only survey, so drafts from then still resume.
export const CATALOG = {
  "home-design": { path: "/survey/home-design", draftKey: "jodu-survey-draft", completionActions: false },
  "residential-construction-market": {
    path: "/survey/home-construction",
    draftKey: "jodu-survey-draft:residential-construction-market",
    completionActions: true,
  },
};
