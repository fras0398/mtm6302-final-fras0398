/* ==========================================================================
   js/app.js — final project interactive implementation
   handles security clearance levels, site bookmarks, card detail views,
   re-containment procedures, light/dark theme switching, and local storage

   implementation architecture overview:
   1. variables & state: define storage keys, default appState, and cache dom nodes
   2. startup routine: hydrate clearance, bookmarks, and theme from localStorage;
      render initial directory; apply any ?state= preview query parameter
   3. access & filter helpers: determine unlocked anomalies and pinned subsets
   4. theme management: toggle between default light theme and optional dark theme
   5. dom rendering: update banners, clearance buttons, card directory, detail view,
      and missing-record fallback protocol
   6. user actions & data persistence: update clearance level, toggle/clear
      bookmarks without wiping clearance, and toggle re-containment steps
   7. loading indicator & preview states: support milestone 3 state inspection
   8. event listeners: attach click and keyboard handlers on DOMContentLoaded
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. variables, storage keys, and main application state
   pseudocode:
   - store localStorage key names in STORAGE_KEYS so saved preferences stay consistent
   - initialize appState with safe defaults (clearanceLevel: 1, empty bookmarks,
     filterBookmarkedOnly: false, activeScpId: null, recontainmentOpen: true,
     theme: "light")
   - query and cache all required dom elements once on script load
   -------------------------------------------------------------------------- */
const STORAGE_KEYS = {
  clearance: "scpGuide_clearance",
  bookmarks: "scpGuide_bookmarks",
  theme: "scpGuide_theme"
};

const appState = {
  clearanceLevel: 1,
  bookmarkedIds: [],
  filterBookmarkedOnly: false,
  activeScpId: null,
  recontainmentOpen: true,
  theme: "light"
};

let bannerTimeoutId = null;

const dom = {
  clearanceButtons: document.querySelectorAll(".clearance-btn"),
  themeToggleBtn: document.getElementById("theme-toggle-btn"),
  themeOptionLight: document.getElementById("theme-option-light"),
  themeOptionDark: document.getElementById("theme-option-dark"),
  loadingIndicator: document.getElementById("loading-indicator"),
  statusBanner: document.getElementById("status-banner"),
  bannerIcon: document.getElementById("banner-icon"),
  bannerMessage: document.getElementById("banner-message"),
  bannerDismissBtn: document.getElementById("banner-dismiss-btn"),

  directoryView: document.getElementById("directory-view"),
  filterBookmarkedBtn: document.getElementById("filter-bookmarked-btn"),
  clearBookmarksBtn: document.getElementById("clear-bookmarks-btn"),
  bookmarkCountSpans: document.querySelectorAll(".bookmark-count"),
  directorySummary: document.getElementById("directory-summary"),

  pinnedSection: document.getElementById("pinned-bookmarks-section"),
  pinnedCardsGrid: document.getElementById("pinned-cards-grid"),
  emptyBookmarksState: document.getElementById("empty-bookmarks-state"),
  showAllScpsBtn: document.getElementById("show-all-scps-btn"),
  allAnomaliesSection: document.getElementById("all-anomalies-section"),
  scpListContainer: document.getElementById("scp-list-container"),

  detailView: document.getElementById("scp-detail-view"),
  backToListBtn: document.getElementById("back-to-list-btn"),
  detailHeaderMeta: document.getElementById("detail-header-meta"),
  safetyPlanList: document.getElementById("safety-plan-list"),
  recontainToggleBtn: document.getElementById("recontain-toggle-btn"),
  recontainBtnLabel: document.getElementById("recontain-btn-label"),
  recontainChevron: document.getElementById("recontain-chevron"),
  recontainPanel: document.getElementById("recontain-panel"),
  recontainPanelHeading: document.getElementById("recontain-panel-heading"),
  recontainStepsList: document.getElementById("recontain-steps-list"),
  recontainWarningText: document.getElementById("recontain-warning-text"),
  detailImage: document.getElementById("detail-image"),
  detailVisualCaption: document.getElementById("detail-visual-caption"),
  detailNumberVal: document.getElementById("detail-number-val"),
  detailNicknameVal: document.getElementById("detail-nickname-val"),
  detailClassVal: document.getElementById("detail-class-val"),
  detailClearanceVal: document.getElementById("detail-clearance-val"),
  detailRecontainVal: document.getElementById("detail-recontain-val"),
  detailDescription: document.getElementById("detail-description"),
  detailExtraNotes: document.getElementById("detail-extra-notes"),
  detailRestrictedReq: document.getElementById("detail-restricted-req"),
  detailRestrictedText: document.getElementById("detail-restricted-text"),
  detailBookmarkBtn: document.getElementById("detail-bookmark-btn"),

  fallbackView: document.getElementById("fallback-detail-card"),
  fallbackBackBtn: document.getElementById("fallback-back-btn")
};

/* --------------------------------------------------------------------------
   2. startup routine (hydrate saved data and render initial interface)
   pseudocode:
   - try reading saved clearance level, bookmarked ids array, and theme from
     localStorage inside a try/catch block (protects against private-browsing blocks)
   - validate clearance is an integer between 1 and 5
   - filter saved bookmark ids so only valid ids from SCP_DATABASE are kept
   - apply theme, sync clearance buttons in header, and render the card directory
   - inspect url query string (?state=...) to load any milestone 3 preview state
   -------------------------------------------------------------------------- */
function initApp() {
  try {
    const savedClearance = parseInt(localStorage.getItem(STORAGE_KEYS.clearance), 10);
    if (!Number.isNaN(savedClearance) && savedClearance >= 1 && savedClearance <= 5) {
      appState.clearanceLevel = savedClearance;
    }

    const savedBookmarksRaw = localStorage.getItem(STORAGE_KEYS.bookmarks);
    if (savedBookmarksRaw) {
      const parsed = JSON.parse(savedBookmarksRaw);
      if (Array.isArray(parsed)) {
        appState.bookmarkedIds = parsed.filter((id) =>
          SCP_DATABASE.some((scp) => scp.id === id)
        );
      }
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === "dark" || savedTheme === "light") {
      appState.theme = savedTheme;
    }
  } catch (err) {
    // fall back to default values if local storage is blocked
    appState.clearanceLevel = 1;
    appState.bookmarkedIds = [];
    appState.theme = "light";
  }

  applyTheme(appState.theme);
  renderHeader();
  renderCardList();
  applyPreviewStateFromUrl();
}

/* --------------------------------------------------------------------------
   3. helper functions for clearance checks and directory filtering
   pseudocode:
   - isScpUnlocked(scp): return true when appState.clearanceLevel >= scp.minClearance
   - getVisibleScps(): partition SCP_DATABASE into pinnedScps (matching
     appState.bookmarkedIds) and directoryScps (all items or pinned only)
   -------------------------------------------------------------------------- */
function isScpUnlocked(scp) {
  return appState.clearanceLevel >= scp.minClearance;
}

function getVisibleScps() {
  const pinnedScps = SCP_DATABASE.filter((scp) =>
    appState.bookmarkedIds.includes(scp.id)
  );
  const directoryScps = appState.filterBookmarkedOnly ? pinnedScps : SCP_DATABASE;
  return { pinnedScps, directoryScps };
}

/* --------------------------------------------------------------------------
   4. theme switching (light theme default with optional dark theme toggle)
   pseudocode:
   - applyTheme(theme): set data-theme attribute on <html> and update button
     aria-pressed, aria-label, icon, and text label
   - toggleTheme(): flip between "light" and "dark", save to localStorage, and
     display confirmation in the top status banner
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  appState.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);

  const isDark = nextTheme === "dark";
  dom.themeToggleBtn.setAttribute("aria-checked", String(isDark));
  dom.themeToggleBtn.setAttribute(
    "aria-label",
    isDark
      ? "Theme: Dark active. Activate to switch to light theme."
      : "Theme: Light active. Activate to switch to dark theme."
  );
  dom.themeOptionLight.classList.toggle("is-active", !isDark);
  dom.themeOptionDark.classList.toggle("is-active", isDark);
}

function toggleTheme() {
  const nextTheme = appState.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  } catch (err) {
    // ignore storage errors in private browsing mode
  }
  showBanner(
    "success",
    nextTheme === "dark" ? "Dark theme enabled." : "Light theme enabled."
  );
}

/* --------------------------------------------------------------------------
   5. screen rendering functions (banners, header, cards, and detail view)
   pseudocode:
   - showBanner(type, message) / hideBanner(): toggle top alert banner styling
   - renderHeader(): highlight active clearance button and update aria-pressed
   - buildCardMarkup(scp): return redacted locked card markup when clearance is
     too low, or unlocked card markup with visual hazard suppression for scp-096
   - renderCardList(): update bookmark counters, summary count, pinned section,
     empty-filter state card, and main scp grid
   - openScpDetail(scpId): validate record exists (otherwise show fallback view),
     check clearance, populate safety plan, open re-containment panel right away,
     render schematic/visual hazard warning, and redact restricted notes if needed
   -------------------------------------------------------------------------- */
function showBanner(type, message) {
  if (bannerTimeoutId) {
    clearTimeout(bannerTimeoutId);
    bannerTimeoutId = null;
  }

  dom.statusBanner.classList.remove("banner--success", "banner--error", "banner--warning");
  if (type === "error") {
    dom.statusBanner.classList.add("banner--error");
    dom.bannerIcon.textContent = "!";
  } else if (type === "warning") {
    dom.statusBanner.classList.add("banner--warning");
    dom.bannerIcon.textContent = "▲";
  } else {
    dom.statusBanner.classList.add("banner--success");
    dom.bannerIcon.textContent = "✓";
    bannerTimeoutId = setTimeout(() => {
      hideBanner();
    }, 5000);
  }
  dom.bannerMessage.textContent = message;
  dom.statusBanner.hidden = false;
}

function hideBanner() {
  if (bannerTimeoutId) {
    clearTimeout(bannerTimeoutId);
    bannerTimeoutId = null;
  }
  dom.statusBanner.hidden = true;
}

function renderHeader() {
  dom.clearanceButtons.forEach((btn) => {
    const btnLevel = Number(btn.dataset.level);
    const active = btnLevel === appState.clearanceLevel;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function buildCardMarkup(scp) {
  const unlocked = isScpUnlocked(scp);
  const bookmarked = appState.bookmarkedIds.includes(scp.id);
  const bookmarkLabel = bookmarked ? "★ Bookmarked" : "☆ Bookmark";
  const bookmarkActiveClass = bookmarked ? " is-active" : "";

  if (!unlocked) {
    return `
      <article class="scp-card scp-card--locked" data-scp-id="${scp.id}" aria-label="${scp.id} locked, Clearance Level ${scp.minClearance} required">
        <div class="scp-card-body">
          <div class="scp-thumb scp-thumb--locked" aria-hidden="true">LOCKED<br>LVL ${scp.minClearance}</div>
          <div class="scp-card-info">
            <h3 class="scp-card-code">${scp.id}: <span class="redacted-bar">[REDACTED]</span></h3>
            <p class="scp-card-meta">Class: ${scp.objectClass} | Clearance L${scp.minClearance}</p>
            <span class="redacted-block-line" aria-hidden="true"></span>
            <p class="lock-requirement-text">Clearance Level ${scp.minClearance} Required</p>
          </div>
        </div>
        <div class="scp-card-footer">
          <button type="button" class="btn btn--secondary card-bookmark-btn" data-bookmark-id="${scp.id}" disabled>&#9734; Bookmark</button>
        </div>
      </article>
    `;
  }

  const thumbMarkup = scp.isVisualHazard
    ? `<div class="scp-thumb scp-thumb--hazard" role="img" aria-label="${scp.imageAlt}">[IMAGE SUPPRESSED:<br>VISUAL HAZARD]</div>`
    : `<div class="scp-thumb"><img src="${scp.imageUrl}" alt="${scp.imageAlt}"></div>`;

  return `
    <article class="scp-card scp-card--unlocked" data-scp-id="${scp.id}">
      <div class="scp-card-body" tabindex="0" role="button" aria-label="Open ${scp.id} ${scp.nickname} safety guide">
        ${thumbMarkup}
        <div class="scp-card-info">
          <h3 class="scp-card-code">${scp.id}</h3>
          <p class="scp-card-nickname">${scp.nickname}</p>
          <p class="scp-card-meta">Class: ${scp.objectClass} | Clearance L${scp.minClearance}</p>
          <p class="scp-card-summary scp-card-summary--mobile">${scp.shortSummary}</p>
          <p class="scp-card-summary scp-card-summary--desktop">${scp.desktopSummary}</p>
        </div>
      </div>
      <div class="scp-card-footer">
        <button type="button" class="btn btn--secondary card-bookmark-btn${bookmarkActiveClass}" data-bookmark-id="${scp.id}" aria-pressed="${bookmarked}">${bookmarkLabel}</button>
      </div>
    </article>
  `;
}

function renderCardList() {
  const { pinnedScps, directoryScps } = getVisibleScps();
  const unlockedCount = SCP_DATABASE.filter((scp) => isScpUnlocked(scp)).length;
  const lockedCount = SCP_DATABASE.length - unlockedCount;

  dom.bookmarkCountSpans.forEach((span) => {
    span.textContent = String(appState.bookmarkedIds.length);
  });

  dom.clearBookmarksBtn.disabled = appState.bookmarkedIds.length === 0;
  dom.filterBookmarkedBtn.classList.toggle("is-active", appState.filterBookmarkedOnly);
  dom.filterBookmarkedBtn.setAttribute("aria-pressed", String(appState.filterBookmarkedOnly));
  dom.directorySummary.textContent = `Showing ${directoryScps.length} SCPs (${unlockedCount} Unlocked / ${lockedCount} Locked)`;

  // show pinned bookmarks at the top when at least one card is bookmarked
  if (pinnedScps.length > 0) {
    dom.pinnedSection.hidden = false;
    dom.pinnedCardsGrid.innerHTML = pinnedScps.map((scp) => buildCardMarkup(scp)).join("");
  } else {
    dom.pinnedSection.hidden = true;
    dom.pinnedCardsGrid.innerHTML = "";
  }

  // show empty message if filtering by bookmarks with nothing saved
  if (appState.filterBookmarkedOnly && pinnedScps.length === 0) {
    dom.emptyBookmarksState.hidden = false;
    dom.allAnomaliesSection.hidden = true;
    dom.scpListContainer.innerHTML = "";
  } else {
    dom.emptyBookmarksState.hidden = true;
    dom.allAnomaliesSection.hidden = false;
    dom.scpListContainer.innerHTML = directoryScps.map((scp) => buildCardMarkup(scp)).join("");
  }
}

function openScpDetail(scpId) {
  const scp = SCP_DATABASE.find((item) => item.id === scpId);

  // show fallback safety card if the scp record is missing
  if (!scp) {
    appState.activeScpId = null;
    dom.directoryView.hidden = true;
    dom.detailView.hidden = true;
    dom.fallbackView.hidden = false;
    showBanner("error", `Error: Record "${scpId}" failed to load. Broad emergency safety protocol active.`);
    return;
  }

  // block access if the user's clearance level is too low
  if (!isScpUnlocked(scp)) {
    showBanner(
      "error",
      `Clearance Denied: ${scp.id} requires Security Clearance Level ${scp.minClearance} (Current: Level ${appState.clearanceLevel}).`
    );
    return;
  }

  hideBanner();
  appState.activeScpId = scp.id;
  // display the re-containment section right away when a card is clicked
  appState.recontainmentOpen = true;

  dom.detailHeaderMeta.textContent = `${scp.id} — ${scp.nickname} | Class: ${scp.objectClass} | Clearance L${scp.minClearance}`;
  dom.safetyPlanList.innerHTML = scp.safetyPlan.map((step) => `<li>${step}</li>`).join("");

  dom.recontainPanel.hidden = false;
  dom.recontainToggleBtn.setAttribute("aria-expanded", "true");
  dom.recontainChevron.textContent = "▲";

  if (scp.recontainment.canScientistRecontain) {
    dom.recontainBtnLabel.textContent = "HOW TO RE-CONTAIN (SCIENTIST PROTOCOL)";
    dom.recontainPanelHeading.textContent = scp.recontainment.statusBadge;
    dom.recontainPanelHeading.classList.remove("recontain-panel-heading--warning");
    dom.recontainStepsList.hidden = false;
    dom.recontainStepsList.innerHTML = scp.recontainment.steps.map((s) => `<li>${s}</li>`).join("");
    dom.recontainWarningText.hidden = true;
  } else {
    dom.recontainBtnLabel.textContent = "HOW TO RE-CONTAIN (STATUS CHECK)";
    dom.recontainPanelHeading.textContent = scp.recontainment.statusBadge;
    dom.recontainPanelHeading.classList.add("recontain-panel-heading--warning");
    dom.recontainStepsList.hidden = true;
    dom.recontainStepsList.innerHTML = "";
    dom.recontainWarningText.hidden = false;
    dom.recontainWarningText.textContent = scp.recontainment.warningMessage;
  }

  // keep scp-096 face hidden behind the visual hazard shield
  if (scp.isVisualHazard || !scp.imageUrl) {
    dom.detailImage.src = "assets/visual-hazard-suppressed.svg";
    dom.detailImage.alt = scp.imageAlt;
    dom.detailVisualCaption.textContent = "[IMAGE SUPPRESSED: VISUAL HAZARD]";
  } else {
    dom.detailImage.src = scp.imageUrl;
    dom.detailImage.alt = scp.imageAlt;
    dom.detailVisualCaption.textContent = scp.imageCaption;
  }

  dom.detailNumberVal.textContent = scp.id;
  dom.detailNicknameVal.textContent = scp.nickname;
  dom.detailClassVal.textContent = scp.objectClass;
  dom.detailClearanceVal.textContent = `Level ${scp.minClearance}`;
  dom.detailRecontainVal.textContent = scp.recontainment.canScientistRecontain ? "Yes" : "No — Specialist Team";
  dom.detailDescription.textContent = scp.description;
  dom.detailExtraNotes.innerHTML = scp.additionalNotes.map((note) => `<li>${note}</li>`).join("");

  // show or redact higher-level clearance notes
  dom.detailRestrictedReq.textContent = `Level ${scp.restrictedDetails.requiredLevel}+`;
  if (appState.clearanceLevel >= scp.restrictedDetails.requiredLevel) {
    dom.detailRestrictedText.classList.remove("restricted-text--censored");
    dom.detailRestrictedText.textContent = scp.restrictedDetails.text;
  } else {
    dom.detailRestrictedText.classList.add("restricted-text--censored");
    dom.detailRestrictedText.textContent = `[REDACTED — CLEARANCE LEVEL ${scp.restrictedDetails.requiredLevel} REQUIRED TO VIEW RESTRICTED DETAILS]`;
  }

  updateDetailBookmarkButton();

  dom.directoryView.hidden = true;
  dom.fallbackView.hidden = true;
  dom.detailView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateDetailBookmarkButton() {
  if (!appState.activeScpId) return;
  const bookmarked = appState.bookmarkedIds.includes(appState.activeScpId);
  dom.detailBookmarkBtn.classList.toggle("is-active", bookmarked);
  dom.detailBookmarkBtn.setAttribute("aria-pressed", String(bookmarked));
  dom.detailBookmarkBtn.textContent = bookmarked
    ? `★ Bookmarked (${appState.activeScpId} Pinned)`
    : `☆ Bookmark ${appState.activeScpId}`;
}

function closeDetailView() {
  const previousScpId = appState.activeScpId;
  hideBanner();
  appState.activeScpId = null;
  dom.detailView.hidden = true;
  dom.fallbackView.hidden = true;
  dom.directoryView.hidden = false;
  renderCardList();

  if (previousScpId) {
    const targetCardBody = dom.scpListContainer.querySelector(
      `.scp-card[data-scp-id="${previousScpId}"] .scp-card-body`
    );
    if (targetCardBody) {
      targetCardBody.focus();
      targetCardBody.scrollIntoView({ block: "nearest" });
    }
  }
}

/* --------------------------------------------------------------------------
   6. user actions (clearance level change, bookmarks, re-containment toggle)
   pseudocode:
   - setClearanceLevel(level): if level equals current level, show error banner;
     otherwise save new level to localStorage, re-render cards, and if detail
     view is open either close it (when downgraded below minClearance) or refresh
   - toggleBookmark(scpId): add or remove id in appState.bookmarkedIds, persist
     to localStorage, show confirmation banner, and re-render pinned/grid lists
   - toggleRecontainment(): collapse or expand #recontain-panel and update chevron
   - clearAllBookmarks(): empty appState.bookmarkedIds in localStorage while
     preserving appState.clearanceLevel intact
   -------------------------------------------------------------------------- */
function setClearanceLevel(level) {
  if (level < 1 || level > 5) return false;

  // show an error banner if the user clicks the clearance level they already have
  if (level === appState.clearanceLevel) {
    showBanner("error", `Already at Clearance Level ${level}. Select a different level to change access.`);
    return false;
  }

  appState.clearanceLevel = level;
  try {
    localStorage.setItem(STORAGE_KEYS.clearance, String(level));
  } catch (err) {
    // ignore storage errors in private browsing mode
  }

  renderHeader();
  renderCardList();

  // if a card is open in detail view, update its access and redacted notes right away
  if (appState.activeScpId) {
    const activeScp = SCP_DATABASE.find((item) => item.id === appState.activeScpId);
    if (activeScp && !isScpUnlocked(activeScp)) {
      closeDetailView();
      showBanner("warning", `Clearance reduced to Level ${level}. ${activeScp.id} re-locked and redacted.`);
      return true;
    }
    openScpDetail(appState.activeScpId);
  }

  showBanner(
    "success",
    `Clearance Level ${level} active — Level 1–${level} anomalies unlocked and unredacted.`
  );
  return true;
}

function toggleBookmark(scpId) {
  const scp = SCP_DATABASE.find((item) => item.id === scpId);
  if (!scp) {
    showBanner("error", "Bookmark failed: SCP record not found.");
    return;
  }

  const index = appState.bookmarkedIds.indexOf(scpId);
  if (index > -1) {
    appState.bookmarkedIds.splice(index, 1);
    showBanner("success", `Bookmark removed: ${scpId} unpinned from site list.`);
  } else {
    appState.bookmarkedIds.push(scpId);
    showBanner("success", `Bookmark saved: ${scpId} (${scp.nickname}) pinned to top.`);
  }

  try {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(appState.bookmarkedIds));
  } catch (err) {
    // ignore storage errors in private browsing mode
  }

  renderCardList();
  updateDetailBookmarkButton();
}

function toggleRecontainment() {
  appState.recontainmentOpen = !appState.recontainmentOpen;
  dom.recontainPanel.hidden = !appState.recontainmentOpen;
  dom.recontainToggleBtn.setAttribute("aria-expanded", String(appState.recontainmentOpen));
  dom.recontainChevron.textContent = appState.recontainmentOpen ? "▲" : "▼";
}

function clearAllBookmarks() {
  appState.bookmarkedIds = [];
  appState.filterBookmarkedOnly = false;

  try {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify([]));
  } catch (err) {
    // ignore storage errors in private browsing mode
  }

  renderCardList();
  updateDetailBookmarkButton();
  showBanner(
    "success",
    `All site bookmarks cleared. Security Clearance Level ${appState.clearanceLevel} remains active.`
  );
}

/* --------------------------------------------------------------------------
   7. loading spinner and milestone 3 url state preview helper
   pseudocode:
   - setLoadingState(isLoading): toggle #loading-indicator visibility
   - applyPreviewStateFromUrl(): read ?state= parameter so any prepared UI state
     (level4, bookmarked, empty-filter, error-clearance, detail-035, detail-096,
     dark-theme, fallback, loading) can be inspected directly by URL
   -------------------------------------------------------------------------- */
function setLoadingState(isLoading) {
  dom.loadingIndicator.hidden = !isLoading;
}

function applyPreviewStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const state = params.get("state");
  if (!state) return;

  switch (state) {
    case "level4":
      setClearanceLevel(4);
      break;
    case "bookmarked":
      appState.clearanceLevel = 4;
      appState.bookmarkedIds = ["SCP-049"];
      renderHeader();
      renderCardList();
      showBanner("success", "Bookmark saved: SCP-049 (The Plague Doctor) pinned to top.");
      break;
    case "empty-filter":
      appState.bookmarkedIds = [];
      appState.filterBookmarkedOnly = true;
      renderCardList();
      showBanner("warning", "No bookmarked SCPs found in your site list.");
      break;
    case "error-clearance":
      showBanner("error", "Already at Clearance Level 1. Select a different level to change access.");
      break;
    case "detail-035":
      appState.clearanceLevel = 4;
      renderHeader();
      openScpDetail("SCP-035");
      break;
    case "detail-096":
      appState.clearanceLevel = 4;
      renderHeader();
      openScpDetail("SCP-096");
      break;
    case "dark-theme":
      applyTheme("dark");
      showBanner("success", "Dark theme enabled.");
      break;
    case "fallback":
      openScpDetail("SCP-9999-MISSING");
      break;
    case "loading":
      setLoadingState(true);
      break;
    default:
      break;
  }
}

/* --------------------------------------------------------------------------
   8. wire up click and keyboard events on page load
   pseudocode:
   - attach click listeners to all 5 clearance buttons, theme toggle, banner
     dismiss button, bookmark filter button, clear bookmarks button, and reset button
   - attach delegated click and Enter/Space keyboard listeners on both
     #scp-list-container and #pinned-cards-grid so cards and bookmark buttons work
     without re-binding on every render
   - attach click listeners to detail/fallback back buttons, re-containment
     toggle, and detail bookmark button
   -------------------------------------------------------------------------- */
function bindEvents() {
  dom.clearanceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLevel = Number(btn.dataset.level);
      setClearanceLevel(targetLevel);
    });
  });

  dom.themeToggleBtn.addEventListener("click", toggleTheme);
  dom.bannerDismissBtn.addEventListener("click", hideBanner);

  dom.filterBookmarkedBtn.addEventListener("click", () => {
    appState.filterBookmarkedOnly = !appState.filterBookmarkedOnly;
    renderCardList();
    if (appState.filterBookmarkedOnly && appState.bookmarkedIds.length === 0) {
      showBanner("warning", "No bookmarked SCPs found. Pin an unlocked SCP card first.");
    } else {
      hideBanner();
    }
  });

  dom.clearBookmarksBtn.addEventListener("click", clearAllBookmarks);

  dom.showAllScpsBtn.addEventListener("click", () => {
    appState.filterBookmarkedOnly = false;
    hideBanner();
    renderCardList();
  });

  function handleCardContainerClick(event) {
    const bookmarkBtn = event.target.closest(".card-bookmark-btn");
    if (bookmarkBtn) {
      event.stopPropagation();
      if (!bookmarkBtn.disabled) {
        toggleBookmark(bookmarkBtn.dataset.bookmarkId);
      }
      return;
    }

    const card = event.target.closest(".scp-card");
    if (card && card.dataset.scpId) {
      openScpDetail(card.dataset.scpId);
    }
  }

  function handleCardContainerKeydown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.closest(".card-bookmark-btn")) return;

    const card = event.target.closest(".scp-card");
    if (card && card.dataset.scpId) {
      event.preventDefault();
      openScpDetail(card.dataset.scpId);
    }
  }

  dom.scpListContainer.addEventListener("click", handleCardContainerClick);
  dom.scpListContainer.addEventListener("keydown", handleCardContainerKeydown);
  dom.pinnedCardsGrid.addEventListener("click", handleCardContainerClick);
  dom.pinnedCardsGrid.addEventListener("keydown", handleCardContainerKeydown);

  dom.backToListBtn.addEventListener("click", closeDetailView);
  dom.fallbackBackBtn.addEventListener("click", closeDetailView);
  dom.recontainToggleBtn.addEventListener("click", toggleRecontainment);

  dom.detailBookmarkBtn.addEventListener("click", () => {
    if (appState.activeScpId) {
      toggleBookmark(appState.activeScpId);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (!dom.detailView.hidden || !dom.fallbackView.hidden)) {
      closeDetailView();
      return;
    }

    if (
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      ["1", "2", "3", "4", "5"].includes(event.key)
    ) {
      setClearanceLevel(Number(event.key));
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  initApp();
});
