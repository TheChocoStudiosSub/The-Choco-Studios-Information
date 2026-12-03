(() => {
  const loader = document.querySelector("#tcs-intro-loader");
  const shell = document.querySelector(".site-shell");
  if (!loader || !shell) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const showPage = () => {
    shell.removeAttribute("inert");
    loader.hidden = true;
  };

  if (reducedMotion.matches) {
    showPage();
    return;
  }

  shell.setAttribute("inert", "");
  requestAnimationFrame(() => loader.classList.add("is-ready"));

  window.setTimeout(() => loader.classList.add("is-complete"), 470);
  window.setTimeout(() => {
    loader.classList.add("is-opening");
    shell.removeAttribute("inert");
  }, 880);
  window.setTimeout(showPage, 1460);

  // Never leave the page covered if animation timers are interrupted.
  window.setTimeout(showPage, 2600);
})();