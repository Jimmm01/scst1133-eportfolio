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

function setFilter(cat) {
  filterBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
  cardsEl.innerHTML = site.artifacts
    .filter((a) => cat === "all" || a.category === cat)
    .map((a) => `
      <article class="card" id="artifact-${a.id}">
        <p class="cat">${a.category}</p>
        <h3>${a.title}</h3>
        ${a.description ? `<p>${a.description}</p>` : placeholder("Description to add. " + a.hint)}
        <dl>
          <div><dt>Course topic</dt><dd>${a.topics.length ? "Topic " + a.topics.join(", ") : "To add"}</dd></div>
          <div><dt>CLO alignment</dt><dd>${cloChips(a.clo)}</dd></div>
          <div><dt>My role or contribution</dt><dd>${a.role || placeholder("Describe what you did yourself, and whether the work was individual or group.")}</dd></div>
          <div><dt>Semester</dt><dd>${a.semester}${a.date ? ", " + a.date : ""}</dd></div>
          <div><dt>Evidence</dt><dd>${a.evidence.length
            ? `<ul>${a.evidence.map((e) => `<li><a href="${e.url}" target="_blank" rel="noopener">${e.label}</a></li>`).join("")}</ul>`
            : placeholder("Evidence to add: PDF, slides, video, images or an external link.")}</dd></div>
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
