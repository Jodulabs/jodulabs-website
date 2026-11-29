// One survey per page: one question per screen, the path picked by the role answer, follow-on questions shown by
// their show_if, ending with optional give-back choices and contact details. The definition file is identical to the
// API's copy; the API applies the same visibility rule and refuses answers to questions that were not shown.
// Every visible string comes from the survey's locales, then the shared locales/<code>.json.
import markUrl from "../public/brand/jodu-icon.svg";

declare const __SURVEY_LANGUAGES__: Record<string, Record<string, string>>;

type Condition = { q: string; any?: string[]; none?: string[] };
type Question = {
  type: "single" | "multi" | "text" | "dual" | "location";
  options?: string[];
  max?: number;
  exclusive?: string[];
  optional?: boolean;
  other_text?: boolean;
  max_length?: number;
  groups?: { key: string; options: string[] }[];
  states?: string[];
  show_if?: Condition[];
};
type ContactField = "name" | "phone" | "email" | "town";
export type Definition = {
  survey: string;
  version: number;
  role_question: string;
  questions: Record<string, Question>;
  paths: Record<string, string[]>;
  role_paths: Record<string, string>;
  contact: { wants: string[]; fields: ContactField[]; privacy_notice?: string };
};
export type Page = { path: string; draftKey: string; completionActions: boolean };
type Location = { state?: string; town?: string; pin?: string };
type Answer = string | string[] | Record<string, string>;
type Contact = { wants: string[] } & Record<ContactField, string>;
type Locale = Record<string, unknown>;
type Draft = Partial<{
  lang: string;
  step: number;
  a: Record<string, Answer>;
  contact: Partial<Contact>;
  submissionId: string;
  version: number;
  startedAt: string | null;
}>;

const GIVEBACK = "giveback";
const API = (import.meta.env.VITE_API_URL || "https://api.jodu.io").replace(/\/$/, "");
const SUBMIT_TIMEOUT_MS = 20000;
const OTHER = "other";
const MAX_TEXT = 2000;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const PIN = /^[1-9][0-9]{5}$/;
// The API's own checks, so a contact it would refuse can be fixed here instead of failing on submit.
const PHONE = /^[0-9+()\-\s]{6,30}$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const CONTACT_INPUTS: Record<ContactField, string> = {
  name: 'type="text" autocomplete="name" maxlength="100"',
  phone: 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30"',
  email: 'type="email" autocomplete="email" maxlength="254"',
  town: 'type="text" autocomplete="address-level2" maxlength="100"',
};
const otherKey = (id: string) => `${id}_other`;

const sharedLoaders = import.meta.glob<Locale>("./locales/*.json", { import: "default" });
const surveyLoaders = import.meta.glob<Locale>("./surveys/*/locales/*.json", { import: "default" });
const shared: Record<string, Locale> = {};
const own: Record<string, Locale> = {};

const params = new URLSearchParams(location.search);
const src = (params.get("src") || "").trim().slice(0, 200) || null;

let def: Definition;
let page: Page;
let LANGS: Record<string, string>;
let CODES: string[];

const emptyContact = (): Contact => ({ wants: [], name: "", phone: "", email: "", town: "" });
const state = {
  lang: "en",
  step: -1,
  a: {} as Record<string, Answer>,
  contact: emptyContact(),
  submissionId: uuid4(),
  startedAt: null as string | null,
  sending: false,
  failed: false,
  done: false,
};

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const esc = (s: string) =>
  String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

function uuid4(): string {
  // crypto.randomUUID is missing from older Android WebViews.
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function lookup(locale: Locale | undefined, path: string[]): string | undefined {
  let node: unknown = locale;
  for (const key of path) node = node && typeof node === "object" ? (node as Locale)[key] : undefined;
  return typeof node === "string" ? node : undefined;
}

/** A string from this survey, then the shared strings, in the current language, falling back to English. */
function text(...path: string[]): string {
  for (const locale of [own[state.lang], shared[state.lang], own.en, shared.en]) {
    const found = lookup(locale, path);
    if (found !== undefined) return found;
  }
  return "";
}
const t = (...path: string[]) => esc(text(...path));

/** Numbered paragraphs such as ui.introP1, ui.introP2, … */
function paras(prefix: string): string {
  let html = "";
  for (let n = 1; text("ui", `${prefix}${n}`); n++) html += `<p>${t("ui", `${prefix}${n}`)}</p>`;
  return html;
}

async function loadLocale(code: string): Promise<void> {
  if (own[code]) return;
  const sharedLoader = sharedLoaders[`./locales/${code}.json`];
  const [sharedLocale, ownLocale] = await Promise.all([
    sharedLoader ? sharedLoader() : Promise.resolve({}),
    surveyLoaders[`./surveys/${def.survey}/locales/${code}.json`](),
  ]);
  shared[code] = sharedLocale;
  own[code] = ownLocale;
}

function initialLang(draft: Draft | null): string {
  const asked = params.get("lang");
  if (asked && LANGS[asked]) return asked;
  if (draft?.lang && LANGS[draft.lang]) return draft.lang;
  for (const tag of navigator.languages || [navigator.language]) {
    const code = (tag || "").toLowerCase().split("-")[0];
    if (LANGS[code]) return code;
  }
  return "en";
}

function readDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(page.draftKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveDraft(): void {
  try {
    const { lang, step, a, contact, submissionId, startedAt } = state;
    localStorage.setItem(page.draftKey, JSON.stringify({ lang, step, a, contact, submissionId, version: def.version, startedAt }));
  } catch {
    /* private mode or full storage: answers stay in memory */
  }
}

function clearDraft(): void {
  try {
    localStorage.removeItem(page.draftKey);
  } catch {
    /* nothing to clear */
  }
}

/** A condition on a question that was hidden or left unanswered never holds. */
function holds(condition: Condition, shown: Set<string>): boolean {
  if (!shown.has(condition.q) || !(condition.q in state.a)) return false;
  const value = state.a[condition.q];
  const picked = Array.isArray(value) ? value : [value];
  if (condition.any) return condition.any.some(option => picked.includes(option));
  return !(condition.none || []).some(option => picked.includes(option));
}

/** The chosen role's path, keeping each question whose show_if conditions all hold; just the role question before one is chosen. */
function visiblePath(): string[] {
  const role = state.a[def.role_question];
  const pathName = typeof role === "string" ? def.role_paths[role] : undefined;
  if (!pathName) return [def.role_question];
  const shown = new Set<string>();
  for (const id of def.paths[pathName]) if ((def.questions[id].show_if || []).every(c => holds(c, shown))) shown.add(id);
  return Array.from(shown);
}
const steps = () => [...visiblePath(), GIVEBACK];

const includesOther = (value: Answer | undefined) => value === OTHER || (Array.isArray(value) && value.includes(OTHER));

/** Drop answers, and words typed beside "Other", that an earlier change has hidden. */
function prune(): void {
  const shown = new Set(visiblePath());
  for (const key of Object.keys(state.a)) {
    const base = key.endsWith("_other") ? key.slice(0, -"_other".length) : key;
    if (!shown.has(base) || (base !== key && !includesOther(state.a[base]))) delete state.a[key];
  }
}

const pinOk = (pin: string | undefined) => !pin?.trim() || PIN.test(pin.trim());

function answered(id: string): boolean {
  const q = def.questions[id];
  const v = state.a[id];
  if (q.type === "location") return !!(v as Location | undefined)?.state && pinOk((v as Location).pin);
  if (q.optional) return true;
  if (q.type === "single") return typeof v === "string";
  if (q.type === "multi") return Array.isArray(v) && v.length > 0;
  if (q.type === "dual") return !!v && (q.groups || []).every(g => (v as Record<string, string>)[g.key]);
  return true;
}

/** The shared-locale key of what stops the contact details being sent, if anything. */
function contactProblem(): string {
  const { wants, phone, email } = state.contact;
  if (!wants.length) return "";
  if (!phone.trim() && !email.trim()) return "needContact";
  if ((phone.trim() && !PHONE.test(phone.trim())) || (email.trim() && !EMAIL.test(email.trim()))) return "badContact";
  return "";
}

/** /survey with the list forced open, keeping the language and source for the next survey picked. */
function moreHref(): string {
  const query = new URLSearchParams({ list: "", lang: state.lang });
  if (src) query.set("src", src);
  return `/survey?${query}`;
}

const bar = (html: string) => ($("#bar").innerHTML = html);

function renderLanguages(): void {
  const group = $("#langs");
  group.hidden = CODES.length < 2;
  group.setAttribute("aria-label", text("ui", "languageLabel") || "Language");
  group.innerHTML = CODES.map(
    code =>
      `<button type="button" lang="${code}" data-lang="${code}" aria-pressed="${code === state.lang}">${esc(LANGS[code])}</button>`,
  ).join("");
  group.querySelectorAll<HTMLButtonElement>("button").forEach(b => (b.onclick = () => void setLang(b.dataset.lang!)));
}

async function setLang(code: string): Promise<void> {
  await loadLocale(code);
  state.lang = code;
  document.documentElement.lang = code;
  document.title = text("ui", "title") || document.title;
  $("#brand").setAttribute("aria-label", text("ui", "about") || "About Jodu");
  saveDraft();
  renderLanguages();
  render();
}

function advance(): void {
  state.step++;
  saveDraft();
  render();
  window.scrollTo(0, 0);
}

function render(): void {
  const main = $("#main");
  const all = steps();
  if (state.done) return renderThanks();
  if (state.step < 0) {
    $("#prog").style.width = "0%";
    $("#count").textContent = "";
    main.innerHTML = `<section class="intro">
      <p class="eyebrow">${t("ui", "eyebrow")}</p>
      <h1>${t("ui", "introTitle")}</h1>
      ${text("ui", "introSub") ? `<p class="sub">${t("ui", "introSub")}</p>` : ""}
      ${paras("introP")}<p>${t("ui", "introAnon")}</p>
      <p><a class="more" href="${esc(moreHref())}">${t("ui", "moreSurveys")}</a></p>
    </section>`;
    bar(`<button class="btn primary" id="go" type="button">${t("ui", "start")}</button>`);
    $("#go").onclick = () => {
      state.startedAt = state.startedAt || new Date().toISOString();
      advance();
    };
    return;
  }
  state.step = Math.min(state.step, all.length - 1);
  const id = all[state.step];
  $("#prog").style.width = (state.step / all.length) * 100 + "%";
  $("#count").textContent = state.a[def.role_question] ? `${state.step + 1} ${text("ui", "of")} ${all.length}` : "";
  if (id === GIVEBACK) return renderGiveback();

  const q = def.questions[id];
  let hint = t("questions", id, "hint");
  if (q.type === "single") hint = hint || t("ui", "pickOne");
  if (q.type === "multi") hint = (hint ? hint + " " : "") + (q.max ? t("ui", "pickUpTo").replace("{n}", String(q.max)) : t("ui", "pickAll"));
  if (q.optional) hint = (hint ? hint + " " : "") + `(${t("ui", "optional")})`;

  let body = "";
  if (q.type === "single" || q.type === "multi") {
    const v = state.a[id];
    const sel = q.type === "multi" ? ((v as string[]) || []) : [v];
    const full = !!q.max && sel.length >= q.max;
    body =
      `<div class="opts" role="${q.type === "single" ? "radiogroup" : "group"}" aria-labelledby="qt">` +
      (q.options || [])
        .map(o => {
          const on = sel.includes(o);
          return `<button type="button" class="opt ${q.type}" role="${q.type === "single" ? "radio" : "checkbox"}" id="o-${id}-${o}" data-v="${o}" aria-checked="${on}" aria-disabled="${full && !on}"><span class="box"></span><span>${t("questions", id, "options", o)}</span></button>`;
        })
        .join("") +
      `</div>` +
      (q.other_text && sel.includes(OTHER)
        ? `<input type="text" class="other-text" id="x-${id}" maxlength="300" aria-label="${t("questions", id, "options", OTHER)}" placeholder="${t("ui", "otherPlaceholder")}" value="${esc((state.a[otherKey(id)] as string) || "")}">`
        : "");
  } else if (q.type === "dual") {
    const v = (state.a[id] as Record<string, string>) || {};
    body = (q.groups || [])
      .map(
        g =>
          `<div class="group"><h3 id="g-${g.key}">${t("questions", id, "groups", g.key, "title")}</h3><div class="chips opts" role="radiogroup" aria-labelledby="g-${g.key}">` +
          g.options
            .map(
              o =>
                `<button type="button" class="opt single" role="radio" id="o-${id}-${g.key}-${o}" data-g="${g.key}" data-v="${o}" aria-checked="${v[g.key] === o}"><span class="box"></span><span>${t("questions", id, "groups", g.key, "options", o)}</span></button>`,
            )
            .join("") +
          `</div></div>`,
      )
      .join("");
  } else if (q.type === "text") {
    body = `<textarea id="t-${id}" aria-labelledby="qt" maxlength="${q.max_length || MAX_TEXT}" placeholder="${t("ui", "typeHere")}">${esc((state.a[id] as string) || "")}</textarea>`;
  } else if (q.type === "location") {
    body = locationFields(id, q);
  }

  main.innerHTML = `<section><h2 id="qt">${t("questions", id, "title")}</h2>${hint ? `<p class="hint">${hint}</p>` : ""}${body}</section>`;

  const showSkip = !!q.optional;
  bar(`<button class="btn" id="back" type="button">${t("ui", "back")}</button>
       ${showSkip ? `<button class="btn" id="skip" type="button">${t("ui", "skip")}</button>` : ""}
       <button class="btn primary" id="next" type="button" ${answered(id) ? "" : "disabled"}>${t("ui", "next")}</button>`);

  $("#back").onclick = () => {
    saveText(id);
    state.step--;
    saveDraft();
    render();
  };
  $("#next").onclick = () => {
    saveText(id);
    if (answered(id)) advance();
  };
  if (showSkip)
    $("#skip").onclick = () => {
      delete state.a[id];
      delete state.a[otherKey(id)];
      prune();
      advance();
    };
  main.querySelectorAll<HTMLButtonElement>(".opt").forEach(b => b.addEventListener("click", () => choose(id, b)));
  document.getElementById("x-" + id)?.addEventListener("input", event => {
    state.a[otherKey(id)] = (event.target as HTMLInputElement).value;
    saveDraft();
  });
  main.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-loc]").forEach(field => {
    field.addEventListener("input", () => setLocation(id, field.dataset.loc as keyof Location, field.value));
    field.addEventListener("change", () => showPinProblem(id));
  });
}

function locationFields(id: string, q: Question): string {
  const v = (state.a[id] as Location) || {};
  const name = (code: string) => text("states", code) || code;
  const states = (q.states || []).slice().sort((x, y) => name(x).localeCompare(name(y)));
  // Not autofilled: the question asks where the house is being built, which is often not where the person lives.
  return `<label class="f" for="l-state">${t("questions", id, "fields", "state")}</label>
    <select id="l-state" data-loc="state"><option value="">${t("ui", "choose")}</option>${states
      .map(code => `<option value="${code}"${v.state === code ? " selected" : ""}>${esc(name(code))}</option>`)
      .join("")}</select>
    <label class="f" for="l-town">${t("questions", id, "fields", "town")} (${t("ui", "optional")})</label>
    <input type="text" id="l-town" data-loc="town" maxlength="100" autocomplete="off" value="${esc(v.town || "")}">
    <label class="f" for="l-pin">${t("questions", id, "fields", "pin")} (${t("ui", "optional")})</label>
    <input type="text" id="l-pin" data-loc="pin" inputmode="numeric" maxlength="6" autocomplete="off" aria-describedby="l-pin-msg" value="${esc(v.pin || "")}">
    <p class="field-msg" id="l-pin-msg" role="status"></p>`;
}

function setLocation(id: string, key: keyof Location, value: string): void {
  state.a[id] = { ...((state.a[id] as Location) || {}), [key]: value } as Record<string, string>;
  saveDraft();
  $<HTMLButtonElement>("#next").disabled = !answered(id);
  if (pinOk((state.a[id] as Location).pin)) $("#l-pin-msg").textContent = "";
}

/** Shown once the PIN field is left, not while the digits are still being typed. */
function showPinProblem(id: string): void {
  $("#l-pin-msg").textContent = pinOk((state.a[id] as Location | undefined)?.pin) ? "" : text("ui", "pinInvalid");
}

function saveText(id: string): void {
  if (def.questions[id]?.type !== "text") return;
  const v = $<HTMLTextAreaElement>("#t-" + id).value.trim();
  if (v) state.a[id] = v;
  else delete state.a[id];
}

let advanceTimer: ReturnType<typeof setTimeout> | undefined;
function choose(id: string, b: HTMLButtonElement): void {
  if (b.getAttribute("aria-disabled") === "true") return;
  const q = def.questions[id];
  const v = b.dataset.v!;
  if (q.type === "single") {
    state.a[id] = v;
    if (v !== OTHER) delete state.a[otherKey(id)];
    prune();
    clearTimeout(advanceTimer);
    saveDraft();
    render();
    // Choosing "Other" waits so they can type before pressing Next.
    if (v === OTHER && q.other_text) return void document.getElementById("x-" + id)?.focus();
    const at = state.step;
    advanceTimer = setTimeout(() => {
      if (state.step === at) advance();
    }, 260);
    return;
  }
  if (q.type === "multi") {
    const exclusive = q.exclusive || [];
    let arr = ((state.a[id] as string[]) || []).slice();
    if (arr.includes(v)) arr = arr.filter(x => x !== v);
    else if (exclusive.includes(v)) arr = [v];
    else {
      arr = arr.filter(x => !exclusive.includes(x));
      if (!q.max || arr.length < q.max) arr.push(v);
    }
    state.a[id] = arr;
    if (!arr.includes(OTHER)) delete state.a[otherKey(id)];
  } else if (q.type === "dual") {
    state.a[id] = { ...((state.a[id] as Record<string, string>) || {}), [b.dataset.g!]: v };
  }
  prune();
  saveDraft();
  render();
  const typing = v === OTHER && document.getElementById("x-" + id);
  (typing || document.getElementById(b.id))?.focus();
}

function renderGiveback(): void {
  const c = state.contact;
  const { wants, fields, privacy_notice } = def.contact;
  $("#main").innerHTML = `<section>
    <h2 id="qt">${t("ui", "givebackTitle")}</h2>
    <p class="hint">${t("ui", "givebackP")} (${t("ui", "optional")})</p>
    <div class="opts" role="group" aria-labelledby="qt">${wants
      .map(
        w =>
          `<button type="button" class="opt multi" role="checkbox" id="o-giveback-${w}" data-v="${w}" aria-checked="${c.wants.includes(w)}"><span class="box"></span><span>${t("wants", w)}</span></button>`,
      )
      .join("")}</div>
    <div class="fields" ${c.wants.length ? "" : "hidden"}>
      ${fields.map(f => `<label class="f" for="c-${f}">${t("ui", f)}</label><input id="c-${f}" data-k="${f}" ${CONTACT_INPUTS[f]} value="${esc(c[f])}">`).join("")}
    </div>
    ${privacy_notice ? `<p class="privacy">${t("ui", "privacy")} <a href="https://jodu.io/privacy" target="_blank" rel="noopener">${t("ui", "privacyLink")}</a></p>` : ""}
    <div class="trap" aria-hidden="true"><label>Website <input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
    <p class="status" id="status" role="status"></p>
  </section>`;
  bar(`<button class="btn" id="back" type="button">${t("ui", "back")}</button>
       <button class="btn primary" id="submit" type="button"></button>`);
  $("#back").onclick = () => {
    state.step--;
    state.failed = false;
    saveDraft();
    render();
  };
  $("#submit").onclick = () => void submit();
  $("#main")
    .querySelectorAll<HTMLButtonElement>(".opt")
    .forEach(b =>
      b.addEventListener("click", () => {
        const w = b.dataset.v!;
        c.wants = c.wants.includes(w) ? c.wants.filter(x => x !== w) : wants.filter(x => x === w || c.wants.includes(x));
        saveDraft();
        renderGiveback();
        document.getElementById(b.id)?.focus();
      }),
    );
  $("#main")
    .querySelectorAll<HTMLInputElement>("input[data-k]")
    .forEach(input => {
      input.addEventListener("input", () => {
        c[input.dataset.k as ContactField] = input.value;
        saveDraft();
        updateSubmit();
      });
      input.addEventListener("change", updateSubmit);
    });
  updateSubmit();
}

function updateSubmit(): void {
  const button = $<HTMLButtonElement>("#submit");
  const status = $("#status");
  const problem = contactProblem();
  // A half-typed number is not reported until the field is left.
  const typing = !!document.activeElement?.matches("input[data-k]");
  button.disabled = state.sending || !!problem;
  button.innerHTML = state.sending ? t("ui", "sending") : state.failed ? t("ui", "retry") : t("ui", "submit");
  status.innerHTML = state.failed ? t("ui", "failed") : problem && !(problem === "badContact" && typing) ? t("ui", problem) : "";
}

/** The shown answers only, with typed text trimmed and empty location parts left out. */
function shownAnswers(): Record<string, Answer> {
  const shown = new Set(visiblePath());
  const out: Record<string, Answer> = {};
  for (const [key, value] of Object.entries(state.a)) {
    if (!shown.has(key.replace(/_other$/, ""))) continue;
    if (typeof value === "string") {
      if (value.trim()) out[key] = value.trim();
    } else if (def.questions[key]?.type === "location") {
      const loc = value as Location;
      out[key] = Object.fromEntries(
        (["state", "town", "pin"] as const).map(k => [k, (loc[k] || "").trim()]).filter(([, part]) => part),
      );
    } else out[key] = value;
  }
  return out;
}

function campaign(): Record<string, string> | null {
  const tags = Object.fromEntries(
    UTM_KEYS.map(key => [key, (params.get(key) || "").trim().slice(0, 100)]).filter(([, value]) => value),
  );
  return Object.keys(tags).length ? tags : null;
}

async function submit(): Promise<void> {
  if (state.sending || contactProblem()) return;
  const c = state.contact;
  const body = {
    submission_id: state.submissionId,
    survey: def.survey,
    version: def.version,
    lang: state.lang,
    src,
    started_at: state.startedAt,
    utm: campaign(),
    answers: shownAnswers(),
    contact: c.wants.length ? { wants: c.wants, ...Object.fromEntries(def.contact.fields.map(f => [f, c[f].trim()])) } : null,
    website: $<HTMLInputElement>("#website").value,
  };
  state.sending = true;
  state.failed = false;
  updateSubmit();
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), SUBMIT_TIMEOUT_MS);
  try {
    const response = await fetch(`${API}/api/survey`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: abort.signal,
    });
    if (!response.ok) throw new Error(`survey submit ${response.status}`);
    state.done = true;
    clearDraft();
  } catch {
    state.failed = true;
  } finally {
    clearTimeout(timer);
    state.sending = false;
  }
  if (state.done) render();
  else updateSubmit();
}

async function share(): Promise<void> {
  const url = `${location.origin}${page.path}?src=share`;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
    } catch {
      /* the share sheet was closed */
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    $("#status").textContent = text("ui", "linkCopied");
  } catch {
    $("#status").textContent = url;
  }
}

function renderThanks(): void {
  $("#prog").style.width = "100%";
  $("#count").textContent = "";
  const more = esc(moreHref());
  const actions = page.completionActions
    ? `<div class="actions">
        <a class="btn" href="${more}">${t("ui", "moreSurveys")}</a>
        <button class="btn" id="share" type="button">${t("ui", "share")}</button>
        <a class="btn" href="/company/">${t("ui", "returnHome")}</a>
      </div><p class="status" id="status" role="status"></p>`
    : `<p><a class="more" href="${more}">${t("ui", "moreSurveys")}</a></p>`;
  $("#main").innerHTML = `<section><h1>${t("ui", "thanksTitle")}</h1>${paras("thanksP")}${actions}</section>`;
  document.getElementById("share")?.addEventListener("click", () => void share());
  bar("");
  window.scrollTo(0, 0);
}

export async function run(definition: Definition, survey: Page): Promise<void> {
  def = definition;
  page = survey;
  LANGS = __SURVEY_LANGUAGES__[def.survey];
  CODES = Object.keys(LANGS).sort((a, b) => (a === "en" ? -1 : b === "en" ? 1 : a.localeCompare(b)));
  $<HTMLImageElement>("#mark").src = markUrl;
  let draft = readDraft();
  // Drafts saved before surveys had versions are home-design v1.
  if (draft && (draft.version ?? 1) !== def.version) {
    clearDraft();
    draft = null;
  }
  if (draft) {
    state.a = draft.a || {};
    state.contact = { ...emptyContact(), ...(draft.contact || {}) };
    state.step = typeof draft.step === "number" ? draft.step : -1;
    state.submissionId = draft.submissionId || state.submissionId;
    state.startedAt = draft.startedAt || null;
  }
  const lang = initialLang(draft);
  await Promise.all([loadLocale("en"), loadLocale(lang)]);
  await setLang(lang);
}
