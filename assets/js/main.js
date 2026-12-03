import { initPanelNavigation } from "./features/panel-navigation.js";

function loadSharedShell() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/tcs-shell.js?v=20261203-official";
    script.onload = resolve;
    script.onerror = () => reject(new Error("The shared TCS navigation script could not be loaded."));
    document.body.appendChild(script);
  });
}

function setCurrentYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = year;
  });
}

try {
  const panels = document.querySelectorAll("#site-main > [data-panel]");
  if (!panels.length) {
    throw new Error("No inline Information Center panels were found.");
  }

  // The production page already contains its complete panel markup in index.html.
  // Do not fetch the legacy component fragments: no component mount points exist.
  initPanelNavigation();
  await loadSharedShell();
  setCurrentYear();

  document.documentElement.dataset.tcsSiteReady = "true";
  document.dispatchEvent(new Event("tcs:site-ready"));
} catch (error) {
  console.error("[TCS Information] Page initialisation failed:", error);
  const main = document.getElementById("site-main");
  if (main) {
    main.innerHTML = '<section class="info-section info-error"><h1>Information is temporarily unavailable.</h1><p>Reload the page to try again. If the problem continues, use the official contact channel.</p><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=thechocostudios%40gmail.com&amp;su=Information%20Center%20Issue" target="_blank" rel="noopener noreferrer">Contact The Choco Studios</a></section>';
  }
}
