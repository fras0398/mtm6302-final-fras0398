# Client Communication & Decisions Log

**Project:** SCP Safety Guide  
**Client:** Lucas
**Developer:** Caleb

## Outreach & Clarification Record

| Date & Time | Channel | Summary of Outreach / Question | Client Response | Decision & Rationale (24h Policy) |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-26 (Outreach Sent) | Email (with option to switch to preferred channel) | Introduced myself as developer for **SCP Safety Guide**, offered to switch to another communication channel if preferred, and asked three clarification questions with a **24-hour response window**: (1) whether any features beyond browsing, searching, and filtering SCP safety entries are essential, (2) which fields each SCP entry should display (e.g., item number, object class, containment/safety procedures, and hazard level), and (3) whether the client prefers a specific visual style (colours or dark/light theme). | *Awaiting response (sent Nov 26, 2026; 24-hour clarification window active)* | **Documented Baseline Assumptions (applied if no reply within 24h):** (1) Retain core MVP features (F1–F4: browsing/filtering 11 SCP cards, prioritized breach safety plans, 5-level clearance redaction, site bookmarks starting empty `[]`, and toggleable re-containment procedures) and defer the optional evacuation map post-MVP; (2) Display item number, nickname, object class, required clearance/hazard indicators, summary/description, highlighted safety plan, and toggleable re-containment panel (with SCP-096 visual hazard suppressed, SCP-087 marked non-breaching, and SCP-330 flagged for specialist/security handling); (3) Use the industrial SCP Foundation palette (`#d7d7d7` / `#f4f4f4` light surfaces, `#424248` / `#303034` dark headers/containers, and `#64030f` / `#850005` crimson alerts). |

## Scope Decisions Summary
- **Retained Core Features:** F1 (Safety Information & Full-Screen View), F2 (Site Bookmarks, Filter, Pinning & Selective Clear), F3 (Toggleable Scientist Re-Containment Protocol), and F4 (5-Level Security Clearance Redaction & Duplicate-Click Alert).
- **Exclusions Confirmed from Brief:** No user login/authentication backend, no scientific note-taking editor, and no incident reporting forms.
