# IndieIU – Progress

Unofficial student-run portal for Indira University students (Generative AI mini project).

## Step 1 – App shell  ✅ DONE
- [x] Folder structure: `index.html`, `style.css`, `app.js`, `data/`
- [x] Dark-first theme (near-black) with light mode, blue accent `#2563eb`, Outfit font
- [x] Sidebar with logo
  - [x] WORKSPACE: Home, Study Materials, Academics, Faculty Directory
  - [x] EXPLORE: Attendance, Outlets, Campus Life
  - [x] Bottom: Settings, Emergency
- [x] Top bar: breadcrumb, red Emergency button, search box (Ctrl+K), theme toggle
- [x] Working navigation (URL hash routing, active link highlight, breadcrumb updates)
- [x] Placeholder content for every page
- [x] Theme toggle saved in `localStorage` (no flash on reload)
- [x] Emergency modal with one-tap call buttons (`tel:` links), loaded from `data/emergency.js`
- [x] Search box finds pages by name/keywords
- [x] Responsive: sidebar becomes a bottom tab bar on mobile

## Step 2 – Home page  ✅ DONE
- [x] Greeting hero: Good morning / afternoon / evening from the real time, name asked once and saved (`localStorage`), date chip, weather chip (placeholder), decorative gradient + icon
- [x] Announcement strip loaded from `data/announcements.json` (shows the first entry)
- [x] Quick access: 6 icon tiles (PYQs & Notes, LMS, CGPA Planner, Attendance, Faculty, All Tools)
- [x] Study space: focus timer with 25 / 50 min, Start, Pause, Reset and a "time's up" message (keeps running if you change pages)
- [x] Year cards (1st to 4th) with different tint colours, linking to Study Materials
- [x] Campus Outlets banner with Browse button
- [x] Task planner: add, tick off, delete, "N to do" counter, saved in `localStorage`
- [x] Today on campus: upcoming academic dates (day + month badges) from `data/calendar.json`
- [x] Responsive: sections stack on mobile; hover effects and smooth transitions
- [x] New placeholder page "All Tools" (opened from the tile; not in the sidebar)
- [x] New data files: `data/announcements.json`, `data/calendar.json`

## Step 3 – Emergency page + improved modal  ✅ DONE
- [x] `data/emergency.js` (was a .json file) rebuilt: categories + 16 contacts (national numbers 112, 108, 100, 101, 1091, 1098 plus the local numbers from `Genai.xlsx`)
- [x] Emergency page (`#/emergency`), opened from the sidebar and from "View all contacts" in the pop-up
  - [x] Red "In danger? Call 112 now" banner with a big call button (works instantly, needs no data)
  - [x] Category pills: All, National, Hospitals, Police, Campus, Pharmacy, Women and Child
  - [x] Search by name, "Sort by distance" toggle
  - [x] Contact cards: name, category tag, distance, 24x7 badge, address, Call, Directions (new tab), Copy number with "Copied!"
  - [x] "Last updated" note and "Always verify numbers" disclaimer
  - [x] Placeholder contacts show a switched-off Call button (nobody can dial 0000000000)
- [x] Emergency pop-up: top 5 contacts as large call buttons, "View all contacts" link
  - [x] Closes with the X, a click on the backdrop, and Escape
  - [x] Focus trap (Tab loops inside), page behind is inert and does not scroll
- [x] Red accents with separate dark and light theme colours

## Step 3b – Fixes + Faculty + Official links  ✅ DONE
- [x] Emergency data moved to `data/emergency.js` so the full list shows even when `index.html` is double-clicked
- [x] Faculty Directory page: 6 faculty from the Excel sheet (Dean and HOD first), search by name or subject
  - [x] Call and Email buttons are switched off ("not added") until you fill `phone` / `email` in `data/faculty.js`
- [x] Official university links (UMS, LMS, Library) on the Study Materials page, from `data/links.js`

## Pending (build in this order)
- [ ] Step 4 – Attendance tracker (add subjects, mark present/absent, % and bunk calculator, saved in localStorage)
- [ ] Step 5 – Study Materials (notes, PYQs, official LMS links from JSON)
- [ ] Step 6 – Academics (exam schedule, results / SGPA calculator)
- [ ] Step 8 – Campus Life (nearby PGs/hostels with warden contacts, clubs)
- [ ] Step 9 – Outlets (food outlets with timings)
- [ ] Step 10 – Full task planner page (Home already has a simple one)
- [ ] Step 11 – Settings page (branch, semester, clear data)
- [ ] Step 12 – Polish: real favicon, accessibility pass, deploy (GitHub Pages / Netlify)

## Things to fix before real use
- [ ] Add phone numbers and emails for the 6 faculty in `data/faculty.js`
- [ ] Replace the 2 **placeholder** entries in `data/emergency.js` (Campus security desk, Pharmacy) with real numbers
- [ ] Verify the Excel numbers flagged with a note in `emergency.js` (Aditya Birla '653', Wakad & Hinjewadi Police '/ 30', unnamed police station)
- [ ] Add full addresses, distances and exact map links to the local contacts (the Excel sheet only had names and numbers)
- [ ] Confirm which contacts are open 24x7 (only the national numbers are marked so)
- [ ] Verify all contact details with the university
- [ ] Replace the SAMPLE dates in `data/calendar.json` and the sample announcement in `data/announcements.json` with real ones
- [ ] Add real weather to the Home hero chip (needs a weather API)
- [ ] Add a clear "unofficial, not affiliated with Indira University" note in the footer/Settings

## Note: why the emergency data is a .js file
Browsers block `fetch()` of `.json` files when you double-click `index.html`, so the contacts would not show. `data/emergency.js` is loaded with a normal `<script>` tag, so it works either way. (`announcements.json` and `calendar.json` still use `fetch` and fall back to built-in sample text when opened by double-clicking.)

## How to run
Double-click `index.html`, or for the best results use the VS Code **Live Server** extension
(or run `python -m http.server` in this folder and open http://localhost:8000).
