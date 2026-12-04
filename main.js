(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const me = (a) => esc(a).replace(/Mohit Shridhar(\*?)/g, "<b>Mohit Shridhar$1</b>");
  const linkRow = (links) =>
    Object.entries(links || {})
      .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${k}</a>`)
      .join("");
  const paper = (p) => p.links.arXiv || p.links.pdf || p.links.abstract || p.links.website;
  const primary = (p) => p.links.website || p.links.arXiv || p.links.abstract || p.links.pdf;

  // Thumbnail media: looping clip, animated TextWorld transcript, or still image
  const TW = [
    ["o", "You are in the middle of a room. Looking around you, you see a diningtable, a stove, a microwave, and a cabinet."],
    ["o", "Your task is to: put a pan on the diningtable."],
    ["i", "go to the cabinet"],
    ["o", "You arrive at the cabinet. The cabinet is closed."],
    ["i", "open the cabinet"],
    ["o", "The cabinet is empty."],
  ];
  const media = (p) => {
    if (p.video) return `<video muted loop playsinline preload="none" poster="${p.thumb}" data-src="${p.video}"></video>`;
    if (p.textworld) return `<div class="tw" aria-label="TextWorld transcript"><div class="tw-body"></div></div>`;
    return `<img src="${p.thumb}" alt="" loading="lazy">`;
  };

  // Selected work
  $("#featured").innerHTML = S.publications
    .filter((p) => p.featured)
    .map((p) => {
      const href = primary(p);
      return `
      <article class="feat reveal">
        <a class="thumb" href="${esc(href)}" target="_blank" rel="noopener">${media(p)}</a>
        <div>
          <h4><a href="${esc(href)}" target="_blank" rel="noopener">${esc(p.title)}</a></h4>
          <p class="authors">${me(p.authors)}</p>
          ${p.blurb ? `<p class="blurb">${esc(p.blurb)}</p>` : ""}
          <span class="venue">${esc(p.venue)}</span>
          <div class="plinks">${linkRow(p.links)}</div>
        </div>
      </article>`;
    })
    .join("");

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Play clips only while visible
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      if (!reduceMotion) v.play().catch(() => {});
    } else v.pause();
  }), { threshold: 0.25 });
  document.querySelectorAll(".thumb video").forEach((v) => vio.observe(v));

  // TextWorld transcript: types out, holds, restarts
  document.querySelectorAll(".tw-body").forEach((body) => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let visible = false;
    new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(body);
    const draw = (n, partial) => {
      body.innerHTML = TW.slice(0, n).map(([k, t], i) => {
        const txt = i === n - 1 && partial != null ? t.slice(0, partial) : t;
        return `<p class="${k}">${k === "i" ? "&gt; " : ""}${esc(txt)}${i === n - 1 && partial != null ? '<span class="cur"></span>' : ""}</p>`;
      }).join("");
    };
    if (reduceMotion) return draw(TW.length);
    (async function loop() {
      for (;;) {
        for (let n = 1; n <= TW.length; n++) {
          const [k, t] = TW[n - 1];
          if (k === "i") { for (let c = 0; c <= t.length; c++) { while (!visible) await sleep(300); draw(n, c); await sleep(55); } }
          else { draw(n, t.length); }
          await sleep(k === "i" ? 350 : 900);
        }
        await sleep(2600);
      }
    })();
  });

  // Publication list
  const order = { conference: 0, journal: 1, preprint: 2, workshop: 3, thesis: 4 };
  const sorted = [...S.publications].sort((a, b) => b.year - a.year || order[a.type] - order[b.type]);

  function renderPubs(filter) {
    const list = sorted.filter((p) =>
      filter === "all" ? true : filter === "workshop" ? p.type === "workshop" || p.type === "thesis" : p.type === filter
    );
    let last = null;
    $("#publist").innerHTML = list
      .map((p) => {
        const dup = p.year === last;
        last = p.year;
        const href = paper(p);
        const title = href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
        return `
        <li class="pub${p.featured ? " star" : ""}${href ? " linked" : ""}"${href ? ` data-href="${esc(href)}"` : ""}>
          <div class="yr${dup ? " dup" : ""}">${p.year}</div>
          <div>
            <div class="t">${title}</div>
            <div class="a">${me(p.authors)}</div>
            <div class="v"><span>${esc(p.venue)}</span>${p.award ? `<span class="award">✦ ${esc(p.award)}</span>` : ""}<span class="plinks">${linkRow(p.links)}</span></div>
          </div>
        </li>`;
      })
      .join("");
  }
  renderPubs("all");
  // Clicking anywhere on a publication row opens its arXiv page / PDF
  $("#publist").addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const li = e.target.closest("li.linked");
    if (li && !getSelection().toString()) window.open(li.dataset.href, "_blank", "noopener");
  });
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
    renderPubs(b.dataset.f);
  });

  // Experience / education
  const row = (x, i) => `
    <li class="${i === 0 && /now/.test(x.dates) ? "now" : ""}">
      <div>
        <div class="org">${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.org)}</a>` : esc(x.org)}</div>
        <p class="role">${esc(x.role)}${x.place ? ` · ${esc(x.place)}` : ""}</p>
      </div>
      <span class="d">${esc(x.dates)}</span>
    </li>`;
  $("#exp").innerHTML = S.experience.map(row).join("");
  $("#edu").innerHTML = S.education.map(row).join("");
  $("#yr").textContent = new Date().getFullYear();

  // Email (assembled client-side to deter scrapers)
  // The address never appears in the HTML or as a literal in this file, and the
  // mailto: link is only filled in when a person hovers, focuses or taps the button,
  // so scrapers that read the source or a rendered DOM never see it.
  const em = $("#email");
  const reveal = () => {
    if (em.dataset.ok) return;
    const a = [109,115,104,114,64,99,115,46,119,97,115,104,105,110,103,116,111,110,46,101,100,117].map((c) => String.fromCharCode(c)).join("");
    em.href = "mailto:" + a; em.title = a; em.dataset.ok = 1;
  };
  ["pointerenter", "focus", "touchstart"].forEach((ev) => em.addEventListener(ev, reveal, { once: true, passive: true }));
  em.addEventListener("click", (e) => { if (!em.dataset.ok) { e.preventDefault(); reveal(); location.href = em.href; } });

  // Theme toggle
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = isDark ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // Nav border + name on scroll, active section highlight
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 140);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = [...document.querySelectorAll(".nav nav a")];
  const spy = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }),
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Reveal
  document.querySelectorAll("section:not(.hero) .section-head, .rows").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
