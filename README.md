# SCP Safety Guide (`mtm6302-final-fras0398`)

**Developer:** Caleb Fraser (`fras0398`)  
**Course:** MTM6302 — Web Development & Content Management (Algonquin College)  
**Client Brief:** Lucas (`bell0729`)  
**Submission:** Final Project  
**GitHub Repository:** [https://github.com/fras0398/mtm6302-final-fras0398](https://github.com/fras0398/mtm6302-final-fras0398)  
**Live GitHub Pages Site:** [https://fras0398.github.io/mtm6302-final-fras0398/](https://fras0398.github.io/mtm6302-final-fras0398/)

---

## Project Role Distinction (Client vs. Developer)

In accordance with the MTM6302 Final Project structure, this repository represents my work as the **Developer** building a web application assigned from a classmate's Milestone 1 brief:

* **Assigned Developer Project (This Repository):** **SCP Safety Guide**, originally proposed by client **Lucas (`bell0729`)**.
* **Separate Client Brief Authored in Milestone 1:** **StudySmart** (a post-secondary course and assessment deadline tracker designed by Caleb Fraser and assigned to another classmate to implement).

---

## Application Overview & Core Features

The **SCP Safety Guide** is a mobile-first emergency containment reference terminal built for SCP Foundation staff and on-site researchers. It presents all 11 SCP entries from the client brief (`SCP-1025`, `SCP-999`, `SCP-087`, `SCP-330`, `SCP-008`, `SCP-035`, `SCP-049`, `SCP-096`, `SCP-106`, `SCP-610`, and `SCP-076-2`) with:

* **5-Level Security Clearance Redaction (`F4`):** Restricts higher-level SCP cards and sensitive containment addenda behind solid redaction bars until the matching clearance (`Level 1`–`Level 5`) is selected, and triggers a drop-down error banner if the currently active level is clicked again.
* **Priority Breach Safety Plans & Full Anomaly Profiles (`F1`):** Displays SCP number, nickname, object class, custom schematic graphic (with `[IMAGE SUPPRESSED: VISUAL HAZARD]` face protection for `SCP-096`), step-by-step breach survival actions, and all extra notes from the client brief, plus a broad emergency fallback view if a record fails to load.
* **Immediate & Toggleable Re-Containment Protocol (`F3`):** Opens the `How to Re-Contain` section immediately upon clicking an unlocked SCP card (per client feedback), while keeping a collapsible toggle button for compact viewing and distinguishing scientist-authorized procedures from specialist MTF/Hazmat warnings.
* **Site-Specific Bookmarks & Selective Clear (`F2`):** Pins bookmarked SCPs to the top `BOOKMARKED IN YOUR SITE` section, filters by bookmarked entries with a helpful empty-state view when none are saved, and clears saved bookmarks without resetting the user's security clearance level.
* **Light Theme Default + Optional Dark Theme Toggle:** Uses the client's light charcoal/grey palette (`#f4f4f4`, `#d7d7d7`, `#424248`, `#303034`) with crimson accents (`#64030f`, `#850005`) as default, paired with a persistent Light/Dark switcher stored in `localStorage`.

---

## Repository File Structure

```text
mtm6302-final-fras0398/
├── index.html                                  # Semantic HTML5 interface (header, banners, directory, detail & fallback views)
├── css/
│   └── styles.css                              # Mobile-first (375px), tablet (768px), and desktop (1280px+) responsive CSS
├── data/
│   └── scps.js                                 # Structured dataset of all 11 SCP entries and exact client clearance levels
├── js/
│   └── app.js                                  # Complete ES6+ state management, DOM rendering, event delegation & localStorage logic
├── assets/
│   ├── scp-emblem.svg                          # SCP Foundation header emblem and favicon
│   ├── visual-hazard-suppressed.svg            # Visual hazard suppression graphic for SCP-096
│   └── scp-*.svg                               # 10 custom containment schematics for the remaining SCP entries
├── docs/
│   ├── assigned-brief.md                       # Summary of Lucas's Milestone 1 client brief and agreed scope
│   ├── application-plan-and-architecture.md    # Application architecture, file layout, and data model
│   ├── communication-log.md                    # Client outreach questions, reply summary, and handoff record
│   ├── progress-note.md                        # Development milestones, client feedback integration, and testing summary
│   ├── technical-summary.md                    # Mapping of required JavaScript concepts to exact code locations
│   ├── testing-record.md                       # Final acceptance and functional testing record (TC-01 to TC-10)
│   └── reflection.md                           # Reflection on both Developer and Client roles
└── README.md                                   # Project overview, setup instructions, technical summary, and state guide
```

---

## Setup & Usage Instructions

1. **Run Locally:** Clone or unzip the repository and open `index.html` in any modern web browser (or serve via VS Code Live Server). No build steps, package managers, or backend servers are required.
2. **Select Security Clearance (`L1`–`L5`):** Click any clearance level button in the header to unlock matching SCP entries and decrypt restricted containment notes.
3. **Inspect Emergency Protocols:** Click any unlocked SCP card (or press `Enter`/`Space` when focused) to view its Priority Breach Safety Plan and Scientist Re-Containment protocol. Press `Escape` or click **Back to Directory** to return.
4. **Bookmark Site Anomalies:** Click **Bookmark** on any unlocked card or inside the detail view to pin anomalies to the top of the directory, filter by bookmarked entries, or clear bookmarks without resetting your clearance level.

---

## Prepared Interface States (`?state=` Preview Hooks)

Any prepared UI state can be inspected interactively or by appending `?state=<name>` to `index.html` or the live GitHub Pages URL:

| State Name | Preview URL Query | What It Demonstrates |
| :--- | :--- | :--- |
| **Default (Level 1)** | `index.html` | Initial light-theme directory with `SCP-1025` and `SCP-999` unlocked and 9 higher-clearance cards redacted. |
| **Clearance Level 4** | `?state=level4` | Unlocks Levels 1–4 (`SCP-087`, `SCP-330`, `SCP-008`, `SCP-035`, `SCP-049`, `SCP-096`) and displays the status banner. |
| **Bookmarked / Pinned** | `?state=bookmarked` | Pins `SCP-049` to the top `BOOKMARKED IN YOUR SITE` panel and updates the bookmark counter to `(1)`. |
| **Empty Filter State** | `?state=empty-filter` | Displays the `NO BOOKMARKED SCPs FOUND` empty-state card with a `Show All SCPs` reset button. |
| **Error Banner State** | `?state=error-clearance` | Displays the crimson top drop-down error alert triggered when clicking the currently active clearance level. |
| **Detail View (Scientist Re-Contain)** | `?state=detail-035` | Full-screen `SCP-035` detail view with Priority Breach Safety Plan, auto-opened Scientist Re-Containment steps, and full brief notes. |
| **Detail View (Visual Hazard)** | `?state=detail-096` | Full-screen `SCP-096` detail view demonstrating `[IMAGE SUPPRESSED: VISUAL HAZARD]` face protection and MTF-only re-containment warning. |
| **Dark Theme State** | `?state=dark-theme` | Switches the UI to the optional dark charcoal (`#1f1f23` / `#303034`) theme with high-contrast crimson accents. |
| **Missing Data Fallback** | `?state=fallback` | Displays the universal emergency breach protocol card when an SCP record ID is missing or fails to load. |
| **Loading Indicator** | `?state=loading` | Shows the header `SYNCING CLEARANCE...` spinner state. |

---

## Data Sources & `localStorage` Isolation

* **Data Sources:** All 11 anomaly profiles, clearance levels, breach safety steps, and re-containment rules come directly from Lucas (`bell0729`)'s Milestone 1 Client Brief and reference specification (`data/scps.js`). All 12 SVG graphics in `assets/` were custom-created locally so the app works offline with zero broken images.
* **Stored Keys:**
  * `scpGuide_clearance` — Stores the active security clearance integer (`1`–`5`).
  * `scpGuide_bookmarks` — Stores a JSON-serialized array of bookmarked SCP IDs (e.g., `["SCP-1025","SCP-999"]`).
  * `scpGuide_theme` — Stores the selected theme (`"light"` or `"dark"`).
* **Storage Isolation:** `clearAllBookmarks()` only updates `scpGuide_bookmarks`, leaving `scpGuide_clearance`, `scpGuide_theme`, and any unrelated `localStorage` keys intact.

---

## Technical Summary (JavaScript Concepts)

Full details and exact line references are documented in [`docs/technical-summary.md`](docs/technical-summary.md).

| Required Concept | Implementation Location | Summary |
| :--- | :--- | :--- |
| **Variables** | `data/scps.js` (`SCP_DATABASE`), `js/app.js` (`STORAGE_KEYS`, `appState`, `dom`, `nextTheme`, `unlockedCount`) | Uses block-scoped `const` for immutable constants, state containers, and cached DOM nodes, and `let` where values are reassigned. |
| **Objects** | `data/scps.js` (`SCP_DATABASE` entries), `js/app.js` (`STORAGE_KEYS`, `appState`, `dom`) | Models each of the 11 SCPs as a structured object with nested `restrictedDetails` and `recontainment` objects and step arrays. |
| **Functions** | `js/app.js` (`initApp`, `isScpUnlocked`, `getVisibleScps`, `applyTheme`, `renderCardList`, `openScpDetail`, `setClearanceLevel`, `toggleBookmark`, `clearAllBookmarks`, `bindEvents`) | Organizes initialization, clearance checks, filtering, DOM rendering, state mutations, and event listeners into focused functions. |
| **Logic** | `js/app.js` (`isScpUnlocked`, `setClearanceLevel`, `openScpDetail`, `buildCardMarkup`, `renderCardList`) | Uses conditional logic (`if/else`, `switch`, comparison operators) for clearance gating, duplicate-level alerts, visual hazard suppression, and re-containment eligibility. |
| **Updating the DOM** | `js/app.js` (`showBanner`, `renderHeader`, `renderCardList`, `openScpDetail`, `applyTheme`) | Dynamically builds card HTML, toggles `hidden` sections, updates `aria-pressed` / `aria-expanded` attributes, and decrypts redacted text blocks. |
| **DOM Events** | `js/app.js` (`bindEvents`, `DOMContentLoaded`) | Attaches all listeners via `addEventListener()` (`click`, `keydown` for `Enter`, `Space`, and `Escape`) with event delegation on card grids. |
| **Local Storage** | `js/app.js` (`initApp`, `toggleTheme`, `setClearanceLevel`, `toggleBookmark`, `clearAllBookmarks`) | Wraps `localStorage.getItem()` / `setItem()` in `try/catch` blocks, validates parsed data with `JSON.parse()` / `Array.isArray()`, and preserves clearance when clearing bookmarks. |

---

## Reflection Summary & Known Limitations

* **Client & Developer Reflection:** Building **SCP Safety Guide** for Lucas reinforced the value of early client clarification—specifically auto-opening the re-containment panel when an SCP card is clicked, preserving exact clearance levels, and keeping the light charcoal/crimson palette as default with an optional dark mode toggle. Writing my own Milestone 1 brief (**StudySmart**) also showed how clear validation rules and empty-state definitions prevent ambiguity during implementation. See [`docs/reflection.md`](docs/reflection.md) for the full reflection.
* **Credits & Known Limitations:** Concept and anomaly specifications by client **Lucas (`bell0729`)**; SCP lore inspired by the [SCP Foundation Wiki](https://scp-wiki.wikidot.com/scp-hub) (CC BY-SA 3.0); responsive UI, custom SVG schematics, and JavaScript implementation by **Caleb Fraser (`fras0398`)**. The optional interactive facility evacuation route map noted as "if time permits" in Milestone 1 was deferred in favour of complete 11-anomaly protocols, dual-layer clearance redaction, and offline SVG schematics.
