/* =====================================================================
   IndieIU – app.js
   What this file does:
     1. PAGES: one list that describes every page (title, icon, text)
     2. Builds the sidebar from that list
     3. Simple "router": shows the right page + breadcrumb when the URL
        hash changes (#/home, #/study, ...)
     4. Dark / light theme toggle (saved in localStorage)
     5. Search box (press Ctrl+K)
     6. Emergency modal
     7. Home page (greeting, quick access, focus timer, task planner...)
     8. Emergency page (filters, search, call / directions / copy buttons)
     9. Faculty Directory + official links on Study Materials
   To add a new page later: add it to PAGES and to NAV_GROUPS. That's it!
   ===================================================================== */

console.log("App started"); // if you see this in the Console, the script is running

/* ---------- 1. PAGE DATA ---------- */

// Icons are tiny SVG drawings. We only store the "path" part here.
const ICONS = {
  home:       '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  study:      '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
  academics:  '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  faculty:    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  attendance: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  outlets:    '<path d="M6 3v8a3 3 0 0 0 3 3v7"/><path d="M9 3v6"/><path d="M3 3v6a3 3 0 0 0 3 3"/><path d="M17 21V3c-2 1-3.5 3.5-3.5 7 0 2 1 3 3.5 3"/>',
  campus:     '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/><path d="M12 9v.01"/>',
  settings:   '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  calendar:   '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  cloud:      '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  megaphone:  '<path d="m3 11 18-5v12L3 14z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  laptop:     '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  grid:       '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  play:       '<path d="M7 4v16l13-8z"/>',
  pause:      '<path d="M8 5v14M16 5v14"/>',
  reset:      '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  plus:       '<path d="M12 5v14M5 12h14"/>',
  trash:      '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/>',
  check:      '<path d="m5 12 5 5 9-10"/>',
  siren:      '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1M2 12h1M12 2v1M4.9 4.9l.7.7M19.1 4.9l-.7.7"/>',
  copy:       '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
  navigation: '<path d="M3 11 22 2l-9 19-2-8z"/>',
  pin:        '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock:      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search:     '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sort:       '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  mail:       '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  external:   '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  phone:      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
};

// Helper: turns an icon name into a ready-to-use <svg> string
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
}

// Every page in the portal. "id" is what appears in the URL (#/id).
// "coming" is the list of features shown on the placeholder page.
const PAGES = {
  home: {
    title: "Home", icon: "home", group: "Workspace",
    blurb: "Your starting point for everything at Indira University.",
    coming: ["Today's snapshot: classes, tasks and attendance", "Quick links to the pages you use most", "Notices and reminders"],
  },
  study: {
    title: "Study Materials", icon: "study", group: "Workspace",
    blurb: "Notes, previous year question papers and official LMS links in one place.",
    coming: ["Notes by subject and semester", "Previous year question papers (PYQs)", "Official LMS links", "Assignment and task planner"],
  },
  academics: {
    title: "Academics", icon: "academics", group: "Workspace",
    blurb: "Your timetable, exam schedule and results.",
    coming: ["Exam schedule", "Results and SGPA / CGPA calculator", "Syllabus by subject"],
  },
  faculty: {
    title: "Faculty Directory", icon: "faculty", group: "Workspace",
    blurb: "Find your teachers and how to reach them.",
    coming: ["Faculty list by department", "Cabin numbers and email addresses", "Search by name or subject"],
  },
  attendance: {
    title: "Attendance", icon: "attendance", group: "Explore",
    blurb: "Track your attendance and see how many classes you can safely miss.",
    coming: ["Add subjects and mark present / absent", "Attendance percentage per subject", "Bunk calculator: how many classes can I skip?"],
  },
  outlets: {
    title: "Outlets", icon: "outlets", group: "Explore",
    blurb: "Food outlets and shops around campus.",
    coming: ["Canteens, cafés and food stalls", "Timings and menus", "Student ratings"],
  },
  campus: {
    title: "Campus Life", icon: "campus", group: "Explore",
    blurb: "Everything about living near campus, especially for first-years.",
    coming: ["Nearby PGs and hostels with warden contacts", "Clubs and events", "First-year survival guide"],
  },
  tools: {
    title: "All Tools", icon: "grid", group: "Workspace",
    blurb: "Every IndieIU tool in one place.",
    coming: ["Shortcuts to attendance, CGPA and the task planner", "Study timers and helpers", "Handy campus utilities"],
  },
  emergency: {
    title: "Emergency", icon: "siren", group: null,
    blurb: "One-tap help numbers: ambulance, police, fire, hospitals and safety helplines.",
    coming: ["Ambulance, police and fire numbers", "Nearby hospitals and pharmacies", "Women and child safety helplines"],
  },
  settings: {
    title: "Settings", icon: "settings", group: null,
    blurb: "Make IndieIU work the way you like.",
    coming: ["Theme preferences", "Your branch, semester and section", "Clear saved data"],
  },
};

// Which pages go in which sidebar group, in order
const NAV_GROUPS = [
  { title: "Workspace", items: ["home", "study", "academics", "faculty"] },
  { title: "Explore",   items: ["attendance", "outlets", "campus"] },
];

// Used only if data/emergency.js is missing or has a mistake in it. It holds
// just the national numbers, so the
// most important buttons ALWAYS work. The full list lives in data/emergency.js.
const FALLBACK_EMERGENCY = {
  fromFallback: true,
  lastUpdated: null,
  categories: [
    { name: "National Helplines", short: "National" },
    { name: "Hospitals", short: "Hospitals" },
    { name: "Police", short: "Police" },
    { name: "Campus", short: "Campus" },
    { name: "Pharmacy", short: "Pharmacy" },
    { name: "Women and Child Safety", short: "Women and Child" },
  ],
  contacts: [
    { id: "national-112", name: "All-in-one Emergency", category: "National Helplines", phone: "112",  altPhones: [], open24x7: true, note: "Police, fire and ambulance in one number", alsoIn: [], modalOrder: 1 },
    { id: "national-108", name: "Ambulance",            category: "National Helplines", phone: "108",  altPhones: [], open24x7: true, note: "National ambulance service",               alsoIn: ["Hospitals"], modalOrder: 2 },
    { id: "national-100", name: "Police",               category: "National Helplines", phone: "100",  altPhones: [], open24x7: true, note: "National police helpline",                 alsoIn: ["Police"], modalOrder: 3 },
    { id: "national-101", name: "Fire Brigade",         category: "National Helplines", phone: "101",  altPhones: [], open24x7: true, note: "National fire brigade",                    alsoIn: [], modalOrder: 4 },
    { id: "women-1091",   name: "Women Helpline",       category: "Women and Child Safety", phone: "1091", altPhones: [], open24x7: true, note: "National women helpline",              alsoIn: ["National Helplines"], modalOrder: 5 },
    { id: "child-1098",   name: "Childline",            category: "Women and Child Safety", phone: "1098", altPhones: [], open24x7: true, note: "National helpline for children in need of help", alsoIn: ["National Helplines"] },
  ],
};

/* ---------- 2. SIDEBAR ---------- */

const navEl = document.getElementById("nav");

function buildSidebar() {
  let html = "";

  // Top groups: WORKSPACE and EXPLORE
  for (const group of NAV_GROUPS) {
    html += `<div class="nav-group"><div class="nav-title">${group.title}</div>`;
    for (const id of group.items) {
      html += `<a class="nav-link" href="#/${id}" data-page="${id}">${icon(PAGES[id].icon)}<span>${PAGES[id].title}</span></a>`;
    }
    html += `</div>`;
  }

  // Bottom group: Settings (a page) and Emergency (opens the modal)
  html += `
    <div class="nav-group bottom">
      <a class="nav-link" href="#/settings" data-page="settings">${icon("settings")}<span>Settings</span></a>
      <a class="nav-link emergency" href="#/emergency" data-page="emergency">${icon("siren")}<span>Emergency</span></a>
    </div>`;

  navEl.innerHTML = html;
}

/* ---------- 3. ROUTER (shows the right page) ---------- */

const pageEl = document.getElementById("page");
const breadcrumbEl = document.getElementById("breadcrumb");

// Reads the page id from the URL. "#/study" -> "study". Unknown -> "home".
function currentPageId() {
  const id = location.hash.replace("#/", "");
  return PAGES[id] ? id : "home";
}

function renderPage() {
  const id = currentPageId();
  const page = PAGES[id];

  // Highlight the active sidebar link
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    const active = link.dataset.page === id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // Breadcrumb: IndieIU / Workspace / Home
  let crumbs = `<a href="#/home">IndieIU</a>`;
  if (page.group) crumbs += `<span class="sep">/</span><span>${page.group}</span>`;
  crumbs += `<span class="sep">/</span><span class="current">${page.title}</span>`;
  breadcrumbEl.innerHTML = crumbs;

  // Browser tab title
  document.title = `${page.title} – IndieIU`;

  // Page content
  if (id === "home") {
    pageEl.innerHTML = homeHTML();
    initHome();                    // connect the Home page's buttons, timer, tasks...
  } else if (id === "emergency") {
    pageEl.innerHTML = emergencyPageHTML();
    initEmergencyPage();           // load the contacts and connect filters, search, sort
  } else if (id === "faculty") {
    pageEl.innerHTML = facultyPageHTML(page);
    initFacultyPage();             // search box
  } else if (id === "study") {
    // Study Materials: official links on top, the rest is still "coming soon"
    pageEl.innerHTML = placeholderHTML(page, officialLinksHTML());
  } else {
    pageEl.innerHTML = placeholderHTML(page);
  }
  window.scrollTo(0, 0);
}

// Home page: see section 7 (homeHTML and initHome) further down this file.

// Every other page: title + description + "what's coming" list
function placeholderHTML(page, extra = "") {
  const items = page.coming.map((text) => `<li><span class="dot"></span>${text}</li>`).join("");
  return `
    <div class="page-head">
      <h1>${page.title}</h1>
      <p>${page.blurb}</p>
    </div>
    ${extra}
    <div class="card">
      <span class="badge">Coming soon</span>
      <h3>What will be here</h3>
      <ul class="todo-list" style="margin-top:14px">${items}</ul>
    </div>`;
}

window.addEventListener("hashchange", renderPage);

/* ---------- 4. THEME TOGGLE ---------- */

const root = document.documentElement;

document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  // Save the choice so it is remembered next visit
  try { localStorage.setItem("indieiu-theme", next); } catch (e) {}
});

/* ---------- 5. SEARCH (Ctrl+K) ---------- */

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
let focusedResult = -1;

// Find pages whose title / description / feature list contains the text typed
function findPages(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return Object.keys(PAGES).filter((id) => {
    const p = PAGES[id];
    return (p.title + " " + p.blurb + " " + p.coming.join(" ")).toLowerCase().includes(q);
  });
}

function showResults() {
  const ids = findPages(searchInput.value);
  focusedResult = ids.length ? 0 : -1;
  if (!searchInput.value.trim()) return hideResults();

  searchResults.innerHTML = ids.length
    ? ids.map((id, i) => `<li><button type="button" data-id="${id}" class="${i === 0 ? "focused" : ""}">${icon(PAGES[id].icon)}${PAGES[id].title}</button></li>`).join("")
    : `<li class="hint">No pages found. Full search is coming later.</li>`;
  searchResults.hidden = false;
}

function hideResults() {
  searchResults.hidden = true;
  focusedResult = -1;
}

function goToPage(id) {
  location.hash = `#/${id}`;
  searchInput.value = "";
  searchInput.blur();
  hideResults();
}

searchInput.addEventListener("input", showResults);

searchInput.addEventListener("keydown", (e) => {
  const buttons = [...searchResults.querySelectorAll("button")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!buttons.length) return;
    focusedResult = (focusedResult + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons.forEach((b, i) => b.classList.toggle("focused", i === focusedResult));
  } else if (e.key === "Enter" && buttons[focusedResult]) {
    goToPage(buttons[focusedResult].dataset.id);
  } else if (e.key === "Escape") {
    searchInput.value = "";
    hideResults();
    searchInput.blur();
  }
});

// Click a result
searchResults.addEventListener("mousedown", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (btn) goToPage(btn.dataset.id);
});

// Close the dropdown when the box loses focus
searchInput.addEventListener("blur", () => setTimeout(hideResults, 100));

/* ---------- 6. EMERGENCY MODAL ---------- */

const modal = document.getElementById("emergency-modal");
const callList = document.getElementById("call-list");
let lastFocused = null; // remember what was focused so we can return to it

// Gets the contact list from data/emergency.js (loaded by index.html before this
// file). If that file is missing or broken, we use the small fallback list.
// It returns a Promise so the code that calls it does not need to change.
function loadEmergencyData() {
  const data = window.EMERGENCY_DATA;
  if (data && Array.isArray(data.contacts) && data.contacts.length) {
    return Promise.resolve({ ...data, fromFallback: false });
  }
  return Promise.resolve(FALLBACK_EMERGENCY);
}

// "020-67103991" -> "tel:02067103991" (a link that starts a phone call)
function phoneHref(phone) {
  return "tel:" + String(phone).replace(/[^\d+]/g, "");
}

// Fills the pop-up with the 5 most important contacts (the ones that have a "modalOrder")
async function renderModalContacts() {
  const data = await loadEmergencyData();
  const top = data.contacts
    .filter((c) => c.modalOrder)
    .sort((a, b) => a.modalOrder - b.modalOrder)
    .slice(0, 5);

  callList.innerHTML = top.map((c) => {
    const inner = `
      <span class="call-icon">${icon("phone")}</span>
      <span class="call-text">
        <span class="call-name">${escapeHTML(c.name)}</span>
        <span class="call-detail">${escapeHTML(c.note || c.category)}</span>
      </span>
      <span class="call-number">${escapeHTML(c.phone)}</span>`;
    // A placeholder has no real number yet, so it must NOT be a call link
    return c.placeholder
      ? `<div class="call-btn disabled">${inner}</div>`
      : `<a class="call-btn" href="${phoneHref(c.phone)}">${inner}</a>`;
  }).join("");
}

function openModal() {
  lastFocused = document.activeElement;
  modal.hidden = false;
  // "inert" makes everything behind the pop-up unclickable and un-tabbable
  document.querySelector(".app").setAttribute("inert", "");
  document.body.style.overflow = "hidden"; // stop the page scrolling behind it
  document.getElementById("emergency-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.querySelector(".app").removeAttribute("inert");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus(); // put focus back where it was
}

// FOCUS TRAP: while the pop-up is open, Tab and Shift+Tab loop around inside it
// instead of escaping to the page behind.
function trapFocus(e) {
  if (modal.hidden || e.key !== "Tab") return;
  const items = [...modal.querySelectorAll("a[href], button:not([disabled])")];
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (!modal.contains(document.activeElement)) {
    e.preventDefault(); first.focus();
  } else if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
}
document.addEventListener("keydown", trapFocus);

// The top-bar red button opens the pop-up. (The sidebar Emergency item is now a
// normal link to the full Emergency page, so it needs no code here.)
document.getElementById("emergency-open").addEventListener("click", openModal);
document.getElementById("emergency-close").addEventListener("click", closeModal);
// Click on the dark area outside the box closes it
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
// "View all contacts" goes to the Emergency page, so close the pop-up first
document.getElementById("modal-view-all").addEventListener("click", () => {
  lastFocused = null;                 // don't pull focus back to the old button
  closeModal();
  pageEl.focus({ preventScroll: true }); // move focus to the new page instead
});

/* ---------- Keyboard shortcuts ---------- */
document.addEventListener("keydown", (e) => {
  // Ctrl+K (or Cmd+K on Mac) focuses the search box
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  // Esc closes the emergency modal
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

/* ---------- 7. HOME PAGE ---------- */

// Keys we use to save things in the browser (localStorage)
const KEY_NAME = "indieiu-name";
const KEY_NAME_ASKED = "indieiu-name-asked";
const KEY_TASKS = "indieiu-tasks";

// Quick access tiles: label, icon, and which page they open
const QUICK_ACCESS = [
  { label: "PYQs & Notes", icon: "study",      page: "study" },
  { label: "LMS",          icon: "laptop",     page: "study" },
  { label: "CGPA Planner", icon: "calculator", page: "academics" },
  { label: "Attendance",   icon: "attendance", page: "attendance" },
  { label: "Faculty",      icon: "faculty",    page: "faculty" },
  { label: "All Tools",    icon: "grid",       page: "tools" },
];

// Year cards. "tint" is the colour used to tint each card.
const YEARS = [
  { num: "1", label: "1st year", sub: "Semesters 1 and 2", tint: "#3b82f6" },
  { num: "2", label: "2nd year", sub: "Semesters 3 and 4", tint: "#10b981" },
  { num: "3", label: "3rd year", sub: "Semesters 5 and 6", tint: "#f59e0b" },
  { num: "4", label: "4th year", sub: "Semesters 7 and 8", tint: "#a855f7" },
];

/* ----- Small helpers ----- */

// Turns characters like < and > into harmless text. We use it on anything a
// person typed (their name, their tasks) before putting it into the page.
function escapeHTML(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (ch) => map[ch]);
}

// Read from localStorage. If anything goes wrong, return the fallback value.
function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

// Write to localStorage (ignored if the browser blocks it)
function saveValue(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

// A small message that pops up at the bottom of the screen for a few seconds
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.remove("show"), 4000);
}

/* ----- The Home page layout (HTML) ----- */

function homeHTML() {
  const tiles = QUICK_ACCESS.map((t) => `
    <a class="tile" href="#/${t.page}">
      <span class="tile-icon">${icon(t.icon)}</span>
      <span class="tile-label">${t.label}</span>
    </a>`).join("");

  const years = YEARS.map((y) => `
    <a class="year-card" href="#/study" style="--tint:${y.tint}">
      <span class="year-num">${y.num}</span>
      <span class="year-text"><strong>${y.label}</strong><small>${y.sub}</small></span>
    </a>`).join("");

  // The hero, announcement, calendar list and task list start empty here.
  // initHome() fills them in right after this HTML is on the page.
  return `
  <div class="home">

    <!-- 1. Greeting hero -->
    <section class="hero" id="hero"></section>

    <!-- 2. Announcement strip (hidden until data/announcements.json loads) -->
    <div class="announce" id="announce" hidden>
      <span class="announce-icon">${icon("megaphone")}</span>
      <p id="announce-text"></p>
      <a class="btn primary small" id="announce-btn" href="#/home">Learn more</a>
    </div>

    <!-- 3. Quick access -->
    <section>
      <h2 class="section-title">Quick access</h2>
      <div class="tiles">${tiles}</div>
    </section>

    <!-- 4 + 5. Focus timer and year cards, side by side on desktop -->
    <div class="two-col">
      <section>
        <h2 class="section-title">Study space</h2>
        <div class="card timer-card">
          <div class="preset-row" role="group" aria-label="Timer length">
            <button class="preset" type="button" data-minutes="25">25 min</button>
            <button class="preset" type="button" data-minutes="50">50 min</button>
          </div>
          <div class="timer-display" id="timer-display">25:00</div>
          <div class="progress"><div class="progress-bar" id="timer-bar"></div></div>
          <p class="timer-msg" id="timer-msg" role="status"></p>
          <div class="btn-row">
            <button class="btn primary" id="timer-start" type="button">${icon("play")}Start</button>
            <button class="btn" id="timer-pause" type="button">${icon("pause")}Pause</button>
            <button class="btn ghost" id="timer-reset" type="button">${icon("reset")}Reset</button>
          </div>
        </div>
      </section>

      <section>
        <h2 class="section-title">Browse by year</h2>
        <div class="year-grid">${years}</div>
      </section>
    </div>

    <!-- 6. Outlets banner -->
    <a class="banner" href="#/outlets">
      <span class="banner-icon">${icon("outlets")}</span>
      <span class="banner-text">
        <strong>Campus Outlets</strong>
        <small>Explore food and shops</small>
      </span>
      <span class="btn primary">Browse</span>
    </a>

    <!-- 7 + 8. Task planner and campus dates, side by side on desktop -->
    <div class="two-col">
      <section>
        <h2 class="section-title">Task planner</h2>
        <div class="card">
          <form class="task-form" id="task-form">
            <input class="field" id="task-input" type="text" maxlength="120" autocomplete="off"
                   placeholder="Add a task, e.g. Finish physics lab record" aria-label="New task" />
            <button class="btn primary" type="submit">${icon("plus")}Add</button>
          </form>
          <p class="task-count" id="task-count">0 to do</p>
          <ul class="task-list" id="task-list"></ul>
        </div>
      </section>

      <section>
        <h2 class="section-title">Today on campus</h2>
        <div class="card">
          <p class="card-caption">Upcoming academic dates</p>
          <ul class="date-list" id="date-list"><li class="empty">Loading dates…</li></ul>
          <p class="footnote">These are sample dates for now. Official dates will be added later.</p>
        </div>
      </section>
    </div>

  </div>`;
}

// Runs every time the Home page is shown. It connects each section to its code.
function initHome() {
  renderHero();
  loadAnnouncement();
  initTimer();
  initTasks();
  loadCalendar();
}

/* ----- 1. Greeting hero ----- */

let editingName = false; // true while the "what should we call you?" form is open

// Picks the greeting from the real time of day
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
}

function renderHero() {
  const hero = document.getElementById("hero");
  if (!hero) return;

  const name = loadSaved(KEY_NAME, "");           // "" means no name saved
  const asked = loadSaved(KEY_NAME_ASKED, false); // true once they saved or skipped
  const showForm = editingName || (!name && !asked);
  const dateText = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const nameArea = showForm
    ? `<form class="name-form" id="name-form">
         <label for="name-input">What should we call you?</label>
         <div class="name-row">
           <input class="field" id="name-input" type="text" maxlength="24" autocomplete="given-name"
                  placeholder="Your first name" value="${escapeHTML(name)}" />
           <button class="btn primary small" type="submit">Save</button>
           <button class="btn ghost small" type="button" id="name-skip">Skip</button>
         </div>
       </form>`
    : `<button class="link-btn" type="button" id="name-change">${name ? "Change name" : "Add your name"}</button>`;

  hero.innerHTML = `
    <div class="hero-body">
      <h1>${getGreeting()}, ${escapeHTML(name || "there")}</h1>
      <p class="hero-sub">Here is your day at a glance.</p>
      <div class="chips">
        <span class="chip">${icon("calendar")}${dateText}</span>
        <span class="chip">${icon("cloud")}Weather: coming soon</span>
      </div>
      ${nameArea}
    </div>
    <div class="hero-art" aria-hidden="true">${icon("academics")}</div>`;

  // Connect the name buttons (they were just created, so we do it here)
  const form = document.getElementById("name-form");
  if (form) {
    const input = document.getElementById("name-input");
    if (editingName) input.focus();
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // stop the page from reloading
      saveValue(KEY_NAME, input.value.trim());
      saveValue(KEY_NAME_ASKED, true);
      editingName = false;
      renderHero();
    });
    document.getElementById("name-skip").addEventListener("click", () => {
      saveValue(KEY_NAME_ASKED, true);
      editingName = false;
      renderHero();
    });
  }
  const changeBtn = document.getElementById("name-change");
  if (changeBtn) {
    changeBtn.addEventListener("click", () => { editingName = true; renderHero(); });
  }
}

/* ----- 2. Announcement strip ----- */

let announcementCache = null; // remember it so we only fetch the file once
const FALLBACK_ANNOUNCEMENT = {
  text: "Welcome to IndieIU! New tools are being added step by step.",
  buttonLabel: "See all tools",
  link: "#/tools",
};

async function loadAnnouncement() {
  if (!announcementCache) {
    announcementCache = FALLBACK_ANNOUNCEMENT;
    try {
      const res = await fetch("data/announcements.json");
      if (res.ok) {
        const list = (await res.json()).announcements;
        if (list && list.length) announcementCache = list[0]; // use the first one
      }
    } catch (e) { /* opened as a file: keep the fallback */ }
  }

  const box = document.getElementById("announce");
  if (!box) return; // the person left the Home page while we were loading
  const a = announcementCache;
  const text = document.getElementById("announce-text");
  text.textContent = a.text;   // textContent is safe: it never runs HTML
  text.title = a.text;
  const btn = document.getElementById("announce-btn");
  btn.textContent = a.buttonLabel;
  btn.setAttribute("href", a.link);
  if (/^https?:/.test(a.link)) { btn.target = "_blank"; btn.rel = "noopener"; }
  box.hidden = false;
}

/* ----- 4. Focus timer ----- */

// The timer's state lives out here (not inside the page), so a running
// timer keeps going even if you visit another page and come back.
const timer = {
  duration: 25 * 60,  // chosen length, in seconds
  remaining: 25 * 60, // seconds left
  endTime: 0,         // the clock time when the timer will hit zero
  intervalId: null,
  state: "idle",      // "idle" | "running" | "paused" | "done"
};

const TIMER_MESSAGES = {
  idle: "Pick a length, then press Start.",
  running: "Stay focused. You've got this.",
  paused: "Paused. Press Start to continue.",
  done: "Time's up! Great work. Take a 5-minute break.",
};

// 1500 seconds -> "25:00"
function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// Runs 4 times a second while the timer is running.
// We compare against the real clock instead of subtracting 1 each tick,
// so the timer stays accurate even if the browser slows down background tabs.
function timerTick() {
  timer.remaining = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
  if (timer.remaining === 0) {
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    timer.state = "done";
    showToast("Focus session finished! Take a short break.");
  }
  updateTimerUI();
}

function startTimer() {
  if (timer.state === "running") return;
  if (timer.state === "done") timer.remaining = timer.duration; // start a fresh round
  timer.endTime = Date.now() + timer.remaining * 1000;
  timer.state = "running";
  timer.intervalId = setInterval(timerTick, 250);
  updateTimerUI();
}

function pauseTimer() {
  if (timer.state !== "running") return;
  clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.remaining = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
  timer.state = "paused";
  updateTimerUI();
}

function resetTimer() {
  clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.remaining = timer.duration;
  timer.state = "idle";
  updateTimerUI();
}

function setTimerLength(minutes) {
  timer.duration = minutes * 60;
  resetTimer(); // changing the length always starts over
}

// Copies the timer's state onto the screen
function updateTimerUI() {
  const display = document.getElementById("timer-display");
  if (!display) return; // we're on another page right now
  display.textContent = formatTime(timer.remaining);
  document.getElementById("timer-bar").style.width = `${(1 - timer.remaining / timer.duration) * 100}%`;
  document.getElementById("timer-msg").textContent = TIMER_MESSAGES[timer.state];
  document.getElementById("timer-start").disabled = timer.state === "running";
  document.getElementById("timer-pause").disabled = timer.state !== "running";
  document.querySelectorAll(".preset").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.minutes) * 60 === timer.duration);
  });
}

function initTimer() {
  document.querySelectorAll(".preset").forEach((btn) => {
    btn.addEventListener("click", () => setTimerLength(Number(btn.dataset.minutes)));
  });
  document.getElementById("timer-start").addEventListener("click", startTimer);
  document.getElementById("timer-pause").addEventListener("click", pauseTimer);
  document.getElementById("timer-reset").addEventListener("click", resetTimer);
  updateTimerUI();
}

/* ----- 7. Task planner ----- */

// Each task looks like: { id: 123, text: "Do homework", done: false }
let tasks = loadSaved(KEY_TASKS, []);
if (!Array.isArray(tasks)) tasks = [];

function saveTasks() { saveValue(KEY_TASKS, tasks); }

// Draws the task list and the "N to do" counter
function renderTasks() {
  const list = document.getElementById("task-list");
  if (!list) return;

  const todo = tasks.filter((t) => !t.done).length;
  const done = tasks.length - todo;
  document.getElementById("task-count").textContent = done ? `${todo} to do, ${done} done` : `${todo} to do`;

  if (!tasks.length) {
    list.innerHTML = `<li class="empty">No tasks yet. Add your first one above.</li>`;
    return;
  }
  list.innerHTML = tasks.map((t) => `
    <li class="task ${t.done ? "done" : ""}">
      <label class="task-check">
        <input type="checkbox" data-id="${t.id}" ${t.done ? "checked" : ""} />
        <span class="box">${icon("check")}</span>
        <span class="task-text">${escapeHTML(t.text)}</span>
      </label>
      <button class="icon-btn small" type="button" data-delete="${t.id}" aria-label="Delete task">${icon("trash")}</button>
    </li>`).join("");
}

function initTasks() {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");

  // Add a task
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    // id must be unique: current time plus a random number for safety
    tasks.push({ id: Date.now() * 1000 + Math.floor(Math.random() * 1000), text: text, done: false });
    saveTasks();
    input.value = "";
    renderTasks();
  });

  // Tick / untick (one listener for the whole list: event delegation again)
  list.addEventListener("change", (e) => {
    if (!e.target.matches("input[type=checkbox]")) return;
    const task = tasks.find((t) => t.id === Number(e.target.dataset.id));
    if (task) { task.done = e.target.checked; saveTasks(); renderTasks(); }
  });

  // Delete
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-delete]");
    if (!btn) return;
    tasks = tasks.filter((t) => t.id !== Number(btn.dataset.delete));
    saveTasks();
    renderTasks();
  });

  renderTasks();
}

/* ----- 8. Today on campus (upcoming dates) ----- */

let calendarCache = null;

// "2026-12-18" -> a real Date at midnight, local time
function parseDate(text) {
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Used only if data/calendar.json can't load. Dates are made relative to
// today so the list is never empty while you test.
function fallbackCalendar() {
  const samples = [
    [3, "Mid-semester exams begin", "Exam"],
    [9, "Internal assessment marks out", "Results"],
    [14, "Holiday", "Holiday"],
    [21, "Classes resume after break", "Classes"],
    [30, "Project submission deadline", "Deadline"],
  ];
  return samples.map(([days, title, type]) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { date: iso, title: title, type: type };
  });
}

async function loadCalendar() {
  if (!calendarCache) {
    calendarCache = fallbackCalendar();
    try {
      const res = await fetch("data/calendar.json");
      if (res.ok) calendarCache = (await res.json()).events;
    } catch (e) { /* opened as a file: keep the fallback */ }
  }

  const list = document.getElementById("date-list");
  if (!list) return;

  // Keep only today and later, sort by date, show the nearest 5
  const todayMidnight = new Date();
  todayMidnight.setHours(0, 0, 0, 0);
  const upcoming = calendarCache
    .map((ev) => ({ ...ev, when: parseDate(ev.date) }))
    .filter((ev) => ev.when >= todayMidnight)
    .sort((a, b) => a.when - b.when)
    .slice(0, 5);

  if (!upcoming.length) {
    list.innerHTML = `<li class="empty">No upcoming dates right now.</li>`;
    return;
  }
  list.innerHTML = upcoming.map((ev) => `
    <li class="date-item">
      <span class="date-badge">
        <strong>${ev.when.getDate()}</strong>
        <small>${ev.when.toLocaleDateString("en-IN", { month: "short" })}</small>
      </span>
      <span class="date-text">
        <strong>${escapeHTML(ev.title)}</strong>
        <small>${ev.when.toLocaleDateString("en-IN", { weekday: "long" })}, ${escapeHTML(ev.type)}</small>
      </span>
    </li>`).join("");
}

/* ---------- 8. EMERGENCY PAGE ---------- */

// What the person has chosen on this page: category pill, search text, sort
const emState = { category: "All", query: "", sortByDistance: false };

// Turns "1.2 km" into 1.2 and "800 m" into 0.8. Unknown distances become
// Infinity, which sorts them to the END of the list.
function distanceInKm(text) {
  if (!text) return Infinity;
  const match = String(text).toLowerCase().match(/([\d.]+)\s*(km|m)\b/);
  if (!match) return Infinity;
  const n = parseFloat(match[1]);
  return match[2] === "m" ? n / 1000 : n;
}

// The page layout. NOTE: the red "Call 112" banner is plain HTML on purpose.
// It does not wait for any data, so it is there instantly, even offline.
function emergencyPageHTML() {
  return `
  <div class="em-page">
    <div class="page-head">
      <h1>Emergency contacts</h1>
      <p>Tap Call to ring straight from your phone. Keep this page handy.</p>
    </div>

    <section class="em-alert" aria-label="Emergency number">
      <span class="em-alert-icon">${icon("siren")}</span>
      <div class="em-alert-text">
        <strong>In danger? Call 112 now</strong>
        <small>One number for police, fire and ambulance.</small>
      </div>
      <a class="em-call-big" href="tel:112">${icon("phone")}Call 112</a>
    </section>

    <div id="em-notice"></div>

    <div class="em-controls">
      <div class="em-pills" id="em-pills" role="group" aria-label="Filter by category"></div>
      <div class="em-tools">
        <div class="em-search">
          ${icon("search")}
          <input id="em-search" type="search" placeholder="Search by name…" autocomplete="off" aria-label="Search contacts by name" />
        </div>
        <button class="em-sort" id="em-sort" type="button" aria-pressed="false">${icon("sort")}Sort by distance</button>
      </div>
    </div>

    <p class="em-count" id="em-count" role="status"></p>
    <div class="em-grid" id="em-grid"><p class="empty">Loading contacts…</p></div>

    <footer class="em-foot">
      <p id="em-updated"></p>
      <p>Always verify numbers. This is an unofficial student-run list.</p>
    </footer>
  </div>`;
}

// Loads the data, then connects the pills, search box, sort button and cards
async function initEmergencyPage() {
  const data = await loadEmergencyData();
  const grid = document.getElementById("em-grid");
  if (!grid) return; // the person left this page while the data was loading

  // Start every visit fresh
  emState.category = "All";
  emState.query = "";
  emState.sortByDistance = false;

  // Warn if we are only showing the small built-in list
  if (data.fromFallback) {
    document.getElementById("em-notice").innerHTML = `
      <div class="em-notice">
        <strong>Showing national helplines only.</strong>
        data/emergency.js could not be read. Check that index.html has the line
        &lt;script src="data/emergency.js" defer&gt;&lt;/script&gt; above app.js, and that the file
        has no typo (open the browser Console with F12 to see the error).
      </div>`;
  }

  // "Last updated" note
  const updated = data.lastUpdated
    ? parseDate(data.lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "not available";
  document.getElementById("em-updated").textContent = `Last updated: ${updated}`;

  // Category pills: "All" plus one per category in the JSON file
  const pills = document.getElementById("em-pills");
  pills.innerHTML = [{ name: "All", short: "All" }, ...data.categories].map((cat) => `
    <button class="em-pill ${cat.name === "All" ? "active" : ""}" type="button"
            data-cat="${escapeHTML(cat.name)}" aria-pressed="${cat.name === "All"}">${escapeHTML(cat.short)}</button>`).join("");

  pills.addEventListener("click", (e) => {
    const btn = e.target.closest(".em-pill");
    if (!btn) return;
    emState.category = btn.dataset.cat;
    pills.querySelectorAll(".em-pill").forEach((p) => {
      const on = p === btn;
      p.classList.toggle("active", on);
      p.setAttribute("aria-pressed", String(on));
    });
    renderEmergencyCards(data);
  });

  // Search box (filters as you type)
  document.getElementById("em-search").addEventListener("input", (e) => {
    emState.query = e.target.value;
    renderEmergencyCards(data);
  });

  // Sort toggle
  const sortBtn = document.getElementById("em-sort");
  sortBtn.addEventListener("click", () => {
    emState.sortByDistance = !emState.sortByDistance;
    sortBtn.setAttribute("aria-pressed", String(emState.sortByDistance));
    renderEmergencyCards(data);
  });

  // Copy number buttons (event delegation: one listener for every card)
  grid.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const ok = await copyToClipboard(btn.dataset.copy);
    const label = btn.querySelector("span");
    label.textContent = ok ? "Copied!" : "Copy failed";
    btn.classList.toggle("copied", ok);
    clearTimeout(btn.resetTimer);
    btn.resetTimer = setTimeout(() => {
      label.textContent = "Copy number";
      btn.classList.remove("copied");
    }, 2000);
  });

  renderEmergencyCards(data);
}

// Copies text to the clipboard. Returns true if it worked.
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) { /* not allowed here (e.g. a file:// page): try the old way */ }
  try {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(box);
    box.select();
    const ok = document.execCommand("copy");
    box.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

// Applies the filter + search + sort, then draws the cards
function renderEmergencyCards(data) {
  const grid = document.getElementById("em-grid");
  if (!grid) return;

  const q = emState.query.trim().toLowerCase();
  let list = data.contacts.filter((c) => {
    // A contact matches a category if it belongs to it OR lists it in "alsoIn"
    const inCategory = emState.category === "All" || c.category === emState.category || (c.alsoIn || []).includes(emState.category);
    const matchesSearch = !q || `${c.name} ${c.address || ""}`.toLowerCase().includes(q);
    return inCategory && matchesSearch;
  });

  const anyDistance = data.contacts.some((c) => c.distance);
  if (emState.sortByDistance) {
    list = [...list].sort((a, b) => {
      const da = distanceInKm(a.distance), db = distanceInKm(b.distance);
      return da === db ? 0 : da < db ? -1 : 1;
    });
  }

  let countText = `Showing ${list.length} contact${list.length === 1 ? "" : "s"}`;
  if (emState.sortByDistance && !anyDistance) {
    countText += ". No distances have been added yet, so the normal order is kept.";
  }
  document.getElementById("em-count").textContent = countText;

  grid.innerHTML = list.length
    ? list.map(contactCardHTML).join("")
    : `<p class="empty">No contacts match. Try another category or clear the search box.</p>`;
}

// The HTML for ONE contact card
function contactCardHTML(c) {
  const name = escapeHTML(c.name);

  const badges = `
    <span class="em-tag">${escapeHTML(c.category)}</span>
    ${c.open24x7 ? `<span class="em-tag green">${icon("clock")}24x7</span>` : ""}
    ${c.placeholder ? `<span class="em-tag amber">Placeholder</span>` : ""}`;

  const where = [
    c.distance ? `<span class="em-where">${icon("pin")}${escapeHTML(c.distance)} away</span>` : "",
    c.address  ? `<span class="em-where">${escapeHTML(c.address)}</span>` : "",
  ].join("");

  // Extra phone numbers become small tap-to-call links
  const alts = (c.altPhones || []).length
    ? `<p class="em-alt">Also call: ${c.altPhones.map((p) => `<a href="${phoneHref(p)}">${escapeHTML(p)}</a>`).join("")}</p>`
    : "";

  const note = c.note ? `<p class="em-note">${escapeHTML(c.note)}</p>` : "";

  // Big call button. Placeholders get a switched-off version so nobody dials 0000000000.
  const callBtn = c.placeholder
    ? `<span class="em-call disabled" aria-disabled="true">${icon("phone")}Number not added yet</span>`
    : `<a class="em-call" href="${phoneHref(c.phone)}" aria-label="Call ${name} on ${escapeHTML(c.phone)}">${icon("phone")}Call ${escapeHTML(c.phone)}</a>`;

  const directions = /^https?:\/\//.test(c.mapLink || "")
    ? `<a class="em-btn" href="${escapeHTML(c.mapLink)}" target="_blank" rel="noopener">${icon("navigation")}Directions</a>`
    : "";
  const copy = c.placeholder
    ? ""
    : `<button class="em-btn" type="button" data-copy="${escapeHTML(c.phone)}">${icon("copy")}<span aria-live="polite">Copy number</span></button>`;

  return `
    <article class="em-card">
      <div>
        <h3>${name}</h3>
        <div class="em-badges">${badges}</div>
      </div>
      ${where ? `<div class="em-wheres">${where}</div>` : ""}
      ${alts}
      ${note}
      <div class="em-actions">
        ${callBtn}
        ${directions || copy ? `<div class="em-secondary">${directions}${copy}</div>` : ""}
      </div>
    </article>`;
}

/* ---------- 9. FACULTY DIRECTORY + OFFICIAL LINKS ---------- */

// Colours for the round initials badges (they repeat if there are more people)
const FACULTY_TINTS = ["#3b82f6", "#10b981", "#f59e0b", "#a855f7", "#ec4899", "#06b6d4"];

// "Dr. Manisha Bharati" -> "MB" (ignores titles like Dr., Prof., Mr., Mrs.)
function initialsOf(name) {
  const words = name.replace(/\b(dr|prof|mr|mrs|ms)\.?\s/gi, "").trim().split(/\s+/);
  const first = words[0] ? words[0][0] : "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Reads the list from data/faculty.js (loaded by index.html before this file)
function getFaculty() {
  const data = window.FACULTY_DATA;
  return data && Array.isArray(data.faculty) ? data.faculty : null;
}

function facultyPageHTML(page) {
  return `
  <div class="page-head">
    <h1>${page.title}</h1>
    <p>${page.blurb}</p>
  </div>
  <div class="fac-notice">
    Phone numbers and email addresses are <strong>not added yet</strong>.
    The Call and Email buttons switch on automatically once they are added in <code>data/faculty.js</code>.
  </div>
  <div class="fac-tools">
    <div class="em-search">
      ${icon("search")}
      <input id="fac-search" type="search" placeholder="Search by name or subject…" autocomplete="off" aria-label="Search faculty" />
    </div>
  </div>
  <p class="em-count" id="fac-count" role="status"></p>
  <div class="fac-grid" id="fac-grid"></div>`;
}

function initFacultyPage() {
  const search = document.getElementById("fac-search");
  search.addEventListener("input", () => renderFaculty(search.value));
  renderFaculty("");
}

function renderFaculty(query) {
  const grid = document.getElementById("fac-grid");
  if (!grid) return;
  const all = getFaculty();
  if (!all) {
    grid.innerHTML = `<p class="empty">The faculty list could not be loaded. Check that index.html has the line for data/faculty.js.</p>`;
    return;
  }
  const q = query.trim().toLowerCase();
  const list = all.filter((f) => `${f.name} ${f.role} ${f.subject}`.toLowerCase().includes(q));
  document.getElementById("fac-count").textContent = `Showing ${list.length} of ${all.length} faculty`;

  grid.innerHTML = list.length
    ? list.map((f, i) => facultyCardHTML(f, all.indexOf(f))).join("")
    : `<p class="empty">No faculty match your search.</p>`;
}

function facultyCardHTML(f, index) {
  const tint = FACULTY_TINTS[index % FACULTY_TINTS.length];
  const hasPhone = f.phone && f.phone.trim();
  const hasEmail = f.email && f.email.trim();

  // A real link when the value exists, otherwise a switched-off placeholder button
  const callBtn = hasPhone
    ? `<a class="fac-btn" href="${phoneHref(f.phone)}">${icon("phone")}Call</a>`
    : `<span class="fac-btn disabled" aria-disabled="true">${icon("phone")}Call: not added</span>`;
  const mailBtn = hasEmail
    ? `<a class="fac-btn" href="mailto:${escapeHTML(f.email.trim())}">${icon("mail")}Email</a>`
    : `<span class="fac-btn disabled" aria-disabled="true">${icon("mail")}Email: not added</span>`;

  return `
    <article class="fac-card">
      <div class="fac-top">
        <span class="fac-avatar" style="--tint:${tint}" aria-hidden="true">${escapeHTML(initialsOf(f.name))}</span>
        <div class="fac-info">
          <h3>${escapeHTML(f.name)}</h3>
          ${f.role ? `<span class="em-tag green">${escapeHTML(f.role)}</span>` : ""}
        </div>
      </div>
      ${f.subject ? `<p class="fac-subject">${escapeHTML(f.subject)}</p>` : ""}
      <div class="fac-actions">${callBtn}${mailBtn}</div>
    </article>`;
}

// The "Official university links" block on the Study Materials page
function officialLinksHTML() {
  const data = window.LINKS_DATA;
  const links = data && Array.isArray(data.links) ? data.links : [];
  if (!links.length) return "";
  const cards = links.map((l) => {
    let host = "";
    try { host = new URL(l.url).hostname; } catch (e) {}
    return `
      <a class="link-card" href="${escapeHTML(l.url)}" target="_blank" rel="noopener">
        <span class="card-icon">${icon(ICONS[l.icon] ? l.icon : "external")}</span>
        <span class="link-text">
          <strong>${escapeHTML(l.title)}</strong>
          <small>${escapeHTML(l.description || "")}</small>
          <small class="link-host">${escapeHTML(host)}</small>
        </span>
        <span class="link-ext" aria-hidden="true">${icon("external")}</span>
      </a>`;
  }).join("");
  return `
    <h2 class="section-title">Official university links</h2>
    <div class="link-grid">${cards}</div>
    <div class="spacer"></div>`;
}

/* ---------- START THE APP ---------- */
buildSidebar();
renderPage();
renderModalContacts();
