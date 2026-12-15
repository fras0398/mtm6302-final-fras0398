# Final Project Reflection — Client & Developer Roles

**Student:** Caleb Fraser (`fras0398`)  
**Course:** MTM6302 — Web Development & Content Management  
**Developer Project Built:** **SCP Safety Guide** (for Client **Lucas**, `bell0729`)  
**Client Brief Authored in Milestone 1:** **StudySmart** (Post-Secondary Assignment & Assessment Tracker)

---

## 1. Developer Role Reflection (`SCP Safety Guide` for Client Lucas)

### Client Communication & Requirement Alignment
Reaching out to Lucas on November 26, 2026 before finalizing the interface layout prevented several potential mismatches between the initial brief and client expectations. In his reply, Lucas confirmed four critical requirements that directly shaped my implementation:
1. **Immediate Re-Containment Visibility (`F3`):** Rather than hiding re-containment instructions behind a collapsed accordion on initial click, Lucas asked for the re-containment procedure (when possible) to display right away when an SCP card is clicked. I updated `openScpDetail()` so `appState.recontainmentOpen` initializes to `true` on card open while retaining the toggle button so users can collapse it when focusing on evacuation steps.
2. **Complete Second-Document Coverage (`F1`):** Lucas emphasized displaying all extra notes from his reference PDF (`mtm6302-Milestone-1-bell0729-details.pdf`)—such as `SCP-049-2` instances, `SCP-096`'s `5m x 5m x 5m` windowless chamber and scrambler goggles, `SCP-106`'s magnetic levitation and pocket dimension, `SCP-330`'s 2-candy/24-hour spill rules, and `SCP-035`'s visual record morphing. Structuring `data/scps.js` with dedicated `additionalNotes` and `recontainment` properties ensured nothing was omitted.
3. **Preserving Exact Clearance Levels (`F4`):** Keeping every anomaly's exact `minClearance` level (`Level 1` through `Level 5`) intact maintained fidelity to the client's world-building and access hierarchy.
4. **Light Theme Default + Optional Dark Theme:** Keeping the light charcoal/grey palette (`#f4f4f4`, `#d7d7d7`, `#424248`, `#303034`) with crimson accents (`#64030f`, `#850005`) as default while adding a persistent Light/Dark theme toggle satisfied both his visual specification and usability in low-light environments.

### Scope Decisions
During Milestone 2 planning, I evaluated the optional facility evacuation route map mentioned as "if time permits" in Milestone 1. Because all 11 SCPs required distinct breach survival rules, conditional scientist vs. MTF/Hazmat re-containment logic, and dual-layer security clearance censoring, I documented a scope decision to prioritize complete 11-anomaly data accuracy, custom offline SVG schematics, and reliable `localStorage` persistence over an optional interactive map.

### Technical Challenges & Solutions
* **Dual-Layer Security Clearance Gating:** Implementing `F4` required censoring anomalies at two levels: locking entire cards on the directory grid when `appState.clearanceLevel < scp.minClearance`, and redacting inner `restrictedDetails` inside unlocked lower-clearance cards (such as Level 2 notes on `SCP-1025` and `SCP-999` or Level 5 notes on `SCP-049` and `SCP-096`). Centralizing state in `appState` and re-running `renderHeader()`, `renderCardList()`, and `openScpDetail()` whenever `setClearanceLevel()` executes kept both layers synchronized—including automatically closing and re-locking an open detail view if the user lowers their clearance below that SCP's threshold.
* **Duplicate-Level Feedback Without Dead-Ends:** Lucas's brief required showing an error banner if the user clicks their already-selected clearance level, while still allowing them to switch to another level and return later. Checking `if (level === appState.clearanceLevel)` at the start of `setClearanceLevel()` triggers the crimson error banner without mutating state or locking the buttons.
* **Visual Hazard Protection for `SCP-096`:** Because `SCP-096` lore prohibits viewing its face, I added an `isVisualHazard` boolean in `data/scps.js` so both the directory card thumbnail and the full-screen detail schematic render `[IMAGE SUPPRESSED: VISUAL HAZARD]` (`assets/visual-hazard-suppressed.svg`) rather than an unredacted portrait.

---

## 2. Client Role Reflection (`StudySmart` Brief Author)

In Milestone 1, I authored the client project brief for **StudySmart**, a post-secondary assignment and assessment tracker designed to help college and university students organize concurrent courses, due dates, and completion status.

Writing the brief from the client perspective highlighted how much a developer relies on concrete acceptance rules rather than general feature titles:
* **Defining Edge Cases Up Front:** Instead of simply asking to "add tasks" or "filter tasks," I specified exact rules for blank/whitespace validation, duplicate task detection (matching title, course, and due date), combined course + status filtering, and confirmation prompts before **Clear All** wipes saved data.
* **Specifying Screen States:** Explicitly defining the initial empty state (`"No assignments or assessments yet..."`), filtered empty state (`"No tasks match your selected filters."` with a **Reset Filters** button), and `localStorage` persistence rules made it clear what happens on first visit, after actions, and across page refreshes.
* **How Being a Client Improved My Developer Work:** Experiencing how ambiguous requirements create guesswork when writing a brief directly motivated my proactive outreach to Lucas on November 26 and my inclusion of `?state=` preview URLs and a missing-data fallback view in **SCP Safety Guide**.
