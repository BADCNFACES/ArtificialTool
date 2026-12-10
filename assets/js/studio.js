/* Artificial Tool — Capture Studio: motor sekmeleri (3B görüntüleyici capture3d.js'te) */
(function () {
  const tabs = document.querySelectorAll("#cs-tabs button");
  if (!tabs.length) return;
  const panes = document.querySelectorAll(".cs-pane");
  window.csEngine = "uv";
  tabs.forEach(b => b.addEventListener("click", () => {
    const e = b.dataset.e;
    tabs.forEach(x => x.setAttribute("aria-selected", String(x === b)));
    panes.forEach(p => p.classList.toggle("on", p.dataset.e === e));
    window.csEngine = e;
    window.dispatchEvent(new CustomEvent("cs:engine", { detail: e }));
  }));
})();
