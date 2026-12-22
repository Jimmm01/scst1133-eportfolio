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
  <a class="more-about"${p.moreAboutMe ? ` href="${p.moreAboutMe}" target="_blank" rel="noopener noreferrer"` : ""}>More About Me
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
  </a>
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

// Small shared helpers
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const hasReflection = (r) => !!r && Object.values(r).some(has);
function reflectionParts(a) {
  if ((a.sessions || []).length) {
    const parts = a.sessions.map((s, i) => ({ heading: s.title || "Session " + (i + 1), reflection: s.reflection || {} }));
    if (hasReflection(a.reflection)) parts.push({ heading: "Overall reflection", reflection: a.reflection });
    return parts;
  }
  return [{ heading: "", reflection: a.reflection || {} }];
}

// Evidence helpers. Pictures and videos sit in a fixed 16:9 frame, so a missing file never breaks the layout.
// An entry may use url / src / path / file, any capital letters in "type", or no type at all
// (then the file ending decides). A leading "/" is removed, because this site lives in a sub-folder.
const evUrl = (e) => String(e.url || e.src || e.path || e.file || "").trim().replace(/^\.?\/(?!\/)/, "");
const evType = (e) => {
  const t = String(e.type || "").trim().toLowerCase();
  if (["image", "img", "photo", "picture"].includes(t)) return "image";
  if (t === "video") return "video";
  if (!t && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(evUrl(e))) return "image";
  if (!t && /\.(mp4|webm|ogg)(\?.*)?$/i.test(evUrl(e))) return "video";
  return t || "link";
};
const isMedia = (e) => evType(e) === "image" || evType(e) === "video";
const docs = (a) => (a.evidence || []).filter((e) => !isMedia(e));
function hasEvidence(a) {
  return (a.evidence || []).length > 0 || (a.sessions || []).some((s) => (s.evidence || []).length > 0);
}
const frame = (inner, cls = "") => `<div class="frame ${cls}">${inner}</div>`;

function mediaGrid(items) {
  return `<div class="media">${items.map((e) => {
    const url = evUrl(e);
    return `
    <figure>${frame(evType(e) === "image"
      ? `<img src="${url}" alt="${e.alt || e.label || ""}" loading="lazy" data-src="${url}" onerror="var f=this.parentNode;f.classList.add('empty');f.textContent='Image not found: '+this.getAttribute('data-src')+'. Check the folder, file name and capital letters.'">`
      : `<video src="${url}" controls preload="none"></video>`)}
      ${e.label ? `<figcaption>${e.label}</figcaption>` : ""}
    </figure>`;
  }).join("")}</div>`;
}

function docList(items) {
  return `<ul class="doc-list">${items.map((e) => `<li><a href="${evUrl(e)}" target="_blank" rel="noopener">${e.label || evUrl(e)}</a>${e.type ? ` <span class="kind">${e.type}</span>` : ""}</li>`).join("")}</ul>`;
}

function mediaBlock(a) {
  const items = (a.evidence || []).filter(isMedia);
  return items.length ? mediaGrid(items) : frame("<span>Image or video evidence to add</span>", "empty");
}

function setFilter(cat) {
  filterBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
  cardsEl.innerHTML = site.artifacts
    .filter((a) => cat === "all" || a.category === cat)
    .map((a) => `
      <article class="card" id="artifact-${a.id}">
        <p class="cat">${a.category}</p>
        <h3><a class="open" href="#work/${encodeURIComponent(a.id)}">${a.title}</a></h3>
        ${mediaBlock(a)}
        ${a.description ? `<p>${a.description}</p>` : placeholder("Description to add. " + a.hint)}
        <dl>
          ${(a.sessions || []).length ? `<div><dt>Sessions</dt><dd>${a.sessions.length} sessions</dd></div>` : ""}
          <div><dt>Course topic</dt><dd>${a.topics.length ? "Topic " + a.topics.join(", ") : "To add"}</dd></div>
          <div><dt>CLO alignment</dt><dd>${cloChips(a.clo)}</dd></div>
          <div><dt>My role or contribution</dt><dd>${a.role || placeholder("Describe what you did yourself, and whether the work was individual or group.")}</dd></div>
          <div><dt>Semester</dt><dd>${a.semester}${a.date ? ", " + a.date : ""}</dd></div>
          <div><dt>Documents and links</dt><dd>${docs(a).length
            ? `<ul>${docs(a).map((e) => `<li><a href="${evUrl(e)}" target="_blank" rel="noopener">${e.label || evUrl(e)}</a>${e.type ? ` <span class="kind">${e.type}</span>` : ""}</li>`).join("")}</ul>`
            : placeholder("Documents or links to add: PDF, slides or an external link.")}</dd></div>
        </dl>
        <div class="card-foot">
          <span class="more" aria-hidden="true">View details</span>
          <a class="read" href="#reflection-${a.id}">Read my reflection</a>
        </div>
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
    const parts = reflectionParts(a);
    const written = parts.some((x) => hasReflection(x.reflection));
    return `
    <details class="refl" id="reflection-${a.id}">
      <summary>${a.title}
        ${a.clo.map((n) => `<span class="clo">CLO${n}</span>`).join("")}
        <span class="status">${written ? "Written" : "Not written yet"}</span>
      </summary>
      <div class="refl-body">
        ${parts.map((part) => `
          ${part.heading ? `<h3 class="part-head">${part.heading}</h3>` : ""}
          ${questions.map(([key, q]) => `
            <div><h4>${q}</h4>${has(part.reflection[key])
              ? `<p>${part.reflection[key]}</p>`
              : placeholder("Write your answer in your own words in data.js.")}</div>`).join("")}`).join("")}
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
  const withEvidence = works.filter(hasEvidence).length;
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
   Artifact detail views: one reusable view for every artifact in data.js.
   The address of a view is  #work/<artifact id>  (for example #work/video).
   An artifact with a "sessions" list shows an overview there, and each session has
   its own view at  #work/<artifact id>/<session number>  (for example #work/talk/2).
   Browser back and forward, direct links and the saved scroll position all work.
   ===================================================================== */
const section = (title, body) => (body ? `<section class="detail-section"><h4>${title}</h4>${body}</section>` : "");
const qaList = (r) => `<dl class="qa-list">${questions.filter(([k]) => has(r[k])).map(([k, q]) => `<dt>${q}</dt><dd>${r[k]}</dd>`).join("")}</dl>`;
const evidenceHTML = (list) => {
  const media = list.filter(isMedia), other = list.filter((e) => !isMedia(e));
  return (media.length ? mediaGrid(media) : "") + (other.length ? docList(other) : "");
};

const sessionName = (s, i) => (has(s.title) ? s.title : "Session " + (i + 1));
// "Session 2" is shown above the title only once the session has a real title of its own
const sessionNo = (s, i) => (sessionName(s, i) === "Session " + (i + 1) ? "" : "Session " + (i + 1));
const speakerLine = (s) => [s.speaker, s.organisation].filter(has).join(", ");

// One block in the overview: the whole block links to the session's own view
function sessionCard(a, s, i) {
  const who = speakerLine(s), no = sessionNo(s, i);
  return `
    <article class="session session-link">
      ${no ? `<p class="session-no">${no}</p>` : ""}
      <h5><a class="open" href="#work/${encodeURIComponent(a.id)}/${i + 1}">${sessionName(s, i)}</a></h5>
      ${who || has(s.date) ? `<p class="session-meta">${who ? `<span>${who}</span>` : ""}${has(s.date) ? `<span>${s.date}</span>` : ""}</p>` : ""}
      ${has(s.summary) ? `<p>${s.summary}</p>` : ""}
      <p class="more" aria-hidden="true">View session</p>
    </article>`;
}

// The parts every detail view shares: back links, small heading, title, meta line and body
function viewHTML({ back, backLabel, cat, title, meta, body, empty }) {
  const backLink = `<a class="detail-back" href="${back}">${backLabel}</a>`;
  return `
    ${backLink}
    <p class="cat">${cat}</p>
    <h3 class="detail-title" tabindex="-1">${title}</h3>
    <div class="detail-meta">${meta}</div>
    ${body || `<p class="ph">${empty}</p>`}
    ${backLink}`;
}
const metaHTML = (a, date) => [a.semester, date].filter(has).map((x) => `<span>${x}</span>`).join("")
  + (a.clo || []).map((n) => `<span class="clo">CLO${n}</span>`).join("");

// The dedicated view of one session
function sessionHTML(a, i) {
  const s = a.sessions[i], no = sessionNo(s, i), who = speakerLine(s);
  const about = has(s.description) ? s.description : s.summary;
  return viewHTML({
    back: "#work/" + encodeURIComponent(a.id),
    backLabel: "Back to " + a.title,
    cat: a.title + (no ? ", " + no : ""),
    title: sessionName(s, i),
    meta: metaHTML(a, s.date),
    body: [
      section("About this session", has(about) ? `<p>${about}</p>` : ""),
      section("Speaker", who || has(s.speakerInfo)
        ? `${who ? `<p><b>${who}</b></p>` : ""}${has(s.speakerInfo) ? `<p>${s.speakerInfo}</p>` : ""}` : ""),
      section("Key points", (s.points || []).length ? `<ul class="points">${s.points.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""),
      section("Evidence", evidenceHTML(s.evidence || [])),
      section("My reflection on this session", hasReflection(s.reflection) ? qaList(s.reflection) : "")
    ].join(""),
    empty: "Details for this session are still being added."
  });
}

function detailHTML(a) {
  const topics = (a.topics || []).map((n) => site.journey.find((t) => t.topic === n)).filter(Boolean);
  const outcomes = (a.clo || []).map((n) => site.summary.clo.find((c) => c.n === n)).filter(Boolean);
  const sessions = a.sessions || [];
  const body = [
    section("About this artifact", has(a.description) ? `<p>${a.description}</p>` : ""),
    section("Background", has(a.background) ? `<p>${a.background}</p>` : ""),
    section("My role and contribution", has(a.role) ? `<p>${a.role}</p>` : ""),
    section("Related Learning Journey topics", topics.length
      ? `<ul class="topic-list">${topics.map((t) => `<li><b>Topic ${t.topic}</b> ${t.title} <span class="clo">CLO${t.clo}</span></li>`).join("")}</ul>` : ""),
    section("Course learning outcomes", outcomes.length
      ? `<ul class="topic-list">${outcomes.map((c) => `<li><b>CLO${c.n} ${c.label}</b> ${c.statement}</li>`).join("")}</ul>` : ""),
    section("Evidence", evidenceHTML(a.evidence || [])),
    sessions.length ? `<section class="detail-section"><h4>Sessions (${sessions.length})</h4>${sessions.map((x, i) => sessionCard(a, x, i)).join("")}</section>` : "",
    section(sessions.length ? "Overall reflection" : "My reflection", hasReflection(a.reflection) ? qaList(a.reflection) : "")
  ].join("");
  return viewHTML({
    back: "#work", backLabel: "Back to Selected work",
    cat: a.category, title: a.title, meta: metaHTML(a, a.date), body,
    empty: "Details for this artifact are still being added."
  });
}

// ----- Showing and hiding the view -----
const listParts = [".intro", ".table-scroll", ".filters", ".cards"].map((sel) => workWrap.querySelector(sel));
workWrap.insertAdjacentHTML("beforeend", `<div class="work-detail" id="work-detail" hidden></div>`);
const detailEl = document.getElementById("work-detail");
if ("scrollRestoration" in history) history.scrollRestoration = "manual"; // this page restores its own position

const jumpTo = (y) => window.scrollTo({ top: y, behavior: "instant" });
const wrapTop = () => workWrap.getBoundingClientRect().top + window.scrollY - 88;

// Which view does the address ask for? null = the normal page; i = -1 = the artifact itself, 0 and up = a session
function readRoute() {
  const m = location.hash.match(/^#work\/([^/]+)(?:\/(\d+))?$/);
  const a = m && site.artifacts.find((x) => x.id === decodeURIComponent(m[1]));
  if (!a) return null;
  const i = Number(m[2] || 0) - 1;
  return { a, i: (a.sessions || [])[i] ? i : -1 };
}

// Every browser history entry gets a key, so Back and Forward can return to the exact scroll position.
// "from" is the key of the entry it was opened from.
const places = new Map();          // key -> { view, y }: what was on screen, and where, when that entry was left
let view = null, entryKey = null, listY = null;
function markEntry(from) {
  const known = !!(history.state && history.state.key);
  if (!known) history.replaceState({ key: Date.now() + "-" + Math.random(), from }, "");
  entryKey = history.state.key;
  return known;                    // true = the visitor came back to it with Back or Forward
}

function openView(next, place) {
  const previous = view;
  view = next;
  detailEl.innerHTML = next.i >= 0 ? sessionHTML(next.a, next.i) : detailHTML(next.a);
  listParts.forEach((el) => { el.hidden = true; });
  detailEl.hidden = false;
  detailEl.classList.remove("enter"); void detailEl.offsetWidth; detailEl.classList.add("enter");
  jumpTo(place ? place.y : wrapTop());
  // Coming back from a session: focus its link in the overview. Otherwise focus the title.
  const link = place && previous && previous.a === next.a && previous.i >= 0 && next.i < 0
    ? detailEl.querySelectorAll(".session-link .open")[previous.i] : null;
  (link || detailEl.querySelector(".detail-title")).focus({ preventScroll: true });
}

function closeView(place) {
  const leaving = view.a.id;
  view = null;
  detailEl.hidden = true;
  detailEl.innerHTML = "";
  listParts.forEach((el) => { el.hidden = false; el.classList.remove("back-in"); void el.offsetWidth; el.classList.add("back-in"); });
  const hash = location.hash;
  if (place) {
    jumpTo(place.y);                                     // Back: exactly where the list was
  } else if (hash === "" || hash === "#work") {
    jumpTo(listY !== null ? listY : wrapTop());
  } else {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });   // a menu or link was used: go where it points
  }
  const card = document.getElementById("artifact-" + leaving);
  if (card && card.querySelector(".open")) card.querySelector(".open").focus({ preventScroll: true });
}

window.addEventListener("hashchange", () => {
  const next = readRoute(), y = window.scrollY;
  if (!view || next) places.set(entryKey, { view, y }); else places.delete(entryKey);
  const returning = markEntry(entryKey);
  const place = returning ? places.get(entryKey) : null;
  if (next) {
    if (!view && !returning) listY = y;                  // remember where the list was
    openView(next, place && place.view ? place : null);
  } else if (view) {
    closeView(place && !place.view ? place : null);
  }
});

markEntry(null);
const firstView = readRoute();     // handles a direct link such as ...#work/video or ...#work/talk/2
if (firstView) openView(firstView, null);

// Back links: when the level above is also the previous step in the browser history, go back to it.
// Otherwise (for example after a direct link) the link simply opens the level above.
document.addEventListener("click", (e) => {
  if (!view || !e.target.closest || !e.target.closest(".detail-back")) return;
  const from = history.state && places.get(history.state.from);
  if (!from) return;
  const levelAbove = view.i >= 0
    ? !!from.view && from.view.a === view.a && from.view.i < 0
    : !from.view;
  if (levelAbove) { e.preventDefault(); history.back(); }
});


/* =====================================================================
   Cover opening: the animation itself is in style.css. Links work the whole time. When a visitor
   scrolls on or uses the keyboard before it has finished, the rest of it speeds up.
   ===================================================================== */
const hurry = (e) => {
  if (e.type === "scroll" && window.scrollY < 80) return;   // ignore tiny movements
  window.removeEventListener("scroll", hurry);
  window.removeEventListener("keydown", hurry);
  const cover = document.querySelector(".cover");
  if (!cover.getAnimations) return;
  cover.getAnimations({ subtree: true })
    .filter((a) => a.timeline === document.timeline)       // not the scroll-linked fade
    .forEach((a) => {
      const { delay, iterations } = a.effect.getTiming();
      if (iterations !== Infinity) a.updatePlaybackRate(6);
      else a.currentTime = Math.max(a.currentTime, delay);  // the looping bubble: skip its wait, keep its speed
    });
};
window.addEventListener("scroll", hurry, { passive: true });
window.addEventListener("keydown", hurry);
