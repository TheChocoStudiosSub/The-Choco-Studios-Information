import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist");
const files = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "vercel.json",
  "tcs-language.js",
  "tcs-shell.js",
  "tcs-community-widget.js",
  "tcs-analytics.js",
  "assets/css/official/tcs-site.css",
  "assets/css/official/tcs-paper-treatment.css",
  "assets/css/official/information-adapter.css",
  "assets/js/main.js",
  "assets/js/diagnostics.js",
  "assets/js/features/panel-navigation.js",
  "assets/js/features/preloader.js"
];
const directories = ["components", "data"];

for (const file of files) {
  if (!existsSync(path.join(root, file))) throw new Error("Required public file missing: " + file);
}
for (const directory of directories) {
  if (!existsSync(path.join(root, directory))) throw new Error("Required public directory missing: " + directory);
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const file of files) {
  const destination = path.join(output, file);
  mkdirSync(path.dirname(destination), { recursive: true });
  cpSync(path.join(root, file), destination);
}
for (const directory of directories) {
  cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
}

const requiredOutput = files.filter(file => file !== "vercel.json")
  .concat([
    "components/header.html","components/hero.html","components/overview.html",
    "components/about.html","components/projects.html","components/products.html",
    "components/opensource.html","components/technology.html","components/safety.html",
    "components/updates.html","components/contact.html","components/footer.html"
  ]);
const missing = requiredOutput.filter(file => !existsSync(path.join(output, file)));
if (missing.length) {
  rmSync(output, { recursive: true, force: true });
  throw new Error("Production bundle is incomplete: " + missing.join(", "));
}

const html = readFileSync(path.join(output, "index.html"), "utf8");
if (!html.includes('class="tcs-intro-loader__wordmark"') ||
    html.includes("tcs-intro-loader__counter") || html.includes("tcs-intro-loader__logo")) {
  rmSync(output, { recursive: true, force: true });
  throw new Error("The Official wordmark-only loader is not configured correctly.");
}
for (const forbidden of ["netlify.toml","_headers","_redirects","products","node_modules","scripts"]) {
  if (existsSync(path.join(output, forbidden))) {
    rmSync(output, { recursive: true, force: true });
    throw new Error("Inactive or internal file leaked into production: " + forbidden);
  }
}
const config = JSON.parse(readFileSync(path.join(root, "vercel.json"), "utf8"));
if (config.buildCommand !== "npm run build" || config.outputDirectory !== "dist") {
  throw new Error("Vercel build/output settings do not match the production bundle.");
}
console.log("BUILD PASSED: Vercel static output assembled in dist/.");
console.log("Included: official TCS interface, bilingual Information Center, community, analytics, diagnostics, and current content.");
console.log("Excluded: retired product pages, Netlify configuration, and unused legacy visual systems.");
