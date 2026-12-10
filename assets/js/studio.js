/* Artificial Tool — Capture Studio bölümü: motor sekmeleri */
(function () {
  const tabs = document.querySelectorAll("#cs-tabs button");
  if (!tabs.length) return;
  const panes = document.querySelectorAll(".cs-pane");
  let auto = null, user = false;
  function show(e) {
    tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.e === e)));
    panes.forEach(p => p.classList.toggle("on", p.dataset.e === e));
  }
  tabs.forEach(b => b.addEventListener("click", () => { user = true; clearInterval(auto); show(b.dataset.e); }));
  const order = [...tabs].map(b => b.dataset.e);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = document.querySelector(".cs-panes");
  if (!reduce && "IntersectionObserver" in window && box) {
    new IntersectionObserver(es => {
      clearInterval(auto);
      if (es[0].isIntersecting && !user) auto = setInterval(() => {
        const cur = [...tabs].findIndex(b => b.getAttribute("aria-selected") === "true");
        show(order[(cur + 1) % order.length]);
      }, 7000);
    }, {threshold: .35}).observe(box);
  }
})();
