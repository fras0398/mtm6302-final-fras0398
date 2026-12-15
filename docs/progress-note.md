# Final Project Progress Note — Development, Client Feedback & Testing

**Project:** SCP Safety Guide (`mtm6302-final-fras0398`)  
**Developer:** Caleb Fraser (`fras0398`)  
**Client:** Lucas (`bell0729`)  
**Course:** MTM6302 — Web Development & Content Management  
**Live Website:** [https://fras0398.github.io/mtm6302-final-fras0398/](https://fras0398.github.io/mtm6302-final-fras0398/)  
**Repository:** [https://github.com/fras0398/mtm6302-final-fras0398](https://github.com/fras0398/mtm6302-final-fras0398)

---

## 1. Architecture & Implementation Summary
Across Milestones 2–4, I translated Lucas's client brief, wireframes, and design palette into a complete, responsive, vanilla JavaScript web application deployed on GitHub Pages:

* **Semantic HTML5 Structure (`index.html`):** Built with accessible landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), a skip-to-content link, ARIA live status banners, 5-level security clearance buttons (`Level 1`–`Level 5`), a directory toolbar, pinned bookmarks section, empty-filter state card, full-screen SCP detail view, and a missing-data fallback card.
* **Mobile-First Responsive CSS (`css/styles.css`):** Designed mobile-first at `375px` (single-column compact cards with `76px` schematics and `44px` touch targets), scaling to `768px` (2-column vertical cards with full button labels) and `1280px+` (single-row header, 3-column anomaly directory grid, and a 2-column emergency detail layout).
* **Modular JavaScript & Structured Dataset (`js/app.js` & `data/scps.js`):** Implemented full state management, `localStorage` persistence (`scpGuide_clearance`, `scpGuide_bookmarks`, `scpGuide_theme`), dual-layer clearance redaction, bookmark pinning/filtering, light/dark theme switching, keyboard accessibility (`Enter`, `Space`, and `Escape`), and `?state=` URL preview hooks.

---

## 2. Updates Applied from Client Reply (Nov 26, 2026)
1. **Re-Containment Procedure Displayed Immediately on Card Click:**
   * Updated `openScpDetail()` in `js/app.js` so `appState.recontainmentOpen` defaults to `true` whenever an unlocked SCP card is opened, displaying the scientist re-containment steps (or specialist team warning) right away while keeping the collapse/expand toggle button.
2. **Complete Second-Document Data on Detail View:**
   * Populated `data/scps.js` and the Anomaly Profile section in `index.html` with every detail from Lucas's reference document—including SCP number, nickname, object class, schematic image (with `SCP-096` visual hazard suppression), breach survival steps, re-containment steps (including `SCP-330`'s conditional test-spill rules), and all extra anomaly notes (`SCP-049-2` instances, `SCP-096`'s `5m x 5m x 5m` windowless box and scrambler goggles, `SCP-106`'s magnetic levitation and pocket dimension, `SCP-087`'s flashlight note, and `SCP-035`'s changing visual records).
3. **Unchanged Client Security Clearances:**
   * Verified and preserved all 11 security clearance levels (`Level 1` through `Level 5`) exactly as specified in Lucas's second document.
4. **Light Theme Default + Optional Dark Theme Toggle:**
   * Kept Lucas's light theme (`#f4f4f4` / `#d7d7d7` with `#64030f` / `#850005` crimson accents) as default and added a persistent Light/Dark theme toggle button in the header (`localStorage` key `scpGuide_theme`).

---

## 3. Final Testing & Quality Verification
* **Responsive Viewport Testing:** Tested across `375px` (mobile), `768px` (tablet), and `1280px+` (desktop) to confirm zero horizontal overflow, legible typography, and `44px` minimum interactive touch targets.
* **Functional & Persistence Verification:** Verified all 10 acceptance test cases in [`docs/testing-record.md`](testing-record.md), including Level 1–5 clearance unlocking, duplicate-click error banners, bookmark pinning/filtering, selective bookmark clearing without resetting clearance, `localStorage` persistence across browser refreshes, and the missing-record fallback protocol.
* **Accessibility & Code Validation:** Separated interactive card activation (`role="button"` and `tabindex="0"` on `.scp-card-body`) from `.card-bookmark-btn` to avoid nested buttons, added `Escape` key support to exit detail/fallback views, verified visible `:focus-visible` outlines across both themes, and validated clean HTML5 and CSS.
