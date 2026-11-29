// jodu.io/survey: the JoduLabs Research surveys, in English. Links shared before this list existed opened the home
// survey here, so their source, language and campaign tags carry on to the survey picked, and a phone with one
// unfinished survey goes straight back into it. "?list" always shows the list.
import en from "./locales/en.json";
import markUrl from "../public/brand/jodu-icon.svg";
import { CATALOG } from "./catalog";

declare const __SURVEY_LANGUAGES__: Record<string, Record<string, string>>;

type Card = { title: string; line: string; time: string };

const params = new URLSearchParams(location.search);
const esc = (s: string) =>
  String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

function hasAnswers(draftKey: string): boolean {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey) || "null");
    return !!draft && Object.keys(draft.a || {}).length > 0;
  } catch {
    return false;
  }
}

function render(): void {
  const list = en.list;
  const cards = list.surveys as Record<string, Card>;
  const carried = new URLSearchParams(Array.from(params).filter(([key]) => key === "src" || key === "lang" || key.startsWith("utm_")));
  const query = carried.toString() ? `?${carried}` : "";
  (document.querySelector("#mark") as HTMLImageElement).src = markUrl;
  document.querySelector("#main")!.innerHTML = `<section class="intro">
      <p class="eyebrow">${esc(list.eyebrow)}</p>
      <h1>${esc(list.heading)}</h1>
      <p>${esc(list.line)}</p>
    </section>
    <ul class="cards">${Object.entries(CATALOG)
      .map(([id, survey]) => {
        const languages = Object.entries(__SURVEY_LANGUAGES__[id])
          .sort(([a], [b]) => (a === "en" ? -1 : b === "en" ? 1 : a.localeCompare(b)))
          .map(([code, name]) => `<span lang="${code}">${esc(name)}</span>`)
          .join(", ");
        return `<li><a class="card" href="${esc(survey.path + query)}">
          <h2>${esc(cards[id].title)}</h2>
          <p>${esc(cards[id].line)}</p>
          <p class="meta">${esc(cards[id].time)} · ${languages}</p>
        </a></li>`;
      })
      .join("")}</ul>`;
}

const unfinished = Object.values(CATALOG).filter(survey => hasAnswers(survey.draftKey));
if (!params.has("list") && unfinished.length === 1) location.replace(unfinished[0].path + location.search);
else render();
