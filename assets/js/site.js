/* Artificial Tool — site davranışları v7 (dil, menü, video, CaptureUV, hub şeritleri, galeri, talep formu) */
(function () {
  "use strict";
  const S = window.SITE || {};
  const I = window.I18N || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));

  const LANGS = [
    ["tr", "Türkçe"], ["en", "English"], ["es", "Español"], ["de", "Deutsch"], ["fr", "Français"],
    ["it", "Italiano"], ["pt", "Português"], ["nl", "Nederlands"], ["pl", "Polski"], ["ar", "العربية"],
  ];
  // Sürüm şeritleri: [anahtar, açıldığı sürüm, (varsa) tamamının açıldığı sürüm]
  // (programdaki pages.py / edition_gate.py ile aynı)
  const HUBS = [
    ["league", "lite"], ["tournament", "lite"], ["team", "lite"], ["player", "lite"], ["manager", "lite"], ["referee", "lite"],
    ["transfer", "lite"], ["locale", "lite"], ["db", "lite"],
    ["kits", "standard"], ["crossdata", "standard"], ["io", "standard"], ["cranium", "standard"], ["scripts", "standard"],
    ["realism", "standard"], ["gameplay", "standard"], ["unlock", "standard"], ["modpack", "standard"],
    ["face", "standard", "ultimate"], ["stadium", "standard", "ultimate"],
    ["capture", "ultimate"], ["hair", "ultimate"], ["compdata", "ultimate"],
    ["broadcast", "ultimate", null, "soon"], ["career", "ultimate", null, "soon"],
  ];
  // "Yakında" iken tamamlananlar ve hâlâ yakında olanlar
  const DONE = ["capture", "hair", "unlock"];
  const SOON = ["broadcast", "career"];
  // CaptureUV açıları (programdaki SLOT_GRID düzeni)
  const SLOTS = [["lf", 0, 0], ["front", 0, 1], ["rf", 0, 2], ["left", 1, 0], ["chin", 1, 1], ["right", 1, 2],
    ["lb", 2, 0], ["back", 2, 1], ["rb", 2, 2], ["top", 3, 1]];
  const SLOT_YAW = {front: 0, lf: -40, rf: 40, left: -90, right: 90, lb: -135, rb: 135, back: 180, top: 0, chin: 0};

  let lang = "tr";
  function t(key) {
    for (const l of [lang, "en", "tr"]) {
      const d = I[l];
      if (d && d[key] !== undefined) return d[key];
    }
    return "";
  }
  window.T = t;

  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    let saved = "";
    try { saved = localStorage.getItem("at.lang") || ""; } catch (e) { /* özel pencere */ }
    const nav = (navigator.languages || [navigator.language || "tr"]).map(x => String(x).slice(0, 2).toLowerCase());
    for (const c of [q, saved, ...nav]) if (c && I[c]) return c;
    return "en";
  }

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => {
      let v = t(el.dataset.i18n);
      if (typeof v !== "string" || !v) return;
      if (/\.no$/.test(el.dataset.i18n)) v = v.replace(/^\s*\d+\s*·\s*/, "");   // numara ayrı yazılır
      el.textContent = v;
    });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $("#lang-cur").textContent = lang.toUpperCase();
    $$("#lang-list button").forEach(b => b.setAttribute("aria-current", String(b.dataset.l === lang)));
    const hot = $(".plan.hot"); if (hot) hot.dataset.hot = t("plan.hot");
    if (t("meta.title")) document.title = t("meta.title");
    const md = $('meta[name="description"]'); if (md && t("meta.desc")) md.content = t("meta.desc");
    renderHubs(); renderDone(); renderSlots(); renderPlans(); renderShots(); renderFaq(); togglePayer();
    document.dispatchEvent(new CustomEvent("at:lang", {detail: lang}));
  }

  function setLang(l) {
    lang = I[l] ? l : "en";
    try { localStorage.setItem("at.lang", lang); } catch (e) { /* yok */ }
    const u = new URL(location.href);
    u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
    apply();
  }

  // ------------------------------------------------------------ dil menüsü
  function buildLang() {
    const ul = $("#lang-list"), box = $("#lang");
    ul.innerHTML = LANGS.filter(([c]) => I[c]).map(([c, n]) =>
      `<li><button type="button" role="option" data-l="${c}"><span>${n}</span><small>${c.toUpperCase()}</small></button></li>`).join("");
    const btn = box.querySelector(":scope > button");
    btn.onclick = e => { e.stopPropagation(); const o = !box.classList.contains("open"); box.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
    ul.onclick = e => { const b = e.target.closest("[data-l]"); if (b) { setLang(b.dataset.l); box.classList.remove("open"); } };
    document.addEventListener("click", () => box.classList.remove("open"));
    document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
  }

  // ------------------------------------------------------------ menü
  function buildNav() {
    const nav = $("#nav");
    $("#menu-btn").onclick = () => nav.classList.toggle("open");
    nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
    const secs = $$("main section[id]");
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }), {rootMargin: "-45% 0px -50% 0px"});
    secs.forEach(s => io.observe(s));
  }

  // ------------------------------------------------------------ bağlantılar
  function links() {
    $$("[data-link]").forEach(a => { const u = S[a.dataset.link]; if (u) a.href = u; });
    const dl = $("#dl-btn");
    if (S.launcher) { dl.href = S.launcher; dl.removeAttribute("target"); }
    else {                                   // launcher henüz yok → "yakında"
      dl.removeAttribute("href"); dl.classList.add("off"); dl.setAttribute("aria-disabled", "true");
      const sp = dl.querySelector("[data-i18n]"); if (sp) sp.dataset.i18n = "cta.dlSoon";
    }
    $$("[data-bmc]").forEach(a => { a.href = (S.bmcLinks || {})[a.dataset.bmc] || S.bmc || "#"; });
    if (S.sales === false) {                 // satın alım kapalı → "yakında" (her sürüm aylık üyelik)
      $$("[data-bmc]").forEach(a => { a.removeAttribute("href"); a.classList.add("off"); a.setAttribute("aria-disabled", "true"); a.dataset.i18n = "plan.soon"; });
      $$("[data-pick]").forEach(a => { a.style.display = "none"; });
      const f = $("#req-form");
      if (f) {
        f.classList.add("is-closed");
        $$("input, textarea, button", f).forEach(x => { x.disabled = true; });
        const c = $("#f-closed"); if (c) c.hidden = false;
      }
    }
    $$("[data-pick]").forEach(a => a.addEventListener("click", e => {
      const r = $(`#req-form input[name=edition][value=${a.dataset.pick}]`);
      if (r) {
        e.preventDefault();
        r.checked = true; togglePayer();
        const u = new URL(location.href);              // paylaşılabilir: ?plan=<sürüm>#talep
        u.searchParams.set("plan", a.dataset.pick); u.hash = "talep";
        history.replaceState(null, "", u);
        const sec = $("#talep"); if (sec) sec.scrollIntoView({behavior: "smooth"});
      }
    }));
    // ?plan=<sürüm> ile gelince formda o sürüm seçili gelir (örn. ?plan=ultimateplus#talep)
    const qp = new URLSearchParams(location.search).get("plan");
    if (qp && /^[a-z]+$/.test(qp)) {
      const r = $(`#req-form input[name=edition][value=${qp}]`);
      if (r) { r.checked = true; togglePayer(); }
    }
  }

  // ------------------------------------------------------------ kayan şerit
  function initials(n) { return n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase(); }
  function chip(x, sub) {
    const img = x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy">` : `<span class="dot">${esc(initials(x.name))}</span>`;
    return `<span class="chip">${img}${esc(x.name)}<small>${esc(sub || "")}</small></span>`;
  }
  function marquee() {
    if (!$("#mq-teams")) return;            // kayan şerit kaldırıldı
    const teams = (S.teams || []).map(x => chip(x, x.league)).join("");
    const players = (S.players || []).map(x => chip(x, x.club)).join("");
    $("#mq-teams").innerHTML = teams + teams;
    $("#mq-players").innerHTML = players + players;
  }

  // ------------------------------------------------------------ video
  function ytId(v) {
    v = String(v || "").trim();
    const m = v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : "");
  }
  function video() {
    const id = ytId(S.youtube), box = $("#video-box");
    if (!id) return;
    $("#video-soon").remove();
    const poster = S.videoPoster || `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
    box.insertAdjacentHTML("beforeend", `<img src="${esc(poster)}" alt="" loading="lazy"><button class="play" type="button" aria-label="Play"><i><svg><use href="#i-play"/></svg></i></button><span class="cap" data-i18n="video.cap">${esc(t("video.cap"))}</span>`);
    box.querySelector(".play").onclick = () => {
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}" title="Artificial Tool" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    };
  }

  // ------------------------------------------------------------ hub'lar (sürüm şeritleri)
  function edName(e) { return {lite: "Lite", standard: t("ed.standard"), ultimate: "Ultimate"}[e] || e; }
  function hubCard(k, ed, full, extra) {
    const tags = t(`h.${k}.tags`);
    const badge = full ? `${edName(ed)} · ${edName(full)}` : edName(ed);
    return `<article class="hub${extra ? " " + extra : ""}">
      <header><h3>${esc(t(`h.${k}.t`))}</h3><span class="ed ${full || ed}">${esc(badge)}</span></header>
      <p>${esc(t(`h.${k}.p`))}</p>
      ${tags ? `<ul>${tags.split("·").map(s => `<li>${esc(s.trim())}</li>`).join("")}</ul>` : ""}</article>`;
  }
  function renderHubs() {
    const box = $("#lanes"); if (!box) return;
    const soonTag = `<span class="ed soon">${esc(t("tag.soon"))}</span>`;
    box.innerHTML = ["lite", "standard", "ultimate"].map((ed, i) => {
      const list = HUBS.filter(h => h[1] === ed || (ed === "ultimate" && h[2] === "ultimate"));
      const tiles = list.map(([k, e, full, flag]) => {
        const partial = full && ed !== full;
        const note = flag === "soon" ? soonTag : partial ? `<span class="ed ${full}">→ ${esc(edName(full))}</span>` : "";
        return `<div class="tile${flag === "soon" ? " is-soon" : ""}"><div class="tile-top"><b>${esc(t(`h.${k}.t`))}</b>${note}</div><p>${esc(t(`h.${k}.p`))}</p></div>`;
      }).join("");
      return `<div class="lane ${ed} rv is-in">
        <div class="lane-head"><span class="ed ${ed}">${esc(edName(ed))}</span><h3>${esc(t("lane." + ed))}</h3>
          ${i ? `<p>${esc(t("lane.inc"))}</p>` : ""}<b class="lane-n">${list.length}</b></div>
        <div class="tiles">${tiles}</div></div>`;
    }).join("");
  }
  function renderDone() {
    const card = (k, i, soon) => {
      const h = HUBS.find(x => x[0] === k) || [k, "ultimate"];
      const ed = h[2] || h[1];
      return `<article class="hub dn${i === 0 && !soon ? " lead" : ""}${soon ? " is-soon" : ""}">
        ${soon ? "" : `<span class="ok"><svg><use href="#i-check"/></svg>${esc(t("tag.done"))}</span>`}
        <header><h3>${esc(t(`h.${k}.t`))}</h3><span class="ed ${ed}">${esc(edName(ed))}</span></header>
        <p>${esc(t(`h.${k}.p`))}</p>
        ${i === 0 && !soon ? `<a class="more" href="#captureuv">CaptureUV <svg><use href="#i-arrow"/></svg></a>` : ""}</article>`;
    };
    const box = $("#done"); if (box) box.innerHTML = DONE.map((k, i) => card(k, i, false)).join("");
    const sb = $("#soon"); if (sb) sb.innerHTML = SOON.map((k, i) => card(k, i, true)).join("");
  }

  // ------------------------------------------------------------ CaptureUV
  function renderSlots() {
    const box = $("#slots"); if (!box) return;
    box.innerHTML = SLOTS.map(([k]) => {
      const yaw = SLOT_YAW[k], tilt = k === "top" ? -1 : k === "chin" ? 1 : 0;
      return `<span class="chip s-${k}"><svg viewBox="0 0 40 40" aria-hidden="true"><g style="transform:rotate(${yaw}deg);transform-origin:20px 22px">
        <circle cx="20" cy="22" r="10" class="hd"/><path d="M20 12 l-3.2 -4.4 h6.4z" class="ns"/></g>
        ${tilt ? `<path d="${tilt < 0 ? "M20 3v6m-3-3 3 3 3-3" : "M20 39v-6m-3 3 3-3 3 3"}" class="ar"/>` : ""}</svg>${esc(t("sl." + k))}</span>`;
    }).join("");
  }
  function cuv() {
    const seg = $("#view-seg"), st = $("#view-stage");
    if (seg && st) seg.onclick = e => {
      const b = e.target.closest("[data-v]"); if (!b) return;
      $$("[data-v]", seg).forEach(x => x.setAttribute("aria-selected", String(x === b)));
      $$("img[data-v]", st).forEach(im => im.classList.toggle("on", im.dataset.v === b.dataset.v));
    };
    const box = $("#cuv-video"); if (!box) return;
    const C = S.captureuv || {};
    const yt = ytId(C.youtube);
    box.querySelector(".play").onclick = () => {
      if (yt) {
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&hl=${lang}" title="CaptureUV" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      } else {
        box.innerHTML = `<video src="${esc(C.video || "assets/captureuv/trailer.mp4")}" poster="${esc(C.poster || "assets/captureuv/poster.jpg")}" controls autoplay playsinline preload="auto"></video>`;
      }
    };
  }

  // ------------------------------------------------------------ sürümler
  function renderPlans() {
    $$("[data-list]").forEach(ul => {
      const items = t(ul.dataset.list) || [];
      ul.innerHTML = items.map((x, i) => `<li class="${i === 0 && ul.dataset.list !== "pl.lite" ? "inc" : ""}">${esc(x)}</li>`).join("");
    });
    const P = S.prices || {}, PER = S.periods || {};
    ["lite", "standard", "ultimate", "ultimateplus"].forEach(k => {
      const per = t(PER[k] === "year" ? "plan.year" : "plan.month");
      const el = $(`[data-price="${k}"]`);
      if (el) el.innerHTML = P[k] ? `${esc(P[k])} <small>${esc(per)}</small>` : `<small>${esc(t("plan.seeBmc"))}</small>`;
      $$(`[data-price-mini="${k}"]`).forEach(s => {
        s.textContent = P[k] ? `${P[k]} ${per}` : t("plan.paidShort");
      });
    });
  }

  // ------------------------------------------------------------ görüntüler
  // Görüntüler: assets/screens/1.png, 2.png, 3.jpg … sırayla bulunur (yazı yok, istediğin kadar resim)
  let shots = [], cur = 0, shotsShown = 12, shotsFound = null;
  const SHOT_EXT = ["png", "jpg", "jpeg", "webp"];
  async function findShots() {
    if (Array.isArray(S.screenshots)) return S.screenshots.map(x => (typeof x === "string" ? x : x.src));
    const dir = (typeof S.screenshots === "string" && S.screenshots !== "auto" ? S.screenshots : "assets/screens/").replace(/\/?$/, "/");
    const head = u => fetch(u, {method: "HEAD"}).then(r => r.ok ? u : null).catch(() => null);
    const one = async i => { for (const e of SHOT_EXT) { const u = await head(`${dir}${i}.${e}`); if (u) return u; } return null; };
    const out = []; let miss = 0;
    for (let i = 1; i <= 500 && miss < 3; i += 12) {          // 12'şer paralel; 3 boş grup → dur
      const got = await Promise.all(Array.from({length: 12}, (_, k) => one(i + k)));
      const hits = got.filter(Boolean);
      out.push(...hits); miss = hits.length ? 0 : miss + 1;
      if (hits.length && got.lastIndexOf(null) > got.lastIndexOf(hits[hits.length - 1])) break;   // dizinin sonu
    }
    return out;
  }
  // görüntüler: kaydırmalı slayt (oklar, noktalar, kendiliğinden ilerler)
  let gTimer = null;
  function renderShots() {
    const box = $("#shots"); if (!box) return;
    if (shotsFound === null) {
      shotsFound = [];
      findShots().then(list => { shotsFound = list; renderShots(); });
      return;
    }
    shots = shotsFound;
    $("#goruntuler").hidden = !shots.length;
    if (!shots.length) return;
    if (box.children.length !== shots.length) {
      box.innerHTML = shots.map((src, i) =>
        `<figure class="slide" data-i="${i}"><img src="${esc(src)}" alt="" loading="${i < 3 ? "eager" : "lazy"}"></figure>`).join("");
      $("#g-dots").innerHTML = shots.map((_, i) => `<button type="button" data-d="${i}" aria-label="${i + 1}"></button>`).join("");
    }
    gDots();
  }
  function gIndex() {
    const box = $("#shots"), sl = box.children[0];
    if (!sl) return 0;
    const step = sl.getBoundingClientRect().width + 12;
    return Math.round(Math.abs(box.scrollLeft) / step);
  }
  function gGo(i) {
    const box = $("#shots"), n = shots.length; if (!n) return;
    cur = (i + n) % n;
    const sl = box.children[cur];
    if (sl) box.scrollTo({left: sl.offsetLeft - box.offsetLeft - (box.clientWidth - sl.clientWidth) / 2, behavior: "smooth"});
    gDots();
  }
  function gDots() { $$("#g-dots button").forEach((b, k) => b.classList.toggle("on", k === cur)); }
  function gAuto(on) {
    clearInterval(gTimer);
    if (on && !matchMedia("(prefers-reduced-motion: reduce)").matches) gTimer = setInterval(() => gGo(cur + 1), 4500);
  }
  function lightbox() {
    const lb = $("#lb"), box = $("#shots");
    const show = i => { if (!shots.length) return; cur = (i + shots.length) % shots.length; $("#lb-img").src = shots[cur]; $("#lb-cap").textContent = `${cur + 1} / ${shots.length}`; lb.classList.add("on"); gAuto(false); };
    box.addEventListener("click", e => { const f = e.target.closest("[data-i]"); if (f) show(+f.dataset.i); });
    box.addEventListener("scroll", () => { clearTimeout(box._t); box._t = setTimeout(() => { cur = gIndex(); gDots(); }, 120); }, {passive: true});
    $("#g-dots").addEventListener("click", e => { const d = e.target.closest("[data-d]"); if (d) { gGo(+d.dataset.d); gAuto(true); } });
    const rtl = () => lang === "ar";
    $("#gallery .g-nav.prev").addEventListener("click", () => { gGo(cur + (rtl() ? 1 : -1)); gAuto(true); });
    $("#gallery .g-nav.next").addEventListener("click", () => { gGo(cur + (rtl() ? -1 : 1)); gAuto(true); });
    const g = $("#gallery");
    g.addEventListener("mouseenter", () => gAuto(false));
    g.addEventListener("mouseleave", () => gAuto(true));
    if ("IntersectionObserver" in window) new IntersectionObserver(es => gAuto(es[0].isIntersecting && !lb.classList.contains("on"))).observe(g);
    lb.addEventListener("click", e => {
      if (e.target.closest(".prev")) return show(cur - 1);
      if (e.target.closest(".next")) return show(cur + 1);
      if (e.target === lb || e.target.closest("[data-close]")) { lb.classList.remove("on"); gGo(cur); gAuto(true); }
    });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") { lb.classList.remove("on"); gAuto(true); }
      if (e.key === "ArrowRight") show(cur + (lang === "ar" ? -1 : 1));
      if (e.key === "ArrowLeft") show(cur + (lang === "ar" ? 1 : -1));
    });
  }

  // ------------------------------------------------------------ SSS
  function renderFaq() {
    const qa = t("faq") || [];
    $("#faq").innerHTML = qa.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  }

  // ------------------------------------------------------------ talep formu
  function edition() { const r = $("#req-form input[name=edition]:checked"); return r ? r.value : "ultimate"; }   // lite | standard | ultimate | ultimateplus
  function togglePayer() { const f = $("#f-payer"); if (f) f.style.display = ""; }   // her sürüm ücretli (aylık üyelik)
  function form() {
    const f = $("#req-form"), msg = $("#form-msg"), send = $("#f-send");
    f.addEventListener("change", e => { if (e.target.name === "edition") togglePayer(); });
    const err = k => { msg.className = "form-msg err"; msg.textContent = t("err." + k) || t("err.GENERIC"); };
    f.addEventListener("submit", async e => {
      e.preventDefault();
      msg.className = "form-msg"; msg.textContent = "";
      const ed = edition();
      const email = $("#email").value.trim(), email2 = $("#email2").value.trim();
      const payer = $("#payer").value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return err("BAD_EMAIL");
      if (email.toLowerCase() !== email2.toLowerCase()) return err("MISMATCH");
      if (!payer) return err("NO_PAYER");
      if (!$("#consent").checked) return err("CONSENT");
      send.disabled = true; send.querySelector("span").textContent = t("f.sending");
      try {
        const res = await fetch((S.api || "").replace(/\/+$/, "") + "/v1/request", {
          method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"},
          body: JSON.stringify({edition: ed, email, payer, ref: $("#ref").value.trim(), discord: $("#discord").value.trim(),
            note: $("#note").value.trim(), lang, website: f.website.value})});
        const r = await res.json();
        if (!r.ok) throw new Error(r.error || "GENERIC");
        f.innerHTML = `<div class="done"><span class="pill"><b>OK</b>${esc(t("f.okTitle"))}</span><b class="grad-text mono">${esc(r.code)}</b><p class="muted">${esc(t("f.okText"))}</p></div>`;
      } catch (ex) {
        err(String(ex.message || "").match(/^[A-Z_]+$/) ? ex.message : "NETWORK");
        send.disabled = false; send.querySelector("span").textContent = t("f.send");
      }
    });
  }

  // ------------------------------------------------------------ ek token talebi
  function tokenForm() {
    const f = $("#tk-form");
    if (!f) return;
    const msg = $("#tk-msg"), send = $("#tk-send");
    const err = k => { msg.className = "form-msg err"; msg.textContent = t("err." + k) || t("err.GENERIC"); };
    f.addEventListener("submit", async e => {
      e.preventDefault();
      msg.className = "form-msg"; msg.textContent = "";
      const key = $("#tk-key").value.trim().toUpperCase(), email = $("#tk-email").value.trim(), payer = $("#tk-payer").value.trim();
      const qty = parseInt($("#tk-qty").value, 10) || 0;
      if (!/^[A-Z0-9]{5}(-?[A-Z0-9]{5}){3}$/.test(key)) return err("KEY_NOT_FOUND");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return err("BAD_EMAIL");
      if (!payer) return err("NO_PAYER");
      if (qty < 1) return err("BAD_QTY");
      send.disabled = true; send.querySelector("span").textContent = t("f.sending");
      try {
        const res = await fetch((S.api || "").replace(/\/+$/, "") + "/v1/token_request", {
          method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"},
          body: JSON.stringify({key, email, payer, qty, note: $("#tk-note").value.trim(), lang, website: f.website.value})});
        const r = await res.json();
        if (!r.ok) throw new Error(r.error || "GENERIC");
        f.innerHTML = `<div class="done"><span class="pill"><b>OK</b>${esc(t("tk.okTitle"))}</span><b class="grad-text mono">${esc(r.code)}</b><p class="muted">${esc(t("tk.okText"))}</p></div>`;
      } catch (ex) {
        err(String(ex.message || "").match(/^[A-Z_]+$/) ? ex.message : "NETWORK");
        send.disabled = false; send.querySelector("span").textContent = t("tk.send");
      }
    });
  }

  // ------------------------------------------------------------ belirme
  function reveal() {
    if (!("IntersectionObserver" in window)) { $$(".rv").forEach(x => x.classList.add("is-in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      {rootMargin: "0px 0px -8% 0px"});
    $$(".rv").forEach(x => io.observe(x));
  }


  // ------------------------------------------------------------ TR büyük harf
  // Türkçe sayfada büyük harfe çevrilen başlıklarda yabancı adlar "LİTE", "KİTS" olmasın:
  // bu kelimeleri lang="en" ile sar (yalnız i harfi içeren yabancı adlar).
  const EN_WORDS = ["Lite", "Ultimate", "Kits", "Cranium", "Scripts", "Artificial", "ArtFaceial", "Editor", "Realism", "Studio", "Tifo",
    "Stadium", "Hair", "Rating", "Wireframe", "Unlock", "Import", "Premier", "League", "LaLiga", "Liga", "Real", "Madrid", "Borussia", "Bayern", "Juventus", "Inter",
    "Paris", "Saint", "Germain", "City", "Liverpool", "Kylian", "Erling", "Florian", "Wirtz", "Vitinha", "Victor", "Osimhen", "Muriqi",
    "Cristiano", "Mohamed", "Mikel", "Arteta", "Cruijff", "Brasil", "Napoli", "Serie", "Ligue", "Bundesliga", "Eredivisie", "Champions",
    "Mbappé", "Vlahović", "Dušan", "Saka", "Haaland", "Salah", "Nassr", "Mallorca", "Gameplay", "Comp", "Hub", "Tool", "Launcher"];
  const EN_RE = new RegExp("(?<![\\p{L}])(" + EN_WORDS.join("|") + ")(?![\\p{L}])", "gu");
  let enQueued = false;
  function enWrap() {
    enQueued = false;
    if (lang !== "tr") return;
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n =>
      (n.parentElement && !n.parentElement.closest("script,style,textarea,input,[lang=en]") && /[iI]/.test(n.data)
        && getComputedStyle(n.parentElement).textTransform === "uppercase" && (EN_RE.lastIndex = 0, EN_RE.test(n.data)))
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    for (const n of nodes) {
      const f = document.createDocumentFragment(); let last = 0; EN_RE.lastIndex = 0;
      n.data.replace(EN_RE, (m, w, i) => {
        if (i > last) f.append(n.data.slice(last, i));
        const sp = document.createElement("x-en"); sp.setAttribute("lang", "en"); sp.textContent = m; f.append(sp); last = i + m.length; return m;
      });
      if (last < n.data.length) f.append(n.data.slice(last));
      n.replaceWith(f);
    }
  }
  function queueEn() { if (!enQueued && lang === "tr") { enQueued = true; requestAnimationFrame(enWrap); } }
  try { new MutationObserver(queueEn).observe(document.body, {childList: true, subtree: true, characterData: true}); } catch (e) { /* eski tarayıcı */ }

  lang = pickLang();
  buildLang(); buildNav(); links(); marquee(); lightbox(); form(); tokenForm(); cuv();
  apply(); video(); reveal(); queueEn();

  // 3D modülü (CDN) yüklenemezse vitrinde hata göster
  setTimeout(() => {
    if (window.__at3d) return;
    const st = $("#v-state");
    const sub = location.protocol === "file:"
      ? "Sayfa dosyadan açıldı; tarayıcı 3D modülünü engelliyor. Önizleme için Artificial Tool Admin klasöründeki 11_Site_Onizle.bat'ı çalıştır."
      : t("v.error");
    if (st) { st.style.display = "grid"; st.innerHTML = `<div><b>${esc(t("v.errorTitle"))}</b><span>${esc(sub)}</span></div>`; }
  }, 9000);
})();
