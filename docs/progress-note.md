# Milestone 3 Progress Note — Development, Client Feedback & Testing

**Project:** SCP Safety Guide (`mtm6302-final-fras0398`)  
**Developer:** Caleb Fraser (`fras0398`)  
**Client:** Lucas  
**Course:** MTM6302  
**Live Prototype:** [https://fras0398.github.io/mtm6302-final-fras0398/](https://fras0398.github.io/mtm6302-final-fras0398/)  
**Repository:** [https://github.com/fras0398/mtm6302-final-fras0398](https://github.com/fras0398/mtm6302-final-fras0398)

---

## 1. Milestone 3 Interface & Architecture Summary
During Milestone 3, I translated the Milestone 2 wireframes, design tokens, and feature scope into a complete, responsive HTML/CSS prototype paired with a structured JavaScript implementation plan (`js/app.js` and `data/scps.js`) deployed on GitHub Pages:
- **Semantic HTML5 Structure (`index.html`):** Built with accessible landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), a skip-to-content link, ARIA live status banners, 5-level security clearance buttons (`Level 1`–`Level 5`), a directory toolbar, pinned bookmarks section, empty-filter state card, full-screen SCP detail view, and a missing-data fallback card.
- **Mobile-First Responsive CSS (`css/styles.css`):** Designed mobile-first at `375px` (single-column compact cards with `76px` schematics and `44px` touch targets), scaling to `768px` (2-column vertical cards with full button labels) and `1280px+` (single-row header, 3-column anomaly directory grid, and a 2-column emergency detail layout).
- **JavaScript Implementation Plan & Prototype (`js/app.js` & `data/scps.js`):** Organised into 8 documented modules with step-by-step pseudocode comments covering state variables, `localStorage` startup hydration, clearance access checks, light/dark theme switching, DOM rendering, event delegation, and `?state=` URL preview hooks for inspecting every UI state.

---

## 2. Updates Applied from Client Reply (Nov 26, 2026)
1. **Re-Containment Procedure Displayed Immediately on Card Click:**
   - Updated `openScpDetail()` in `js/app.js` and `index.html` so `appState.recontainmentOpen` defaults to `true` whenever an unlocked SCP card is opened, showing the scientist re-containment steps (or specialist team warning) immediately while retaining the collapse/expand button.
2. **Complete Second-Document Data on Detail View:**
   - Expanded `data/scps.js` and the Anomaly Profile section in `index.html` so every detail from Lucas's second document is displayed when a card is clicked—including SCP number, nickname, object class, image (with `SCP-096` visual hazard suppression), breach survival steps, re-containment steps (including `SCP-330`'s conditional test-spill rules), and all extra anomaly notes (`SCP-049-2` instances, `SCP-096`'s `5m x 5m x 5m` windowless box and scrambler goggles, `SCP-106`'s magnetic levitation and pocket dimension, `SCP-087`'s flashlight note, and `SCP-035`'s changing visual records).
3. **Unchanged Client Security Clearances:**
   - Verified and preserved all 11 security clearance levels (`Level 1` through `Level 5`) exactly as provided in Lucas's second document.
4. **Light Theme Default + Optional Dark Theme Toggle:**
   - Kept Lucas's light theme (`#f4f4f4` / `#d7d7d7` with `#64030f` / `#850005` crimson accents) as the default and added a persistent Light/Dark theme toggle button in the header (`localStorage` key `scpGuide_theme`).

---

## 3. Testing & Quality Verification
- **Responsive Viewport Testing:** Tested across `375px` (mobile), `768px` (tablet), and `1280px` (desktop) to confirm zero horizontal overflow, legible typography, and `44px` minimum interactive touch targets.
- **Prepared State Inspection:** Verified all 10 UI states (`default`, `?state=level4`, `?state=bookmarked`, `?state=empty-filter`, `?state=error-clearance`, `?state=detail-035`, `?state=detail-096`, `?state=dark-theme`, `?state=fallback`, and `?state=loading`).
- **Accessibility & HTML/CSS Validation:** Eliminated nested interactive elements on unlocked cards by placing `role="button"` and `tabindex="0"` on `.scp-card-body` separate from `.card-bookmark-btn`, verified visible keyboard focus rings across both themes, and confirmed clean semantic HTML5 and CSS.
