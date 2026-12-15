# Application Plan & Architecture — SCP Safety Guide

* **Developer:** Caleb Fraser (`fras0398`)
* **Client:** Lucas (`bell0729`)
* **Course:** MTM6302 — Web Development & Content Management

## 1. Architecture Overview
The **SCP Safety Guide** is built as a client-side single-page web application using semantic HTML5, mobile-first responsive CSS3 (custom properties, CSS Grid, Flexbox), and modular vanilla ES6+ JavaScript with zero external dependencies.

### File Structure
* `index.html` — Semantic shell containing the skip link, header with 5-level security clearance bar and theme toggle, drop-down status/error banner, directory view (toolbar, pinned bookmarks, empty-filter state, 11-card anomaly grid), full-screen SCP detail view, missing-data fallback view, and footer.
* `css/styles.css` — Responsive stylesheet implementing the SCP Foundation light palette (`#f4f4f4`, `#d7d7d7`, `#424248`, `#303034`, `#64030f`, `#850005`), `html[data-theme="dark"]` dark theme tokens, breakpoints at `768px`, `900px`, `960px`, and `1060px`, and high-contrast `:focus-visible` outlines.
* `data/scps.js` — Data module defining `SCP_DATABASE` (11 anomaly objects matching every detail and clearance level from Lucas's client document).
* `js/app.js` — State management, `localStorage` persistence, clearance gating, DOM rendering, `?state=` URL preview inspection, and `addEventListener()` bindings.
* `assets/` — Local SVG Foundation emblem (`scp-emblem.svg`), `SCP-096` visual hazard shield (`visual-hazard-suppressed.svg`), and 10 custom containment schematics.
* `docs/` — Project documentation, communication log, progress note, technical summary, testing record, and reflection.

## 2. Data Model (`SCP_DATABASE` & `appState`)
Each object in `SCP_DATABASE` includes:
* `id`, `number`, `nickname`, `objectClass` (`"Safe"`, `"Euclid"`, or `"Keter"`), `minClearance` (`1`–`5`)
* `isVisualHazard` (boolean), `imageUrl` (string or `null`), `imageAlt`, `imageCaption`
* `shortSummary` (mobile 2-line preview), `desktopSummary` (tablet/desktop preview)
* `description` (full anomaly description), `additionalNotes` (array of extra brief notes)
* `restrictedDetails`: `{ requiredLevel, text }` (inner clearance-gated containment addendum)
* `safetyPlan`: ordered array of emergency breach survival steps
* `recontainment`: `{ canScientistRecontain, statusBadge, steps, warningMessage }`

Centralized runtime state is tracked in `appState`:
* `clearanceLevel` (`1`–`5`, default `1`)
* `bookmarkedIds` (array of pinned SCP ID strings)
* `filterBookmarkedOnly` (boolean)
* `activeScpId` (currently open SCP ID or `null`)
* `recontainmentOpen` (boolean, defaults to `true` when opening a detail view)
* `theme` (`"light"` or `"dark"`)

## 3. Scope & Design Decisions
* **Optional Facility Evacuation Map:** Marked as "if time permits" in Milestone 1; deferred so full engineering effort focused on accurate breach survival protocols for all 11 SCPs, dual-layer security clearance censoring, and reliable offline `localStorage` persistence.
* **Local SVG Schematics:** Custom SVG schematics were created for all anomalies (plus a visual hazard suppression graphic for `SCP-096`) to ensure zero broken external image links and descriptive screen-reader `alt` attributes.
