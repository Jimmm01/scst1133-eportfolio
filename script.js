/* script.js - builds the page from data.js and handles the menu.
   You normally do not need to edit this file. */

// ----- A. Profile: bento tiles -----
const p = site.profile;
const chips = (list) => list.map((item) => `<li>${item}</li>`).join("");

document.getElementById("profile-bento").innerHTML = `
  <article class="tile t-programme">
    <h3>Programme</h3>
    <dl>${p.facts.map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join("")}</dl>
  </article>
  <article class="tile t-background">
    <h3>Background</h3>
    <ul>${p.background.map((line) => `<li>${line}</li>`).join("")}</ul>
  </article>
  <article class="tile t-skills">
    <h3>Technical interests</h3>
    <ul class="chips">${chips(p.skills)}</ul>
  </article>
  <article class="tile t-interests">
    <h3>Interests</h3>
    <ul class="chips">${chips(p.interests)}</ul>
  </article>
`;

// ----- B. Learning journey: vertical timeline -----
document.getElementById("journey-timeline").innerHTML = site.journey.map((t) => `
  <li class="step">
    <span class="dot">${t.topic}</span>
    <h3>${t.title} <span class="clo">CLO${t.clo}</span>${t.status ? ` <span class="status">${t.status}</span>` : ""}</h3>
    ${t.about ? `<p class="about">${t.about}</p>` : ""}
    ${t.note
      ? `<p class="note">${t.note}</p>`
      : `<p class="note empty">Add what you understood from this topic in data.js.</p>`}
  </li>
`).join("");

// ----- Mobile menu button -----
const menu = document.getElementById("menu");
const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// ----- Navigation: highlight the section currently on screen -----
const navLinks = document.querySelectorAll("#menu a");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-30% 0px -60% 0px" }
);

sections.forEach((section) => observer.observe(section));


/* =====================================================================
   Stage 2: Selected work (C) and Reflections (D), built from data.js
   ===================================================================== */
const placeholder = (text) => `<p class="ph">${text}</p>`;
const cloChips = (list) => list.length
  ? `<ul class="chips">${list.map((n) => `<li>CLO${n}</li>`).join("")}</ul>`
  : placeholder("CLO alignment to add.");

const categories = [...new Set(site.artifacts.map((a) => a.category))];

// ----- C. Selected work: evidence map, filters and cards -----
const workWrap = document.querySelector("#work .wrap");
workWrap.querySelector(".stub").remove();
workWrap.insertAdjacentHTML("beforeend", `
  <p class="intro">Selected coursework from SCST1133. Each artifact shows the topic it belongs to, the learning outcomes it supports, my own contribution, and where to find the evidence.</p>
  <div class="table-scroll">
    <table class="map">
      <thead><tr><th>Artifact</th><th>CLO1</th><th>CLO2</th><th>CLO3</th></tr></thead>
      <tbody>${site.artifacts.map((a) => `
        <tr><td>${a.title}</td>${[1, 2, 3].map((n) =>
          `<td class="${a.clo.includes(n) ? "yes" : ""}">${a.clo.includes(n) ? "Yes" : ""}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>
  </div>
  <div class="filters" id="artifact-filters" role="group" aria-label="Filter artifacts by category">
    <button type="button" data-cat="all">All</button>
    ${categories.map((c) => `<button type="button" data-cat="${c}">${c}</button>`).join("")}
  </div>
  <div class="cards" id="artifact-cards"></div>
`);

const cardsEl = document.getElementById("artifact-cards");
const filterBtns = document.querySelectorAll("#artifact-filters button");

// Evidence helpers: pictures and videos sit in a fixed 16:9 frame, so a missing file never breaks the layout
const isMedia = (e) => e.type === "image" || e.type === "video";
const docs = (a) => a.evidence.filter((e) => !isMedia(e));
const frame = (inner, cls = "") => `<div class="frame ${cls}">${inner}</div>`;

function mediaBlock(a) {
  const items = a.evidence.filter(isMedia);
  if (!items.length) return frame("<span>Image or video evidence to add</span>", "empty");
  return `<div class="media">${items.map((e) => `
    <figure>${frame(e.type === "image"
      ? `<img src="${e.url}" alt="${e.alt || e.label}" loading="lazy" onerror="this.parentNode.classList.add('empty');this.parentNode.innerHTML='<span>Image not found. Check the file name in data.js.</span>'">`
      : `<video src="${e.url}" controls preload="none"></video>`)}
      <figcaption>${e.label}</figcaption>
    </figure>`).join("")}</div>`;
}

function setFilter(cat) {
  filterBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
  cardsEl.innerHTML = site.artifacts
    .filter((a) => cat === "all" || a.category === cat)
    .map((a) => `
      <article class="card" id="artifact-${a.id}">
        <p class="cat">${a.category}</p>
        <h3>${a.title}</h3>
        ${mediaBlock(a)}
        ${a.description ? `<p>${a.description}</p>` : placeholder("Description to add. " + a.hint)}
        <dl>
          <div><dt>Course topic</dt><dd>${a.topics.length ? "Topic " + a.topics.join(", ") : "To add"}</dd></div>
          <div><dt>CLO alignment</dt><dd>${cloChips(a.clo)}</dd></div>
          <div><dt>My role or contribution</dt><dd>${a.role || placeholder("Describe what you did yourself, and whether the work was individual or group.")}</dd></div>
          <div><dt>Semester</dt><dd>${a.semester}${a.date ? ", " + a.date : ""}</dd></div>
          <div><dt>Documents and links</dt><dd>${docs(a).length
            ? `<ul>${docs(a).map((e) => `<li><a href="${e.url}" target="_blank" rel="noopener">${e.label}</a>${e.type ? ` <span class="kind">${e.type}</span>` : ""}</li>`).join("")}</ul>`
            : placeholder("Documents or links to add: PDF, slides or an external link.")}</dd></div>
        </dl>
        <a class="read" href="#reflection-${a.id}">Read my reflection</a>
      </article>`).join("");
}

filterBtns.forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.cat)));
setFilter("all");

// ----- D. Reflection on artifacts: one expandable reflection each -----
const questions = [
  ["created", "What did I create or contribute?"],
  ["learned", "What knowledge or skills did I gain?"],
  ["challenge", "What challenges did I encounter?"],
  ["solved", "How did I solve the problems?"],
  ["clo", "How does this relate to the course learning outcomes?"],
  ["improve", "What would I improve if I did this task again?"]
];

const reflWrap = document.querySelector("#reflections .wrap");
reflWrap.querySelector(".stub").remove();
reflWrap.insertAdjacentHTML("beforeend", `
  <p class="intro">One reflection for each artifact: what I did and learned, the challenges and how I handled them, the link to the learning outcomes, and what I would improve.</p>
  <div class="reflections">${site.artifacts.map((a) => {
    const written = Object.values(a.reflection).some(Boolean);
    return `
    <details class="refl" id="reflection-${a.id}">
      <summary>${a.title}
        ${a.clo.map((n) => `<span class="clo">CLO${n}</span>`).join("")}
        <span class="status">${written ? "Written" : "Not written yet"}</span>
      </summary>
      <div class="refl-body">
        ${questions.map(([key, q]) => `
          <div><h4>${q}</h4>${a.reflection[key]
            ? `<p>${a.reflection[key]}</p>`
            : placeholder("Write your answer in your own words in data.js.")}</div>`).join("")}
        <a class="back" href="#artifact-${a.id}">Back to the artifact</a>
      </div>
    </details>`;
  }).join("")}</div>
`);

// ----- Journey: link each topic to the artifacts that use it -----
document.querySelectorAll("#journey-timeline .step").forEach((step) => {
  const topic = Number(step.querySelector(".dot").textContent);
  const related = site.artifacts.filter((a) => a.topics.includes(topic));
  if (related.length) {
    step.insertAdjacentHTML("beforeend",
      `<p class="links">Related work: ${related.map((a) => `<a href="#artifact-${a.id}">${a.title}</a>`).join(", ")}</p>`);
  }
});

// ----- Links: show every card before jumping to it, and open reflections from links -----
document.addEventListener("click", (e) => {
  if (e.target.closest("a[href^='#artifact-']")) setFilter("all");
});

function openFromHash() {
  const el = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (el && el.tagName === "DETAILS") el.open = true;
}
window.addEventListener("hashchange", openFromHash);
openFromHash();


/* =====================================================================
   Stage 3: Course learning summary (E) and Sources (F), built from data.js
   ===================================================================== */

// ----- E. Course learning summary -----
const sumWrap = document.querySelector("#summary .wrap");
sumWrap.querySelector(".stub").remove();

// Each CLO card finds its own topics and artifacts, so it never needs updating by hand
const cloCard = (c) => {
  const topics = site.journey.filter((t) => t.clo === c.n).map((t) => t.topic);
  const works = site.artifacts.filter((a) => a.clo.includes(c.n));
  const withEvidence = works.filter((a) => a.evidence.length).length;
  return `
    <article class="tile clo-card" id="clo-card-${c.n}">
      <p class="clo-no">CLO${c.n}</p>
      <h3>${c.label}</h3>
      <p>${c.statement}</p>
      <dl>
        <div><dt>Learning Journey topics</dt><dd>${topics.length ? "Topic " + topics.join(", ") : "None linked yet"}</dd></div>
        <div><dt>Selected work</dt><dd>${works.length
          ? `<ul>${works.map((a) => `<li><a href="#artifact-${a.id}">${a.title}</a></li>`).join("")}</ul>`
          : "None linked yet"}</dd></div>
        <div><dt>Evidence added</dt><dd>${withEvidence} of ${works.length} artifacts</dd></div>
      </dl>
      ${c.text ? `<p>${c.text}</p>` : placeholder("Explain in your own words how your work shows this outcome.")}
    </article>`;
};

sumWrap.insertAdjacentHTML("beforeend", `
  <p class="intro">A summary of what I have learned in SCST1133, connected to the three course learning outcomes. I will update it at the end of the semester.</p>
  <h3 class="sub">Course learning outcomes</h3>
  <div class="clo-cards">${site.summary.clo.map(cloCard).join("")}</div>
  <p class="intro">The full table showing which artifact supports which outcome is in <a href="#work">Selected work and evidence</a>.</p>
  <h3 class="sub">My learning summary</h3>
  <div class="sum-grid">${site.summary.blocks.map((b) => `
    <article class="tile${b.wide ? " t-wide" : ""}">
      <h3>${b.title}</h3>
      ${b.text ? `<p>${b.text}</p>` : placeholder(b.hint)}
    </article>`).join("")}
  </div>
`);

// ----- F. Sources and acknowledgements -----
const srcWrap = document.querySelector("#sources .wrap");
srcWrap.querySelector(".stub").remove();
srcWrap.insertAdjacentHTML("beforeend", `
  <p class="intro">The sources, media, tools and people that supported this portfolio. Anything I did not create myself is credited to its creator.</p>
  <p class="format"><b>Reference format.</b> ${site.sources.format}</p>
  <div class="src-grid">${site.sources.groups.map((g) => `
    <article class="tile">
      <h3>${g.title}</h3>
      ${g.items.length
        ? `<ul class="src-list">${g.items.map((i) => `<li>${i.text}${i.url ? ` <a href="${i.url}" target="_blank" rel="noopener">${i.url}</a>` : ""}</li>`).join("")}</ul>`
        : placeholder("No entries yet. " + g.hint)}
    </article>`).join("")}
  </div>
`);


/* =====================================================================
   Animation enhancements: scroll reveal, timeline, reflections, navigation.
   All of this is skipped when the visitor prefers reduced motion.
   ===================================================================== */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = !reduceMotion && "IntersectionObserver" in window;
const topbar = document.querySelector(".topbar");
const timelineEl = document.getElementById("journey-timeline");
const stepEls = timelineEl.querySelectorAll(".step");

// ----- Scroll reveal: elements fade up once as they enter the screen -----
const revealObserver = canAnimate
  ? new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
  : null;

function watch(list) {
  if (!revealObserver) return;
  list.forEach((el) => {
    const position = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.setProperty("--d", Math.min(position, 5) * 70 + "ms"); // small stagger inside grids and lists
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

if (canAnimate) document.documentElement.classList.add("js");
watch(document.querySelectorAll(
  ".section h2, .section .intro, .clo-key, .table-scroll, .filters, .tile, .card, .step, details.refl, .format, h3.sub"
));

// Cards redrawn by a filter fade in again
const drawCards = setFilter;
setFilter = function (cat) {
  drawCards(cat);
  watch(cardsEl.querySelectorAll(".card"));
};

// ----- Learning journey: the line fills and dots light up as you scroll -----
// ----- Top bar: a soft shadow once the page has moved -----
let ticking = false;
function onScroll() {
  topbar.classList.toggle("scrolled", window.scrollY > 8);
  if (reduceMotion) return;
  const mark = window.innerHeight * 0.6;
  const rect = timelineEl.getBoundingClientRect();
  timelineEl.style.setProperty("--p", Math.min(1, Math.max(0, (mark - rect.top) / rect.height)).toFixed(3));
  stepEls.forEach((step) => step.classList.toggle("passed", step.getBoundingClientRect().top < mark));
}
if (reduceMotion) {
  timelineEl.style.setProperty("--p", 1);
  stepEls.forEach((step) => step.classList.add("passed"));
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }
}, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// ----- Reflections: smooth open and close -----
if (!reduceMotion && typeof Element !== "undefined" && "animate" in Element.prototype) {
  document.querySelectorAll("details.refl").forEach((d) => {
    const body = d.querySelector(".refl-body");
    let current = null;

    d.querySelector("summary").addEventListener("click", (e) => {
      e.preventDefault();
      const wasClosing = d.classList.contains("closing");
      if (current) { current.cancel(); current = null; d.classList.remove("closing"); }
      const opening = wasClosing || !d.open;
      if (opening) d.open = true; else d.classList.add("closing");

      const pad = getComputedStyle(body).paddingBottom;
      const full = body.offsetHeight;
      body.style.overflow = "hidden";
      const anim = body.animate({
        height: opening ? ["0px", full + "px"] : [full + "px", "0px"],
        paddingBottom: opening ? ["0px", pad] : [pad, "0px"],
        opacity: opening ? [0, 1] : [1, 0]
      }, { duration: 280, easing: "ease" });
      current = anim;
      anim.onfinish = () => {
        if (current !== anim) return;
        body.style.overflow = "";
        if (!opening) { d.open = false; d.classList.remove("closing"); }
        current = null;
      };
    });
  });
}

// ----- Links between areas: the target briefly highlights so you can see where you landed -----
window.addEventListener("hashchange", () => {
  const el = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (el && /^(artifact|reflection|clo-card)-/.test(el.id)) {
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1600);
  }
});


/* =====================================================================
   Light / dark theme toggle
   Light is the default. The choice is saved in localStorage and restored
   on the next visit (index.html restores it before the page is drawn).
   Colours come from CSS variables, so every generated card, table and
   timeline follows the theme automatically.
   ===================================================================== */
const THEME_KEY = "theme";
const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(mode, save) {
  document.documentElement.setAttribute("data-theme", mode);
  const label = "Switch to " + (mode === "dark" ? "light" : "dark") + " mode";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  if (themeColorMeta) themeColorMeta.setAttribute("content", mode === "dark" ? "#0F1420" : "#F6F3EE");
  if (save) {
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) { /* storage blocked: the theme still works for this visit */ }
  }
}

let savedTheme = "light";
try { if (localStorage.getItem(THEME_KEY) === "dark") savedTheme = "dark"; } catch (e) { /* use the default */ }
applyTheme(savedTheme, false);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next, true);
});
