# Assigned Client Project Brief — SCP Safety Guide

* **Client:** Lucas (`bell0729`)
* **Developer:** Caleb Fraser (`fras0398`)
* **Application Title:** SCP Safety Guide
* **Target Audience:** SCP Foundation personnel (primarily scientists and on-site staff)

## Summary of Agreed Core Requirements

1. **F1 – Breach Safety Information & Full-Screen Detail View (Highest Priority):**
   * Display SCP cards showing SCP number, nickname, object class, and schematic image.
   * Clicking an unlocked card opens a full-screen detailed view highlighting the **Priority Breach Safety Plan** first, followed by shelter instructions, containment metadata, and all additional details from the client reference document.
   * Visual cognitohazards (`SCP-096`) must suppress face imagery behind a `[IMAGE SUPPRESSED: VISUAL HAZARD]` shield.
   * Includes a **Back to Directory** button and a broad emergency fallback protocol if an SCP record fails to load.
2. **F2 – Site SCP Bookmarking & Filtering:**
   * Each unlocked card and detail view includes a Bookmark button that toggles bookmarked state and pins bookmarked SCPs to a dedicated **Bookmarked in Your Site** section above the main directory.
   * Includes a **Filter by Bookmarked** toggle (with an empty-state reset view when 0 bookmarks exist) and a **Clear All Bookmarks** button that preserves the user's active security clearance level.
   * Displays a top drop-down banner confirmation whenever bookmarks are added, removed, or cleared.
3. **F3 – Basic Scientist Re-Containment Procedures:**
   * Clicking an unlocked SCP card displays the **How to Re-Contain** section immediately (with a collapsible toggle button for compact viewing).
   * Shows step-by-step scientist re-containment instructions when safe (`SCP-1025`, `SCP-999`, `SCP-330` conditional spill rules, `SCP-035` with 2 guards) and displays a high-alert warning prohibiting scientist intervention when MTF/Hazmat teams are required (`SCP-087`, `SCP-008`, `SCP-049`, `SCP-096`, `SCP-106`, `SCP-610`, `SCP-076-2`).
4. **F4 – Censoring Information by Security Clearance (Levels 1–5):**
   * Header provides 5 clearance buttons (`Level 1` to `Level 5`), defaulting to `Level 1` on first visit.
   * Unlocks higher-clearance SCP cards (`minClearance`) and decrypts restricted containment notes (`restrictedDetails.requiredLevel`) as clearance increases, preserving all 11 clearance levels from the client document without alteration.
   * Clicking the already-active clearance button triggers a top error drop-down banner; switching to another level and back works normally.
5. **Visual Palette, Theme Toggle & Responsiveness:**
   * Light theme default using `#f4f4f4`, `#d7d7d7`, `#424248`, `#303034`, and crimson accents (`#64030f`, `#850005`), plus a persistent Light/Dark theme toggle in the header.
   * Mobile-first layout (`375px`) with concise summaries and compact labels, scaling to tablet (`768px`) and desktop (`1280px+`).
