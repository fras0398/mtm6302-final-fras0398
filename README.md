# SCP Safety Guide (`mtm6302-final-fras0398`)

**Developer:** Caleb Fraser (`fras0398`)  
**Course:** MTM6302 — Web Development & Content Management  
**Client Brief:** Lucas  
**Milestone:** Milestone 3 — Responsive HTML/CSS Interface, Prepared UI States & JavaScript Implementation Plan  
**GitHub Repository:** [https://github.com/fras0398/mtm6302-final-fras0398](https://github.com/fras0398/mtm6302-final-fras0398)  
**Live GitHub Pages Prototype:** [https://fras0398.github.io/mtm6302-final-fras0398/](https://fras0398.github.io/mtm6302-final-fras0398/)

---

## Application Overview
The **SCP Safety Guide** is a mobile-first emergency containment reference terminal built for SCP Foundation staff and on-site researchers. It presents all 11 SCP entries from the client brief (`SCP-1025`, `SCP-999`, `SCP-087`, `SCP-330`, `SCP-008`, `SCP-035`, `SCP-049`, `SCP-096`, `SCP-106`, `SCP-610`, and `SCP-076-2`) with:
- **5-Level Security Clearance Redaction (`F4`):** Restricts higher-level SCP cards and sensitive containment details behind solid redaction bars until the matching clearance (`Level 1`–`Level 5`) is selected, and displays an error banner if the active level is clicked again.
- **Priority Breach Safety Plans & Full Anomaly Profiles (`F1`):** Displays SCP number, nickname, object class, custom schematic graphic (with `SCP-096` visual hazard suppression), step-by-step breach survival actions, and all extra notes from the client brief.
- **Immediate & Toggleable Re-Containment Protocol (`F3`):** Opens the `How to Re-Contain` section immediately upon clicking an unlocked SCP card (per client feedback), while keeping a collapsible toggle button for compact viewing.
- **Site-Specific Bookmarks & Selective Clear (`F2`):** Pins bookmarked SCPs to the top of the directory, filters by bookmarked entries with an empty-state view when none are saved, and clears saved bookmarks without resetting the user's security clearance level.
- **Light Theme Default + Optional Dark Theme Toggle:** Uses the client's light charcoal/grey palette (`#f4f4f4`, `#d7d7d7`, `#424248`, `#303034`) with crimson accents (`#64030f`, `#850005`) as default, paired with a persistent Light/Dark switcher stored in `localStorage`.

---

## Repository File Structure
```text
mtm6302-final-fras0398/
├── index.html                    # Semantic HTML5 interface (header, banners, directory, detail & fallback views)
├── css/
│   └── styles.css                # Mobile-first (375px), tablet (768px), and desktop (1280px+) responsive CSS
├── data/
│   └── scps.js                   # Structured dataset of all 11 SCP entries and exact client clearance levels
├── js/
│   └── app.js                    # Step-by-step JS implementation plan, pseudocode, and interactive logic
├── assets/
│   ├── scp-emblem.svg            # SCP Foundation header emblem and favicon
│   ├── visual-hazard-suppressed.svg # Visual hazard suppression graphic for SCP-096
│   └── scp-*.svg                 # 10 custom containment schematics for the remaining SCP entries
├── docs/
│   ├── communication-log.md      # Client outreach questions, reply summary, and scope decisions
│   └── progress-note.md          # Milestone 3 development, responsive testing, and client feedback log
└── README.md                     # Project overview, architecture, and state inspection guide
```

---

## How to Inspect Prepared Interface States
All Milestone 3 interface states are built into the HTML/CSS/JS prototype and can be inspected either by interacting with the controls in the header/toolbar or by appending `?state=<name>` to the live GitHub Pages URL:

| State Name | Preview URL Query | What It Demonstrates |
| :--- | :--- | :--- |
| **Default (Level 1)** | `index.html` | Initial light-theme directory with `SCP-1025` and `SCP-999` unlocked and 9 higher-clearance cards redacted. |
| **Clearance Level 4** | `?state=level4` | Unlocks Levels 1–4 (`SCP-087`, `SCP-330`, `SCP-008`, `SCP-035`, `SCP-049`, `SCP-096`) and displays the green/charcoal status banner. |
| **Bookmarked / Pinned** | `?state=bookmarked` | Pins `SCP-049` to the top `BOOKMARKED IN YOUR SITE` panel and updates the bookmark counter to `(1)`. |
| **Empty Filter State** | `?state=empty-filter` | Displays the `NO BOOKMARKED SCPs FOUND` empty-state card with a `Show All SCPs` reset button. |
| **Error Banner State** | `?state=error-clearance` | Displays the crimson top drop-down error alert triggered when clicking the currently active clearance level. |
| **Detail View (Scientist Re-Contain)** | `?state=detail-035` | Full-screen `SCP-035` detail view with Priority Breach Safety Plan, auto-opened Scientist Re-Containment steps, and full brief notes. |
| **Detail View (Visual Hazard)** | `?state=detail-096` | Full-screen `SCP-096` detail view demonstrating `[IMAGE SUPPRESSED: VISUAL HAZARD]` face protection and MTF-only re-containment warning. |
| **Dark Theme State** | `?state=dark-theme` | Switches the UI to the optional dark charcoal (`#1f1f23` / `#303034`) theme with high-contrast crimson accents. |
| **Missing Data Fallback** | `?state=fallback` | Displays the universal emergency breach protocol card when an SCP record ID is missing or fails to load. |
| **Loading Indicator** | `?state=loading` | Shows the header `SYNCING CLEARANCE...` spinner state. |

---

## Responsive Breakpoints
- **Mobile (`375px`):** Single-column card directory with compact `76px` thumbnails, 2-line truncated summaries, 5-column `L1`–`L5` clearance bar, and `44px` minimum touch targets.
- **Tablet (`768px`):** 2-column card grid with vertical `148px` schematic previews, full desktop summaries, and expanded button labels (`Level 1`–`Level 5`, `Filter by Bookmarked`).
- **Desktop (`1280px+`):** Single-row top navigation bar, 3-column anomaly directory grid within a `1280px` max-width container, and a 2-column detail layout (`1.55fr` safety/re-containment column + `1fr` visual/profile column).

---

## JavaScript Implementation Plan Summary (`js/app.js`)
1. **Variables & Application State:** Centralises `STORAGE_KEYS` (`scpGuide_clearance`, `scpGuide_bookmarks`, `scpGuide_theme`), `appState`, and cached DOM references (`dom`).
2. **Startup Routine (`initApp`):** Safely reads saved state from `localStorage` inside a `try/catch` block, validates clearance (`1`–`5`) and bookmark IDs against `SCP_DATABASE`, applies the saved theme, renders the initial directory, and checks `?state=` preview parameters.
3. **Access & Filter Helpers (`isScpUnlocked`, `getVisibleScps`):** Evaluates `appState.clearanceLevel >= scp.minClearance` and separates pinned bookmarks from the main directory list.
4. **Theme Management (`applyTheme`, `toggleTheme`):** Updates `data-theme` on `<html>`, toggles ARIA states on `#theme-toggle-btn`, and persists theme choice.
5. **DOM Rendering (`renderHeader`, `renderCardList`, `openScpDetail`, `closeDetailView`):** Dynamically renders locked/unlocked cards, enforces `SCP-096` visual suppression, opens re-containment instructions immediately when a card is clicked, and handles missing-record fallback views.
6. **User Actions (`setClearanceLevel`, `toggleBookmark`, `toggleRecontainment`, `clearAllBookmarks`):** Mutates state, updates `localStorage`, triggers status/error banners, and ensures `clearAllBookmarks()` preserves the active security clearance level.
7. **Event Delegation (`bindEvents`):** Attaches click and keyboard (`Enter`/`Space`) listeners to clearance buttons, toolbar controls, card grids, and detail view controls on `DOMContentLoaded`.
