// The surveys at jodu.io/survey are small pages of their own, built apart from the company site so a slow phone
// downloads only the survey. Output: dist/public/survey.html (the list), dist/public/survey/<page>.html and
// dist/public/survey-assets/.
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const root = path.resolve(import.meta.dirname, "client", "survey");

/** surveys/<id>/locales/<code>.json is a language of that survey; its "language" key names the language button. */
function languages(): Record<string, Record<string, string>> {
  const surveys = path.join(root, "surveys");
  return Object.fromEntries(
    fs.readdirSync(surveys).map(id => {
      const dir = path.join(surveys, id, "locales");
      const codes = fs
        .readdirSync(dir)
        .filter(file => file.endsWith(".json"))
        .map(file => [file.slice(0, -".json".length), JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8")).language]);
      return [id, Object.fromEntries(codes)];
    }),
  );
}

export default defineConfig({
  root,
  base: "/",
  envDir: import.meta.dirname,
  define: { __SURVEY_LANGUAGES__: JSON.stringify(languages()) },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist", "public"),
    emptyOutDir: false,
    assetsDir: "survey-assets",
    target: "es2019",
    rollupOptions: {
      input: {
        list: path.join(root, "survey.html"),
        "home-design": path.join(root, "survey", "home-design.html"),
        "home-construction": path.join(root, "survey", "home-construction.html"),
      },
    },
  },
  server: { port: 3100, strictPort: false, host: true },
});
