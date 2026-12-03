# The Backstop: Community Baseball & Officiating Command Center
*Four Pillars. 100% Offline-Ready. 2025–2026 Little League Aligned.*

**The Backstop** is a zero-server, privacy-first operational playbook and field toolkit built for volunteer Little League communities (**12U 60ft Primary + 50/70 Intermediate & 90ft Juniors/Seniors**).

---

## 🛡️ The Four Core Pillars (81 Modules)

1. **UIC Command & Operations (`UIC-01`–`UIC-14`)**: Multi-platform scheduling (`RefTown`, `ArbiterSports`, `Assignr`, `Horizon Web Ref`, `Google Sheets`), `LLI Reg I(c)(8)-(9)` SafeSport/JDP & W-9 onboarding, `Rule 9.03(d)` Youth Umpire protection, weekly GameChanger pitch-count audits, and `Rule 4.19` protest playbooks.
2. **Umpire Clinic & Field Mechanics (`UMP-01`–`UMP-08`)**: 60ft *Outside Theory* vs. 90ft *Inside Mechanics*, *Working Area* vs. *The Library*, Plate Slot & hand safety, official verbal/physical signals, the 5-minute Plate Meeting script, Solo survival, and the Big 6 Little League rules.
3. **Coach's Playbook & Drill Lab (`B1-*`, `B2-*`, `DRILL-L1`–`L4`)**: Volunteer staffing, the 24-Hour Rule & Parent Shield, 25-minute grass-only pre-game countdowns, 15-pitch bullpen budgets, 6-inning fair-rotation matrices, 90/120-minute practice plans, Tee-Ball-to-Seniors skill progressions, and 23 biomechanical drills.
4. **Parent Empowerment & LLI Safety Hub (`PAR-01`–`PAR-08`, `SAFE-01`–`SAFE-04`)**: The Three-Tier Youth Baseball Ecosystem, `LLI Reg I(b)` Charter Independence, the 4-Officer **Accountability Circle**, `Regulation VI` arm-safety rules, and ASAP Lightning (30-min reset), Heat/AQI, Concussion, and Equipment compliance.

---

## 🚀 Zero-Setup Quick Start (Works Offline in Any Dugout)

No build step, Python server, or internet connection required:

1. **Launch**: Open [`index.html`](index.html) directly in Chrome, Edge, Safari, or Firefox (or host via GitHub Pages).
2. **Search & Deep-Link**: Press **`/`** to filter all 81 modules instantly, and share direct `#KEY` URLs (e.g., `index.html#UMP-03` or `index.html#B1-S11`) in GameChanger chat.
3. **Customize Locally (`⚙️ League`)**: Personalize your League Name, Scheduling Platform, **Paid vs. 100% Volunteer Mode**, Stipends, and Field Hotlines via browser `localStorage`—or import/export [`league_info.example.yaml`](league_info.example.yaml).
4. **Export & Print**:
   - **Google Docs**: Click **📋 Copy for Google Docs** on any module for rich-HTML paste fidelity (headings, tables, and callouts intact).
   - **Laminated Quad-Fold Pocket Guides**:
     - [`guides/html/umpire-cheat-sheet.html`](guides/html/umpire-cheat-sheet.html) — *Umpire Field Guide (v3.0)*
     - [`guides/html/scorekeeper-cheat-sheet.html`](guides/html/scorekeeper-cheat-sheet.html) — *Official Scorekeeper & GameChanger Guide (v3.2)*
     - [`guides/html/coach-gameday-sheet.html`](guides/html/coach-gameday-sheet.html) — *Coach's Game-Day, Bullpen & 6-Inning Fair-Rotation Card (v1.0)*

---

## 🧪 Automated Canary Verification

Run the zero-dependency Node.js verification suite to validate referential integrity, natural sorting, XSS escaping, PII sanitization, offline readiness, and LLI rulebook guards:

```bash
node --test tests/canary_verify.mjs
```

---
*Dedicated to Volunteer Excellence—because the kids deserve the best of us.*
