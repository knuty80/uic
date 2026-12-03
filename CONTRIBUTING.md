# Contributing to The Backstop

Thank you for helping improve **The Backstop: Community Baseball & Officiating Command Center**! This repository serves as a white-label, open-source standard for chartered Little League communities.

## Architecture Overview
- [`index.html`](index.html): Zero-backend browser application (Mobile Drawer, Instant Search, `#Hash` routing, `<dialog>` League Customizer, YAML Import/Export, and Google Docs Rich HTML Clipboard).
- [`coaching_data.js`](coaching_data.js): Master data store containing all modules across the **Four Pillars** (*UIC Command & Ops*, *Umpire Clinic & Mechanics*, *Coach's Playbook & Drill Lab*, and *Parent & Safety Hub*).
- [`guides/html/`](guides/html/): Self-contained, 100% offline landscape quad-fold printable guides (`umpire-cheat-sheet.html`, `scorekeeper-cheat-sheet.html`, `coach-gameday-sheet.html`).
- [`league_info.example.yaml`](league_info.example.yaml): Sanitized starter profile for tech-savvy UIC handovers.
- [`tests/canary_verify.mjs`](tests/canary_verify.mjs): Zero-dependency Node.js Canary test suite (`C-01`–`C-12`).

## Pull Requests & Feature-Branch Mandate
**This repository enforces a strict Feature Branch (`fb/*` or `fix/*`) workflow:**
1. **No Direct Commits to `main`**: Never commit or push directly to `main`.
2. **Branch Naming**: Create a descriptive branch (e.g., `fb/add-bunt-progression` or `fix/reg-vi-table`).
3. **100% PII & Brand Sanitization**: Never commit real volunteer names, personal emails, local league names/IDs, commercial facility brands, or `.db` / `league_info.yaml` files. Use dynamic `{{ variable }}` tokens instead.
4. **Run Canary Verification Before Opening a PR**:
   ```bash
   node --test tests/canary_verify.mjs
   ```

## Style & Rulebook Standards
- **Zero-Assumption**: Cite exact **Official Little League Regulations and Playing Rules** (distinguishing 12U 60ft rules from 50/70 & 90ft Junior/Senior rules, and Regular Season vs. International Tournament rules).
- **Offline & Print Fidelity**: Never introduce unpinned external CDN scripts (`cdn.tailwindcss.com`, etc.). Verify all quad-fold sheets print cleanly on 1 landscape page (`10.5in × 7.98in` within `0.25in` `@page` safe margins).

## License
By contributing, you agree that your contributions are licensed under the repository's [LICENSE](LICENSE).
