import { initPanelNavigation } from "./features/panel-navigation.js";
const components=[
{mount:"site-header",file:"components/header.html"},
{mount:"hero",file:"components/hero.html"},
{mount:"overview",file:"components/overview.html"},
{mount:"about",file:"components/about.html"},
{mount:"projects",file:"components/projects.html"},
{mount:"products",file:"components/products.html"},
{mount:"opensource",file:"components/opensource.html"},
{mount:"technology",file:"components/technology.html"},
{mount:"safety",file:"components/safety.html"},
{mount:"updates",file:"components/updates.html"},
{mount:"contact",file:"components/contact.html"},
{mount:"site-footer",file:"components/footer.html"}];
async function loadComponent(component){
 const mount=document.querySelector('[data-component="'+component.mount+'"]');
 if(!mount)throw new Error("Component mount not found: "+component.mount);
 const response=await fetch("/"+component.file,{credentials:"same-origin"});
 if(!response.ok)throw new Error("HTTP "+response.status+" while loading "+component.file);
 mount.innerHTML=await response.text();
}
function loadSharedShell(){return new Promise((resolve,reject)=>{const script=document.createElement("script");script.src="/tcs-shell.js?v=20261203-official";script.onload=resolve;script.onerror=()=>reject(new Error("The shared TCS navigation script could not be loaded."));document.body.appendChild(script);});}
function setCurrentYear(){const year=String(new Date().getFullYear());document.querySelectorAll("[data-current-year]").forEach(element=>element.textContent=year);}
try{
 await Promise.all(components.map(loadComponent));
 initPanelNavigation();
 await loadSharedShell();
 setCurrentYear();
 document.documentElement.dataset.tcsSiteReady="true";
 document.dispatchEvent(new Event("tcs:site-ready"));
}catch(error){
 console.error("[TCS Information] Page initialisation failed:",error);
 const main=document.getElementById("site-main");
 if(main)main.innerHTML='<section class="info-section info-error"><h1>Information is temporarily unavailable.</h1><p>Reload the page to try again. If the problem continues, use the official contact channel.</p><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=thechocostudios%40gmail.com&amp;su=Information%20Center%20Issue" target="_blank" rel="noopener noreferrer">Contact The Choco Studios</a></section>';
}