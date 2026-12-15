# Technical Summary — JavaScript Concepts & Code Mapping

**Project:** SCP Safety Guide (`mtm6302-final-fras0398`)  
**Developer:** Caleb Fraser (`fras0398`)  
**Files Covered:** `data/scps.js` (402 lines) and `js/app.js` (679 lines)

This document maps each required JavaScript concept to its exact implementation in the repository.

---

## 1. Variables (`const` and `let`)
Block-scoped `const` is used by default for configuration constants, state containers, DOM references, and computed values that are not reassigned, while `let` is reserved for values that change within a block scope:

* **`data/scps.js` (line 7):** `const SCP_DATABASE = [...]` stores the immutable array of 11 SCP anomaly objects.
* **`js/app.js` (lines 29–33):** `const STORAGE_KEYS` defines the three `localStorage` keys (`"scpGuide_clearance"`, `"scpGuide_bookmarks"`, `"scpGuide_theme"`).
* **`js/app.js` (lines 35–42):** `const appState` holds the centralized application state properties.
* **`js/app.js` (lines 44–104):** `const dom` caches all queried DOM elements once at script load so functions do not repeatedly query the document.
* **`js/app.js` (lines 118–137, 168, 239–242, 287–289):** Local `const` variables such as `savedClearance`, `parsed`, `nextTheme`, `unlocked`, `bookmarked`, `pinnedScps`, and `directoryScps` hold intermediate values inside functions.

---

## 2. Objects & Nested Data Structures
Structured JavaScript objects organize both the domain dataset and runtime UI state:

* **Anomaly Data Objects (`data/scps.js`, lines 8–401):** `SCP_DATABASE` contains 11 structured objects (`SCP-1025` through `SCP-076-2`). Each object combines primitive fields (`id`, `number`, `nickname`, `objectClass`, `minClearance`, `isVisualHazard`, `imageUrl`, `imageAlt`, `imageCaption`, `shortSummary`, `desktopSummary`, `description`), arrays (`additionalNotes`, `safetyPlan`), and nested objects:
  * `restrictedDetails`: `{ requiredLevel, text }`
  * `recontainment`: `{ canScientistRecontain, statusBadge, steps, warningMessage }`
* **State & Lookup Objects (`js/app.js`, lines 29–104):** `STORAGE_KEYS`, `appState`, and `dom` group related keys, flags, and element references into clean namespaces.

---

## 3. Functions
Application behaviour is broken into single-responsibility functions in `js/app.js`:

* **Initialization & State Hydration:** `initApp()` (line 106) loads and validates persisted preferences from `localStorage` and triggers the initial UI render.
* **Data Filtering & Access Checks:** `isScpUnlocked(scp)` (line 147) evaluates clearance eligibility; `getVisibleScps()` (line 151) partitions `SCP_DATABASE` into `pinnedScps` and `directoryScps`.
* **Theme Management:** `applyTheme(theme)` (line 167) and `toggleTheme()` (line 182) manage Light/Dark theme attributes and ARIA states.
* **DOM Rendering:** `showBanner(type, message)` (line 209), `hideBanner()` (line 225), `renderHeader()` (line 229), `buildCardMarkup(scp)` (line 238), `renderCardList()` (line 286), `openScpDetail(scpId)` (line 320), `updateDetailBookmarkButton()` (line 407), and `closeDetailView()` (line 417).
* **User Actions & Persistence:** `setClearanceLevel(level)` (line 437), `toggleBookmark(scpId)` (line 474), `toggleRecontainment()` (line 500), and `clearAllBookmarks()` (line 507).
* **Preview & Event Wiring:** `setLoadingState(isLoading)` (line 533), `applyPreviewStateFromUrl()` (line 537), and `bindEvents()` (line 598).

---

## 4. Logic & Control Flow
Conditional statements and array methods control access rules, error handling, and content branching:

* **Clearance Gating (`isScpUnlocked`, line 148):** Uses `appState.clearanceLevel >= scp.minClearance` to determine whether an anomaly card is unlocked or redacted.
* **Duplicate Clearance Validation (`setClearanceLevel`, lines 438–444):** Validates `level >= 1 && level <= 5` and checks `if (level === appState.clearanceLevel)` to trigger a top drop-down error banner when the user clicks their already-active clearance level, while allowing normal switching to other levels and back.
* **Missing Record & Unauthorized Access Guards (`openScpDetail`, lines 323–341):** Checks `if (!scp)` to route missing records to `#fallback-detail-card` with a broad emergency safety protocol, and checks `if (!isScpUnlocked(scp))` to block unauthorized access.
* **Re-Containment & Visual Hazard Branching (`openScpDetail`, lines 354–382 & `buildCardMarkup`, line 264):** Branches on `scp.recontainment.canScientistRecontain` to display either step-by-step scientist instructions or a specialist team warning, and checks `scp.isVisualHazard` to suppress `SCP-096`'s face behind `assets/visual-hazard-suppressed.svg`.
* **Inner Addendum Redaction (`openScpDetail`, lines 393–399):** Compares `appState.clearanceLevel >= scp.restrictedDetails.requiredLevel` to toggle between decrypted containment notes and `[REDACTED]` blocks.
* **URL State Routing (`applyPreviewStateFromUrl`, lines 542–592):** Uses a `switch (state)` statement on `URLSearchParams` to inspect any prepared UI state (`level4`, `bookmarked`, `empty-filter`, `error-clearance`, `detail-035`, `detail-096`, `dark-theme`, `fallback`, `loading`).

---

## 5. Updating the DOM
All interface updates are driven dynamically from JavaScript state:

* **Card Grid & Pinned Bookmarks (`renderCardList`, lines 286–318; `buildCardMarkup`, lines 238–284):** Generates card markup via `.map().join("")` and injects it into `#scp-list-container` and `#pinned-cards-grid`, updates `.bookmark-count` badges, updates `#directory-summary`, and toggles `hidden` on `#pinned-bookmarks-section`, `#empty-bookmarks-state`, and `#all-anomalies-section`.
* **Detail & Fallback Views (`openScpDetail`, lines 343–405):** Populates `#detail-header-meta`, `#safety-plan-list`, `#recontain-steps-list`, `#detail-image`, `#detail-extra-notes`, and `#detail-restricted-text`, switching visibility between `#directory-view`, `#scp-detail-view`, and `#fallback-detail-card`.
* **Accessibility & Visual States (`renderHeader`, lines 229–236; `applyTheme`, lines 167–180; `toggleRecontainment`, lines 500–505):** Updates `.is-active` classes, `data-theme` on `document.documentElement`, and `aria-pressed` / `aria-expanded` attributes.

---

## 6. DOM Events (`addEventListener`)
Zero inline `onclick` or `onkeydown` attributes are used in `index.html`; all listeners are registered cleanly in `bindEvents()` (lines 598–674) after `DOMContentLoaded` (line 676):

* **Direct Control Listeners:** `click` listeners on `.clearance-btn` buttons, `#theme-toggle-btn`, `#banner-dismiss-btn`, `#filter-bookmarked-btn`, `#clear-bookmarks-btn`, `#show-all-scps-btn`, `#back-to-list-btn`, `#fallback-back-btn`, `#recontain-toggle-btn`, and `#detail-bookmark-btn`.
* **Event Delegation on Card Grids (lines 627–657):** `handleCardContainerClick` and `handleCardContainerKeydown` attach to `#scp-list-container` and `#pinned-cards-grid` using `event.target.closest(...)` so dynamically re-rendered cards and bookmark buttons work without re-binding listeners.
* **Keyboard Accessibility (lines 643–652 & 669–673):** Supports `Enter` and `Space` to open focused SCP cards and `Escape` to close open detail or fallback views.

---

## 7. Local Storage Persistence
Client-side persistence is implemented safely in `js/app.js`:

* **Safe Read & Validation (`initApp`, lines 117–142):** Reads `scpGuide_clearance`, `scpGuide_bookmarks`, and `scpGuide_theme` inside a `try/catch` block (protecting against restricted browser storage modes), validates integer bounds (`1`–`5`), parses JSON with `JSON.parse()`, and filters saved IDs against `SCP_DATABASE`.
* **Automatic Saves (`toggleTheme`, line 186; `setClearanceLevel`, line 448; `toggleBookmark`, line 491):** Serializes updates using `JSON.stringify()` for bookmarks and string values for clearance and theme whenever user preferences change.
* **Selective Clear (`clearAllBookmarks`, lines 507–523):** Overwrites only `STORAGE_KEYS.bookmarks` (`"scpGuide_bookmarks"`) with `JSON.stringify([])`, preserving `appState.clearanceLevel` (`"scpGuide_clearance"`), `"scpGuide_theme"`, and any unrelated keys on the same origin.
