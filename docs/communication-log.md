# Client Communication & Decisions Log

**Project:** SCP Safety Guide (`mtm6302-final-fras0398`)  
**Client:** Lucas  
**Developer:** Caleb Fraser  
**Course:** MTM6302  

## Outreach & Clarification Record

| Date & Time | Channel | Summary of Outreach / Question | Client Response | Decision & Rationale |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-26 (Outreach Sent) | Email (with option to switch to another channel) | Introduced myself as developer for **SCP Safety Guide**, offered to switch communication channels if preferred, and asked three clarification questions: (1) whether any features beyond browsing, searching, and filtering SCP safety entries are essential, (2) which fields each SCP entry should display, and (3) whether the client prefers a specific visual style (colours or dark/light theme). | **Reply received 2026-11-26 at 3:52 PM (Email):** (1) Email is fine for communication; (2) Re-containment procedure (when possible) is essential and should display when a card is clicked on; (3) Cards should show SCP number, nickname, class, and an image, and clicking a card should show SCP number, nickname, class, image, what to do when a breach happens, re-containment procedures when possible, and all other details from the second document; (4) Keep the light theme with red detail colour from the first document, with an optional dark theme toggle allowed; (5) Keep the exact security clearance levels provided in the second document without changing them; (6) Share the finished website link when complete. | **Implemented Client Feedback:** (1) Kept email as primary channel; (2) Made the re-containment panel open automatically whenever an SCP card is clicked (while preserving the collapse/expand button); (3) Included SCP number, nickname, object class, and image on cards, and populated the full-screen detail view with every detail from `mtm6302-Milestone-1-bell0729-details.pdf` (including breach steps, re-containment steps, chamber specs, 049-2 instances, 096 scrambler goggles, 106 pocket dimension notes, 330 candy rules, and 035 visual record morphing); (4) Kept the light theme with red detail accents as default and added a persistent Light/Dark theme toggle in the header; (5) Preserved all 11 security clearance levels exactly as specified in the client brief. |

## Scope Decisions Summary
- **Confirmed Features:** F1 (SCP Cards & Full-Screen Detail View with Complete Brief Details), F2 (Site Bookmarks, Filter, Pinning & Selective Clear), F3 (Re-Containment Protocol Displayed on Card Open + Toggleable), F4 (5-Level Security Clearance Redaction & Duplicate-Click Alert), and Optional Light/Dark Theme Switcher.
- **Exclusions Confirmed from Brief:** No user login/authentication backend, no scientific note-taking editor, and no incident reporting forms.
