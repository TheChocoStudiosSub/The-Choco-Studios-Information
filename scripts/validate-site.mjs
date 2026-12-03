import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const failures=[];
const pass=message=>console.log("PASS",message);
const fail=message=>failures.push(message);
const read=path=>existsSync(path)?readFileSync(path,"utf8"):"";
const required=[
"index.html","404.html","robots.txt","sitemap.xml","vercel.json","package.json",
"tcs-language.js","tcs-shell.js","tcs-community-widget.js","tcs-analytics.js",
"assets/css/official/tcs-site.css","assets/css/official/tcs-paper-treatment.css","assets/css/official/information-adapter.css",
"assets/js/main.js","assets/js/diagnostics.js","assets/js/features/panel-navigation.js","assets/js/features/preloader.js",
"components/header.html","components/hero.html","components/overview.html","components/about.html","components/projects.html",
"components/products.html","components/opensource.html","components/technology.html","components/safety.html","components/updates.html",
"components/contact.html","components/footer.html","data/site.js","data/products.js","data/navigation.js",
"scripts/build-site.mjs",".github/workflows/validate-site.yml"
];
for(const path of required)if(!existsSync(path))fail("Missing required file: "+path);
if(!failures.length)pass(required.length+" required files exist");

const index=read("index.html");
const componentPaths=required.filter(path=>path.startsWith("components/"));
const mainScript=read("assets/js/main.js");
const expectedPanels=["home","overview","about","work","ecosystem","opensource","technology","trust","updates","contact"];
for(const panel of expectedPanels)if(!index.includes('data-panel="'+panel+'"'))fail("Inline page panel is missing: "+panel);
if(mainScript.includes("data-component")||mainScript.includes("Component mount not found")||/fetch\\(["']\\/components\\//.test(mainScript))fail("Main script must not fetch legacy component fragments when the page markup is inline");
if(!mainScript.includes("initPanelNavigation()"))fail("Panel navigation must initialize from the inline page markup");
const content=index+"\n"+componentPaths.map(read).join("\n");
if(!/<html\s+lang="en"/i.test(index))fail("English must be the default document language");
if(!index.includes('data-i18n-page="information"'))fail("Shared Information page identity is missing");
if(!index.includes('rel="canonical" href="https://information.thechocostudios.bond/"'))fail("Canonical Information domain is missing");
if(!index.includes('tcs-language.js?v=20261203-official'))fail("Official shared language script is not loaded");
if(!index.includes("tcs-shell.js")&&!read("assets/js/main.js").includes('script.src="/tcs-shell.js'))fail("Official shell navigation script is not loaded");
const loaderStart=index.indexOf('id="tcs-intro-loader"'),shellStart=index.indexOf('<div class="site-shell">');
const loader=index.slice(loaderStart,shellStart);
if(loaderStart<0||shellStart<0||!loader.includes("tcs-intro-loader__wordmark"))fail("Official wordmark loader is missing");
for(const forbidden of ["tcs-intro-loader__counter","tcs-intro-loader__logo","<img","progress"])if(loader.includes(forbidden))fail("Disallowed loader element found: "+forbidden);
if(!loader.includes("tcs-intro-loader__curtain--top")||!loader.includes("tcs-intro-loader__curtain--bottom"))fail("Split curtain loader is incomplete");
if(!index.includes('href="/assets/css/official/tcs-site.css?v=20261203-official"')||!index.includes('href="/assets/css/official/tcs-paper-treatment.css?v=20261203-official"'))fail("Official visual system is not loaded");
for(const id of ["tcs-menu-toggle","tcs-sidebar","tcs-menu-backdrop","tcs-language-select","site-main"])if(!content.includes('id="'+id+'"'))fail("Missing official UI element: "+id);
if(!index.includes('src="/assets/js/features/preloader.js"')||!index.includes('src="/tcs-community-widget.js"')||!index.includes('src="/assets/js/diagnostics.js"'))fail("Required TCS interface scripts are missing");

const forbiddenItems=["mailto:","sidebar-caption","section-number","entry-index","tcs-intro-loader__counter","tcs-intro-loader__logo","the-choco-studios-official.vercel.app","prism-gaming-studios.vercel.app","Choco AI Help Center","Sara AI","TCS Gaming Store","Prism Gaming Studios","16 applications"];
for(const item of forbiddenItems)if(content.toLowerCase().includes(item.toLowerCase()))fail("Retired or disallowed public content remains: "+item);
if(/>\s*NAVIGATION\s*</i.test(content))fail("Generic NAVIGATION caption must not appear in the public interface");
const requiredLinks=["https://webdev.thechocostudios.bond/","https://thechocostudios.bond/ecosystem/sheeblink/","https://thechocostudios.bond/ecosystem/vornika/","https://ejidesign.thechocostudios.bond/","https://mail.google.com/mail/?view=cm"];
for(const link of requiredLinks)if(!content.includes(link))fail("Current official link missing: "+link);
if(!content.includes("Hasby Prasetya Saprudin")||!content.includes("December 12, 2023"))fail("Founder or founding date missing");
if(!content.includes("not a separately incorporated company")&&!content.includes("not a separate legal entity"))fail("Legal identity note missing");
if(!content.includes("TCS LinkGuard")||!content.includes("Vornika+-")||!content.includes("Sheeblink")||!content.includes("Eji Design"))fail("Current work and ecosystem data is incomplete");
if(!failures.length)pass("Current identity, ecosystem, official links, and retired-item exclusions are checked");

const language=read("tcs-language.js");
if(!language.includes('const KEY="tcs-language-v2"')||!language.includes('isInformationPage=document.body?.dataset?.i18nPage==="information"')||!language.includes('"info.nav.home":"Beranda"')||!language.includes('"info.about.legal.copy"'))fail("Shared EN/ID dictionary and preference are incomplete");
const community=read("tcs-community-widget.js");
for(const image of ["whatsapp-arabia.jpg","whatsapp-global.jpg","whatsapp-amerika-latin.jpg","whatsapp-officials.jpg"])if(!community.includes("https://thechocostudios.bond/assets/community/"+image))fail("Official community artwork missing: "+image);
const shell=read("tcs-shell.js");
if(!shell.includes('event.key === "Escape"')||!shell.includes("#tcs-menu-backdrop")||!shell.includes('sidebar.toggleAttribute("inert", !visible)'))fail("Mobile menu close, backdrop, and inert behavior are incomplete");
const preloader=read("assets/js/features/preloader.js");
for(const marker of ["is-ready","is-complete","is-opening","470","880","1460","2600","prefers-reduced-motion"])if(!preloader.includes(marker))fail("Official loader behavior missing: "+marker);
if(!failures.length)pass("Shared language, community assets, mobile sidebar, and loading sequence are checked");

let config;
try{config=JSON.parse(read("vercel.json"))}catch{fail("vercel.json is invalid JSON")}
if(config&&(config.buildCommand!=="npm run build"||config.outputDirectory!=="dist"))fail("Vercel must build with npm run build and publish dist/");
if(existsSync("netlify.toml")||existsSync("_headers")||existsSync("_redirects"))fail("Inactive hosting configuration remains in the repository root");
const workflow=read(".github/workflows/validate-site.yml");
if(!workflow.includes("npm run validate")||!workflow.includes("npm run build"))fail("GitHub Actions must validate and build the Vercel output");
if(!failures.length)pass("Vercel deployment configuration and CI workflow are checked");

const jsFiles=["tcs-language.js","tcs-shell.js","tcs-community-widget.js","tcs-analytics.js","assets/js/main.js","assets/js/diagnostics.js","assets/js/features/panel-navigation.js","assets/js/features/preloader.js","scripts/build-site.mjs","scripts/validate-site.mjs","data/site.js","data/products.js","data/navigation.js"];
for(const file of jsFiles){const result=spawnSync(process.execPath,["--check",file],{encoding:"utf8"});if(result.status!==0)fail("JavaScript syntax error in "+file+": "+(result.stderr||result.stdout))}
if(!failures.length)pass(jsFiles.length+" JavaScript files pass node --check");
try{
 const pkg=JSON.parse(read("package.json"));
 if(pkg.scripts?.validate!=="node scripts/validate-site.mjs"||pkg.scripts?.build!=="node scripts/build-site.mjs")fail("Package scripts are not wired to validation/build");
 const site=await import(new URL("../data/site.js",import.meta.url));
 const products=await import(new URL("../data/products.js",import.meta.url));
 const navigation=await import(new URL("../data/navigation.js",import.meta.url));
 if(site.site.founder!=="Hasby Prasetya Saprudin"||products.products.length!==5||navigation.navigation.length!==10)fail("Site, product, or navigation data is invalid");
}catch(error){fail("Data module validation failed: "+error.message)}
if(!failures.length)pass("Package and data modules are valid");

if(failures.length){console.error("\nVALIDATION FAILED");for(const item of failures)console.error("- "+item);process.exitCode=1}
else console.log("\nVALIDATION PASSED: content, official UI, bilingual preference, links, Vercel config, and code syntax.");
