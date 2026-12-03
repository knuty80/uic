/**
 * THE BACKSTOP — MASTER 4-PILLAR COMMUNITY BASEBALL & OFFICIATING DATA
 * VERSION: v15.1 (Career Baseball Advisory Board Edition — Cache-Busting Sync)
 * BASELINE: 2025–2026 Official Little League Baseball Regulations & Playing Rules
 * SCOPE: 12U Primary (60ft, CBO Default) + 50/70 Intermediate & Juniors/Seniors (Ages 13–16)
 * PRIVACY: 100% White-Label & PII-Free — Customize locally via uic_config_v2 / league_info.yaml
 */
var coachingData = {
  "UIC-01": {
    "book": "1. UIC Command & Ops",
    "section": "01. Charter & Leadership",
    "title": "1.1 UIC Authority, Philosophy & Charter Shield",
    "tags": [
      "uic",
      "authority",
      "shield",
      "constitution",
      "charter",
      "accountability circle"
    ],
    "content": "### Mission Statement: Guardian of the Gate\nAs Umpire-in-Chief (UIC) of **{{ league_name }}**, your role is far bigger than filling schedule slots. You are the league's primary interpreter of the **Official Little League Rulebook**, the architect of volunteer officiating culture, and the protective shield standing between youth officials and adult emotional pressure.\n\n### The \"Shield\" Mentality & Training Philosophy\n- **Protect Youth Officials First**: Emotional reactions from dugouts, bleachers, or board politics must never reach a youth umpire on the turf. Your public standard is non-negotiable: *\"Judgment calls are final, and any unsportsmanlike conduct directed at a youth official ends immediately.\"*\n- **Training IS Recruitment**: You do not \"hire\" youth umpires—you build them. A 13-year-old who feels backed up after a tough call returns next Saturday and brings two friends; a teenager left alone against a shouting adult quits forever.\n\n### Constitutional Authority & Governance Boundaries\n> [!IMPORTANT]\n> **Know Your Exact Charter Lane (Standard Little League Constitution):** On the field, working umpires have absolute authority to issue warnings and eject offenders for the remainder of that game (**LLI Rule 9.01 / Rule 4.07**, which triggers an automatic sit-out of the team's next physically played game). Beyond that automatic 1-game sit-out, **only the League Board of Directors** holds constitutional authority to suspend, discipline, or remove a Board-appointed Manager or Coach.\n\n### The 4-Point UIC Code\n1. **Be the Calm Anchor**: When managers or parents run hot, respond exclusively with cited Little League Regulations and Playing Rules—never \"unwritten rules\" or personal opinion.\n2. **Enforce the Accountability Circle**: Document every ejection, youth-umpire intimidation report, or pitch-count infraction within 24 hours and send it simultaneously to the **Accountability Circle** (**{{ accountability_emails }}** — League President, Player Agent, Safety Officer, and UIC) so no incident is buried in private back-channels.\n3. **Defend Charter Independence (LLI Reg I(b))**: Report any dual-board overlap or unapproved co-mingling of chartered fields, gear, or registration lists with outside club/select programs that could jeopardize the league's Little League World Series tournament eligibility.\n4. **Build Your Replacement**: Maintain clean scheduling templates and exportable configuration files (`league_info.yaml`) so the next volunteer UIC inherits a turnkey operation."
  },
  "UIC-02": {
    "book": "1. UIC Command & Ops",
    "section": "01. Charter & Leadership",
    "title": "1.2 The 12-Month UIC Operational Calendar",
    "tags": [
      "calendar",
      "timeline",
      "pre-season",
      "in-season",
      "post-season",
      "handover"
    ],
    "content": "### Running Ahead of the Season\n90% of mid-season officiating crises are actually February preparation gaps. Follow this 4-phase cadence to keep **{{ league_name }}** ahead of schedule.\n\n### Phase 1: Pre-Season Launch (T-60 to T-30 Days)\n- **Budget & Mode Alignment**: Confirm with the Board Treasurer whether this season operates in **Paid Youth/Adult Official Mode** or **Volunteer Mode**, and lock approved rates/perks.\n- **Compliance & Tax Gate Setup**: Coordinate with the League Safety Officer on adult **JDP + SafeSport** screening and annual **Abuse Awareness Training**. Prepare youth Parent Consent forms (and IRS **W-9** collection if paid).\n- **Gear Shed Audit**: Inspect every field lockbox at **{{ local_park_example }}** for **LLI Rule 1.17 dangling throat guards**, two-tier youth/adult sizing, 4-dial indicators, and disinfectant supplies.\n- **Clinic Dates**: Book field and indoor rain-backup space for the mandatory **Mechanics & Rules Clinic**.\n\n### Phase 2: Pre-First-Pitch Lock (T-14 to T-1 Days)\n- **Clean Schedule Import**: Purge prior-season slots in **{{ assignment_tool }}**, align exact team/field names, import upper-division games, and verify Organization-level GameChanger parity.\n- **Coach–UIC Alignment Summit**: Host a mandatory 30-minute session with all Managers covering local division time limits (**{{ time_limit }}**), Continuous Batting Order, the youth strike zone, and Top Rule Myths.\n\n### Phase 3: In-Season Weekly Rhythm (30 Minutes / Week)\n- **Monday**: Run the **GameChanger Org Pitch Count Audit**; verify rest days and pitcher/catcher crossovers from weekend games.\n- **Tuesday**: Review responses from the **Public Coach Feedback Form**; forward praise to youth umpires (and parents!) and schedule veteran shadow mentors for developing officials.\n- **Wednesday**: Send one concise, targeted **Open-Slot Coverage Digest** (BCC'ing affected managers so they see active coverage efforts).\n- **Month-End**: Audit solo-game adjustments and submit payroll or certify student community-service hours.\n\n### Phase 4: June All-Stars & Annual Handover\n- **District Tournament Nominations**: Submit neutral veteran officials to **District {{ district_number }}** (**{{ district_uic_name }}**) and run a 4-Umpire Rotational Mechanics refresher.\n- **Zero-Loss Handover**: Update local ground-rule notes and export your sanitized `league_info.yaml` profile for next year's board."
  },
  "UIC-03": {
    "book": "1. UIC Command & Ops",
    "section": "01. Charter & Leadership",
    "title": "1.3 Pre-Season Coach–UIC Summit & Division Matrix",
    "tags": [
      "summit",
      "division matrix",
      "strike zone",
      "50/70",
      "juniors",
      "seniors",
      "local rules"
    ],
    "content": "### Preempting 95% of Saturday Arguments\nHold a mandatory 30-minute **Coach–UIC Alignment Summit** before Opening Day. When managers hear the exact standard directly from the UIC before emotions are involved, dugout friction drops dramatically.\n\n### Standard Little League Division Rules Matrix (12U Primary + 13–16 Callouts)\n| Division | Diamond | Pitching Mode | Stealing & Leads | Uncaught 3rd / Infield Fly | Standard Time Limit |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **Tee-Ball (4–6)** | 50–60ft | Batting Tee | None (Station-to-station / batted reads) | No / No | 60–75 min (Instructional) |\n| **A / AA (6–8)** | 60ft | Coach Pitch / Kid-Pitch + Coach Rescue | **Rule 7.13** (No leads; no stealing in AA) | No / No | {{ time_limit }} |\n| **AAA (8–10)** | 60ft | Full Kid Pitch (Max 50–75p by age) | **Rule 7.13** (After ball reaches batter; 2-phase home steal option) | No / Optional per local bylaws | {{ time_limit }} |\n| **Minors (9–11)** | 60ft | Full Kid Pitch (75–85p by age) | **Rule 7.13** (Stealing allowed after ball reaches batter) | **No** / **Yes** | {{ time_limit }} |\n| **Majors (10–12)** | 60ft | Full LLI Rules (Max 85p/day) | **Rule 7.13** (No primary leads) | **Yes** / **Yes** | {{ time_limit }} (6 inn.) |\n| **50/70 Interm. (11–13)** | **50ft / 70ft** | Full LLI Rules (Max **95p** for 13yo; 85p for 11–12yo) | **Primary Leads, Stealing & Balks Legal!** | **Yes** / **Yes** | 2 hr / 7 inn. |\n| **Juniors / Seniors (13–16)** | **60'6\" / 90ft** | Full 90ft Rules (Max **95p**/day) | **Primary Leads, Stealing & Balks Legal!** | **Yes** / **Yes** | 2 hr+ / 7 inn. |\n\n### The Three Pre-Season Pacts with Managers\n1. **The Youth Strike Zone Pact (\"River-to-River, Letters-to-Hollows\")**: In youth divisions (especially AA/AAA/Minors), umpires call a consistent, hittable zone from the armpits to the top of the knees and 1 ball-width off each black edge to reward aggressive swinging over walk marathons.\n2. **Continuous Batting Order (CBO — Rule 4.04)**: Every uniformed player present bats continuously + plays at least **6 defensive outs (Reg IV(i))**. Managers only report **Pitcher changes** (and scorekeepers log **Catcher innings**) rather than halting play for routine defensive swaps.\n3. **How to Ask a Question (Rule 9.02)**: Request *\"Time\"*, wait for the grant, **Head Coach only** walks out calmly and asks *\"Help me understand what rule applied on...\"* Judgment calls (safe/out, ball/strike, fair/foul) are never arguable."
  },
  "UIC-04": {
    "book": "1. UIC Command & Ops",
    "section": "02. Recruitment & Youth Protection",
    "title": "2.1 Recruiting Pipeline, Alumni Outreach & Volunteer Quotas",
    "tags": [
      "recruiting",
      "alumni",
      "youth umpires",
      "volunteer mode",
      "service hours",
      "quota"
    ],
    "content": "### Building a Self-Sustaining Official Pool\nYour highest-retention recruits are **recent {{ league_abbreviation }} alumni (ages 13–18)** at local middle and high schools, paired with calm parents of current players who want the best seat in the house.\n\n### High-Value Alumni Inquiry Response Script\n*(Copy, personalize, and reply within 24 hours—always CC'ing a parent/guardian for minors per the Rule of Two!)*\n> \"Hello [Name] (and family), thank you for reaching out! It's awesome to have former {{ league_abbreviation }} players step back onto the diamond in blue. To get started, please register at **{{ registration_link }}**. Once submitted, I'll send over dates for our hands-on Field Mechanics Clinic and show you how to request games that fit your school/sport schedule. Welcome to the crew!\"\n\n[[ IF volunteer_mode == 'OFF' ]]\n### Paid-Program Recruiting Hooks\n- **Best Flexible Youth Job in Town**: Highlight **{{ rate_plate }}** (Plate) and **{{ rate_base }}** (Base)—tax-smart, outdoors, 2-hour shifts with zero late-night restaurant grease.\n- **Buddy Pairing**: Allow friends to request the same AAA/Minors game (one Plate, one Base with an adult MOD/Shadow Mentor on site) to cut first-game nerves in half.\n[[ ENDIF ]]\n\n[[ IF volunteer_mode == 'ON' ]]\n### Volunteer-Program Recruiting Hooks & Team Quota System\n- **Certified Student Service Hours**: Partner with local High School **National Honor Society (NHS)**, Key Club, and IB/civics advisors. Issue signed service-hour certificates + **{{ volunteer_perk }}** after every game!\n- **The \"Team Umpire Quota\" Model**: Require each AA/AAA/Minors/Majors team to nominate **2 cleared Parent/Adult Volunteer Umpires** at team formation who cover *neutral* games (never their own child's division/team unless emergency fallback). Teams fulfilling 6+ neutral slots earn priority practice-field slots!\n[[ ENDIF ]]"
  },
  "UIC-05": {
    "book": "1. UIC Command & Ops",
    "section": "02. Recruitment & Youth Protection",
    "title": "2.2 Onboarding Compliance: SafeSport, W-9s & Curfews",
    "tags": [
      "onboarding",
      "jdp",
      "safesport",
      "abuse awareness",
      "w-9",
      "1099",
      "curfew",
      "concussion"
    ],
    "content": "### Zero-Shortcut Onboarding Gate\nNever assign an official to a live game until their age-specific compliance checklist is 100% cleared. Skipping a step exposes **{{ league_name }}** to immediate **LLI Charter suspension** or January IRS penalties.\n\n### Track A: Adult Officials (18+ Years Old) — LLI Reg I(c)(8) & (9)\n1. **Pending Queue Hold**: Keep new adult registrations in *Pending* status inside **{{ assignment_tool }}**.\n2. **Safety Officer Screening**: Route the adult's legal name and email to the League Safety Officer for the mandatory **annual JDP National Criminal Background Check + U.S. Center for SafeSport Centralized Disciplinary Database check** (state-only checks do NOT satisfy LLI rules).\n3. **Mandatory Annual Abuse Awareness Training**: Confirm completion of Little League's annual **Abuse Awareness for Adults** course + state **Concussion Training** certificate.\n4. **Directory Activation**: Only after written Safety Officer sign-off, approve the profile and tag qualified positions (e.g., `P` for Plate-certified, `B` for Base).\n\n### Track B: Youth Officials (Under 18 Years Old)\n1. **Parent/Guardian Consent & Emergency Contact**: Collect signed parent permission, emergency phone number, and medical/allergy alert info *before* the clinic. *(Note: Minors do NOT undergo JDP adult background checks).*\n2. **Concussion & Safety Acknowledgment**: Verify youth + parent review of state youth concussion rules.\n3. **School-Night Minor Labor & Curfew Guardrail**: Respect state youth-employment and league curfew standards (**{{ youth_curfew_time }}**). Assign 12–14-year-olds to weekend or early 5:00 PM slots; reserve late 7:30 PM lights games for older HS/adult crews.\n\n[[ IF volunteer_mode == 'OFF' ]]\n### Pre-Game #1 Financial Gate (W-9 & 1099-NEC)\n> [!WARNING]\n> **Collect IRS Form W-9 Before Assignment #1!** An active teenager working 10–12 games easily crosses the **$600 annual IRS Form 1099-NEC reporting threshold**. Require a completed W-9 (and verify check-payee / direct-deposit instructions with parents for unbanked 13-year-olds) *before* unlocking game requests so the League Treasurer is never chasing SSNs in January.\n[[ ENDIF ]]\n\n[[ IF volunteer_mode == 'ON' ]]\n### Pre-Game #1 Service-Hour Setup\n- Provide every student official with a printable/digital **Community Service Verification Log** signed by the UIC or Board MOD at game completion, alongside their **{{ volunteer_perk }}**.\n[[ ENDIF ]]"
  },
  "UIC-06": {
    "book": "1. UIC Command & Ops",
    "section": "02. Recruitment & Youth Protection",
    "title": "2.3 Youth Protection: Rule 9.03(d), Guardian MOD & Rule of Two",
    "tags": [
      "9.03d",
      "game coordinator",
      "guardian rule",
      "mod",
      "rule of two",
      "shadow mentor",
      "bullying"
    ],
    "content": "### Mandatory Legal & Rulebook Protections for Youth Umpires\nYouth umpires are **children learning leadership**, never punching bags for competitive adults. Three overlapping shields protect every minor official in **{{ league_name }}**:\n\n### 1. Official LLI Rule 9.03(d): Mandatory Adult Game Coordinator\n> [!CAUTION]\n> **Hard Rulebook Stop:** Under **Little League Rule 9.03(d)**, whenever a game is officiated **solely by youth umpires (under age 18)** with no adult umpire on the field crew, the league **MUST appoint an adult (18+) Game Coordinator**:\n> - **Eligibility**: Cannot be a manager or coach of either participating team in that game (typically the **Board Member of the Day [MOD]** or a cleared neutral volunteer).\n> - **No Coordinator = No Game**: If no adult Game Coordinator is present, **the game CANNOT begin or continue**.\n> - **Duties (`9.03(d)(2)–(4)`)**: Must attend the **pre-game plate meeting**, remain at the game site throughout, oversee conduct, and exercise full rulebook authority to **eject offenders or suspend play** if youth umpires are disrespected or weather/darkness turns unsafe.\n\n### 2. MAAPP \"Rule of Two\" & Night Parking-Lot Escort\n- **Zero 1-on-1 Digital Messages**: Adult UICs, assignors, and mentors **must NEVER send private 1-on-1 SMS texts, DMs, or emails to a minor umpire**. Always include a parent/guardian (or second cleared Board officer) on every scheduling thread.\n- **No Unescorted Night Walks**: After twilight or evening games, the Adult Game Coordinator / MOD remains until every youth umpire is picked up or escorted safely to their family's vehicle.\n\n### 3. Neutralizing \"Tactical Bullying\" & Deploying Shadow Mentors\n- **Spot the Warning Signs**: Coaches yelling strike-zone \"tips\" from an upside-down bucket (*\"The Teaching Trap\"*), stepping out of the dugout palms-up on close pitches, or veteran umpires quietly avoiding a specific manager's games.\n- **Fence-Side UIC Script**: *\"Coach, our youth umpire is the official on this field. Coaching judgment calls from the dugout violates Rule 9.01(d). Direct rules questions calmly at a dead ball only.\"*\n- **The \"Shadow Mentor\" Tactic**: For high-stakes rivalries or a rookie's first plate assignment, station a veteran official outside the backstop in street clothes/league polo—not calling plays, simply standing visible beside the fence and giving 30-second encouragement between innings."
  },
  "UIC-07": {
    "book": "1. UIC Command & Ops",
    "section": "02. Recruitment & Youth Protection",
    "title": "2.4 4-Tier Qualification Ladder & '2-Praise / 1-Polish' Grading",
    "tags": [
      "tiers",
      "mentorship",
      "evaluation",
      "feedback form",
      "tailgate",
      "debrief"
    ],
    "content": "### Structuring Growth from First Whistle to All-Stars\nResolve the classic *\"Plate First vs. Base First\"* debate by matching division speed to a transparent **4-Tier Progression Ladder**:\n\n| Tier | Qualification Level | Recommended Assignments | Mentorship Pairing |\n| :--- | :--- | :--- | :--- |\n| **Tier 1: Rookie** | First-year Youth (12–13) or New Parent | **AA / Early AAA Plate & Base** | **Plate early in low-stakes AA** (seeing 100 pitches builds focus fast!) w/ Veteran Base or Shadow Mentor; **Base first (Pos A/B/C)** in faster AAA/Minors alongside a Veteran Plate Crew Chief. |\n| **Tier 2: Junior** | 1+ Season, Clinic Certified (`P` tag) | **AAA & Minors Plate / Majors Base** | Paired with Tier 3/4 official; practices 1st-to-3rd rotations & Rule 7.13 reads. |\n| **Tier 3: Senior** | Experienced HS (15+) & Veteran Adults | **Majors Plate, 50/70, Solo Backup** | Certified to mentor Tier 1/2 partners and work emergency solo assignments. |\n| **Tier 4: Crew Chief** | Multi-year Rules & 90ft Clinicians | **Majors Rivalry, Juniors/Seniors (90ft), All-Stars** | Leads 3/4-umpire postseason crews and conducts field evaluations. |\n\n### The On-Field Mentorship Ritual\n1. **5-Minute Pre-Game Tailgate**: Meet at the trunk/shed 25 minutes prior. Confirm 1st-to-3rd signal, timing-play wrist tap, infield-fly reminder, and tell your youth partner: *\"I've got your back all day—be loud on the close ones.\"*\n2. **Never Correct Publicly**: **NEVER** overrule or critique a youth partner's mechanics in front of players or coaches between innings. Only huddle if asked under **Rule 9.02(c)**.\n3. **3-Minute \"2-Praise / 1-Polish\" Post-Game Debrief**: Give **two specific wins** (*\"Great loud hammer on called strike 3; awesome pause-read-react in Pos B\"*) and **only ONE actionable adjustment** for next game.\n\n### Public Coach Feedback Loop (Zero Login Friction)\n- Embed your public Google Form (**{{ feedback_form_url }}**) in weekly coach communications (Game Date, Field, Crew Names, 0–3 Sportsmanship/Mechanics rating, Rule Clarifications Needed).\n- **Weekly Morale Boost**: Forward every glowing review directly to the youth official **and their parents**. Remind managers that the form is strictly for developmental praise and rule trends—never to re-litigate judgment calls."
  },
  "UIC-08": {
    "book": "1. UIC Command & Ops",
    "section": "03. Scheduling & Platform Ops",
    "title": "3.1 Platform Setup (RefTown, Arbiter, Assignr, Horizon, Sheets)",
    "tags": [
      "reftown",
      "arbitersports",
      "assignr",
      "horizon",
      "google sheets",
      "scheduling",
      "platform"
    ],
    "content": "### Platform-Specific Configuration Guide\n*(Switch your active scheduling platform anytime via **⚙️ League Profile** in the top bar to view tailored setup steps for **{{ league_name }}**.)*\n\n[[ IF assignment_tool == 'RefTown' ]]\n### RefTown Mastery ({{ league_name }} — ID: {{ league_id }})\n- **Direct Official Registration URL**: `{{ registration_link }}` *(Standard pattern: `https://reftown.com/registration.asp?RID=1&RegType=Official&Assoc={{ league_id }}`)*.\n- **Resilient Fallback Path**: If a bookmark changes, direct recruits to `reftown.com` -> **Register** -> **Official** -> Search **{{ league_name }} ({{ league_id }})**.\n- **Custom Compliance Fields**: Go to **Admin -> Other -> Interactive Forms** to track *Safety Officer BG Clearance Date*, *Abuse Awareness Year*, *Concussion Cert*, and *W-9 On File* inside **Directory -> Additional Info**.\n- **Disable Self-Drop**: In **Admin -> System Configuration**, lock self-unassign inside 72 hours (or globally) so drops must route through the UIC.\n[[ ENDIF ]]\n\n[[ IF assignment_tool == 'ArbiterSports' ]]\n### ArbiterSports Configuration ({{ league_name }} — Group: {{ league_id }})\n- **Rank & Block Matrix**: Assign numeric skill ranks (Tier 1 = `40`, Tier 4 = `10`) and configure **Team/Family Conflict Blocks** so parent umpires are never auto-assigned to their own child's roster.\n- **ArbiterPay Tax Automation**: If using ArbiterPay, require officials to complete digital W-9 profile verification prior to releasing regular-season game visibility.\n[[ ENDIF ]]\n\n[[ IF assignment_tool == 'Assignr' ]]\n### Assignr Mobile-First Workflow ({{ league_name }})\n- **Availability-Driven Assigning**: Require youth and adult officials to update weekly availability blocks every Sunday evening in the Assignr iOS/Android app.\n- **Automated SMS Rainout Alerts & W-9 Gate**: Enable W-9 threshold holds under **Financials -> Direct Deposit** and use **Messages -> Broadcast** (with parent CC enabled for minor accounts) for instant weather cancellations.\n[[ ENDIF ]]\n\n[[ IF assignment_tool == 'Horizon Web Ref' ]]\n### Horizon Web Ref Configuration ({{ league_name }})\n- **Availability Calendar & Experience Codes**: Configure Division Qualification Codes (`AA`, `AAA`, `MIN`, `MAJ`, `90FT`) so youth umpires only see self-requestable slots matching their certified tier.\n- **Game Report Trigger**: Require Plate Umpires to submit a 60-second post-game report logging any ejections, protests, or partner no-shows before releasing game credit.\n[[ ENDIF ]]\n\n[[ IF assignment_tool == 'Google Sheets' ]]\n### Zero-Budget 3-Tab Google Sheets Master Tracker\nFor 100% volunteer or small community leagues, create a shared Google Sheet (**View-Only** for coaches/umpires, **Edit** for UIC + MOD) with three tabs:\n1. **Tab 1 — `Master_Schedule`**: `Game_ID | Date | Start_Time | Division | Field | Home_Team | Away_Team | Plate_Ump | Base_Ump | Adult_MOD_903d | Status (OPEN / COVERED / RAINOUT)` (apply red conditional formatting whenever `Plate_Ump` is blank within 48 hrs!).\n2. **Tab 2 — `Crew_Directory` (Private UIC Tab — Never Public!)**: `Name | Youth/Adult | Tier | BG_SafeSport_Cleared | Abuse_Training | Parent_CC_Email | Phone`.\n3. **Tab 3 — `Service_Hours_&_Team_Quotas`**: `PIVOT` counting games covered per student (for NHS hours) and per team (tracking the 2-volunteer Team Umpire Quota).\n[[ ENDIF ]]\n\n[[ IF assignment_tool == 'Generic Portal' ]]\n### League Association Portal Setup ({{ league_name }})\n- **Registration Portal**: Direct prospective officials to **{{ registration_link }}** (Association ID: **{{ league_id }}**).\n- **Core Guardrails**: Enforce Safety Officer clearance prior to roster activation, map qualification tiers by division, lock self-unassignment after confirmation, and maintain automated coach coverage notifications.\n[[ ENDIF ]]"
  },
  "UIC-09": {
    "book": "1. UIC Command & Ops",
    "section": "03. Scheduling & Platform Ops",
    "title": "3.2 Schedule Import ('Exact Match') & GameChanger Sync",
    "tags": [
      "import",
      "csv",
      "ghost teams",
      "gamechanger",
      "sportsconnect",
      "sync"
    ],
    "content": "### Eliminating \"Ghost Teams\" & Sync Disasters\nA sloppy CSV schedule import costs a volunteer UIC 10+ hours of manual cleanup. Follow this strict 3-phase sequence before opening games to your pool.\n\n### Phase 1: Pre-Import Database Hygiene\n1. **Archive Prior Season**: Close or archive last spring/fall slots in **{{ assignment_tool }}** so stale team rosters don't collide.\n2. **Build Canonical Locations & Teams First**: Enter exact complex/diamond names (e.g., `{{ local_park_example }} - Field 1`) and exact division-prefixed team names (e.g., `Majors - Giants`, `AAA - Rockies`).\n3. **Link Manager Contacts**: Attach every Head Coach's email and mobile number to their team record so assignment confirmations route automatically.\n\n### Phase 2: The Unforgiving \"Exact Match\" CSV Rule\n> [!IMPORTANT]\n> **Character-for-Character Parity:** Scheduling importers treat `{{ local_park_example }} - Field 1` and `Field 1 ({{ local_park_example }})` as two completely different parks—and treat `Majors Red` vs. `Red` as an unknown **\"Ghost Team\"** with no coach attached! Validate your import spreadsheet with `TRIM()` and exact dropdowns against Phase 1 names before uploading, leaving internal Game IDs blank on net-new rows.\n\n### Phase 3: GameChanger Organization-Level Sync & SportsConnect Warning\n- **Always Manage GameChanger at the Organization Level**: Import umpired division schedules (**AAA, Minors, Majors, 50/70, Juniors/Seniors**) inside **GameChanger Organization Admin**—never rely on 40 individual coaches typing games manually! Org-level schedules guarantee one shared **Source of Truth** for start times, field changes, and weekly **League Pitch Count Reports**.\n- **SportsConnect One-Way Sync Trap**: **DO NOT** reverse-import external spreadsheets back into SportsConnect once integrated with GameChanger; conflicting sync directions spawn duplicate games across every family's calendar.\n- **Simultaneous Rainout Alerts**: On rainouts, cancel first in **{{ assignment_tool }}** (halting umpire travel) and immediately trigger `Cancel & Message Teams` in **GameChanger Org Admin**."
  },
  "UIC-10": {
    "book": "1. UIC Command & Ops",
    "section": "03. Scheduling & Platform Ops",
    "title": "3.3 Coverage Lifecycle, No Self-Unassign & Coach Privacy",
    "tags": [
      "coverage",
      "no self-unassign",
      "privacy",
      "solicitation",
      "bcc",
      "open games"
    ],
    "content": "### Protecting Schedule Integrity & Official Privacy\nOnce the schedule goes live, disciplined communication keeps coverage high without burning out your volunteers' inboxes.\n\n### 1. The 3-Step Assignment Lifecycle\n1. **Official Request**: Umpires browse open slots matching their tier and submit requests (respecting **{{ youth_curfew_time }}** on school nights).\n2. **UIC Vetting & Pairing**: Review requests to pair Tier 1/2 youth officials with supportive Tier 3/4 mentors (and verify an **Adult Game Coordinator** is designated whenever two youth officials work together per **Rule 9.03(d)**).\n3. **Automated Coach Confirmation**: Assignment triggers automatic coach notification—eliminating *\"Do we have an ump tonight?\"* texts.\n\n### 2. The Mandatory \"No Self-Unassign\" Protocol\n- **Policy**: Once assigned, an official **cannot silently drop a game** in **{{ assignment_tool }}**.\n- **Procedure**: Officials must message the UIC directly (copying a parent if under 18) as early as possible so the UIC can immediately blast the pool for a backfill. Allowing silent self-drops creates **5:30 PM \"Ghost Gaps\"** where teams arrive to an empty plate.\n\n### 3. Targeted Open-Slot Digest & Manual Coach BCC\n- **Respect the Inbox**: Send at most **one** crisp \"Open Games Needed\" email mid-week listing exact Date, Time, Field, Division, and Rate/Perk.\n- **Transparency BCC**: **BCC the affected Head Coaches** on open-slot requests (and paste the **{{ feedback_form_url }}** link in the footer). Coaches see you actively working on their game and know in advance if they should prep an assistant coach as backup.\n\n### 4. Zero-Tolerance Coach Anti-Solicitation Boundary\n> [!CAUTION]\n> **Strict Privacy Firewall:** Managers and coaches are **strictly prohibited** from harvesting umpire or youth-parent phone numbers/emails from directory exports to solicit coverage, lobby schedules, or complain about calls. Any coach who texts an umpire directly faces immediate Board referral (**{{ accountability_emails }}**) and suspension of assigned umpire coverage for their team."
  },
  "UIC-11": {
    "book": "1. UIC Command & Ops",
    "section": "04. Financials, Gear & Crisis Ops",
    "title": "4.1 Pay Rates, Payroll Audit & Volunteer Mode",
    "tags": [
      "pay",
      "payroll",
      "show-up pay",
      "solo rate",
      "volunteer mode",
      "unassigned backup"
    ],
    "content": "### Compensation, Show-Up Protection & Uncovered Game Protocol\n*(Configured for **{{ league_name }}** — toggle **Volunteer League Mode** in ⚙️ League Profile to switch between Paid and Volunteer policies.)*\n\n[[ IF volunteer_mode == 'OFF' ]]\n### Official Game Rates & Solo Adjustments\n| Assignment Role | Official Rate | Operational Notes |\n| :--- | :--- | :--- |\n| **Plate Umpire (2-Umpire Crew)** | **{{ rate_plate }}** | Full plate gear + official game clock + lineup/pitch verification |\n| **Base Umpire (2-Umpire Crew)** | **{{ rate_base }}** | 60ft Outside Theory (or 90ft inside mechanics in Juniors/Seniors) |\n| **Solo Umpire (1-Umpire Crew)** | **{{ rate_solo }}** | Works from the Plate Slot; **both managers initial \"Solo\" on lineup card** |\n\n### Show-Up Pay & Payroll Cadence\n- **Show-Up Pay Guarantee**: If fields close or a game cancels **after** an official travels to **{{ local_park_example }}** because cancellation wasn't issued by **{{ status_deadline }}** (or lightning halts play after first pitch), the official receives Show-Up / Game Pay per Board policy. Proactive weather calls save league budget!\n- **Payroll Schedule**: Processed **{{ payroll_cadence }}**. At month-end, the UIC audits every completed game for **partner no-shows / Solo upgrades ({{ rate_solo }})** before submitting to the Treasurer—catching solo upgrades upfront prevents 30-day check corrections!\n[[ ENDIF ]]\n\n[[ IF volunteer_mode == 'ON' ]]\n### Volunteer Recognition & Appreciation Standard\n- **Per-Game Perk**: Every volunteer official receives **{{ volunteer_perk }}** immediately following their assignment.\n- **Milestone Recognition**: Track games worked toward League Crew Caps/Hoodies (5 games), Engraved Indicator/Brush Kit (10 games), and Closing Ceremonies Honor Roll + District All-Star nomination (15+ games).\n[[ ENDIF ]]\n\n### Unassigned Games: The Mandatory Coach-Officiating Backup Plan\nIf an unexpected illness or drop leaves a game without an assigned umpire at game time:\n1. **Never Cancel a Kids' Game for Lack of Blue**: Both teams still play!\n2. **Default Split**: Agreed-upon cleared volunteer parent or Assistant Coach calls balls/strikes (wearing full catcher/umpire mask + **Rule 1.17 dangling throat guard** if behind the plate, or calling from safely behind the pitcher's mound ONLY as an unequipped emergency parent/coach volunteer in local regular-season play—note trained umpires always work behind the plate in gear!).\n3. **Zero-Argument Pact**: Zero chirping or arguing calls against a volunteer stepping up so 24 kids get to play baseball."
  },
  "UIC-12": {
    "book": "1. UIC Command & Ops",
    "section": "04. Financials, Gear & Crisis Ops",
    "title": "4.2 Gear Locker Sizing, Sanitation & LLI Rule 1.17",
    "tags": [
      "gear",
      "equipment",
      "throat guard",
      "rule 1.17",
      "sanitation",
      "youth sizing"
    ],
    "content": "### Respecting Officials Through Safe, Clean, Properly Sized Gear\nNothing makes a 13-year-old umpire quit faster than opening a dark field shed to find mildewed Adult XL shin guards with broken straps. Manage **{{ gear_shed_notes }}** at **{{ local_park_example }}** like a professional locker room.\n\n### Mandatory Safety & Two-Tier Shed Inventory (Per Field Lockbox)\n1. **Two Masks WITH Dangling Throat Guards (LLI Rule 1.17)**:\n   > [!CAUTION]\n   > **Mandatory Equipment Check:** Every league umpire and catcher mask—**including hockey-style all-in-one helmets**—MUST have a separate **dangling throat protector** securely attached. Inspect mask wire welds monthly for dents or cracks from foul tips.\n2. **Two-Tier Body Armor Sizing**:\n   - **Set A — Youth / Compact (5'0\"–5'6\")**: `12\"` hard-shell chest protector + `13\"–14\"` double-knee shin guards.\n   - **Set B — Adult / Tall HS (5'7\"+)**: `15\"+ ` chest protector + `16.5\"–17\"` shin guards.\n3. **Field Tools Pouch (x2)**: **4-Dial Indicator** (*3 Balls / 2 Strikes / 2 Outs / Inning* — replace confusing 4-ball/3-strike indicators that cause miscounts!), wooden/poly plate brush, 2 navy/black ball bags, and a digital clip-on stopwatch for the official game clock.\n4. **Personal Footwear & Cup Standard**: Officials wear closed-toe athletic/turf shoes (never open sandals or metal cleats on portable mounds), and male plate umpires must wear a protective athletic cup.\n\n### Sanitation & Seasonal Loaner Bag Program\n- **Sanitation Kit**: Stock every shed with **disinfectant helmet/pad spray + antibacterial wipes**. Train crews to wipe mask pads before and after every game.\n- **5-Game Personal Loaner Program**: Any youth umpire committing to **5+ games** for the season checks out a dedicated, fitted personal gear bag for the spring—eliminating shared-sweat friction and cutting pre-game dress time in half."
  },
  "UIC-13": {
    "book": "1. UIC Command & Ops",
    "section": "04. Financials, Gear & Crisis Ops",
    "title": "4.3 Weekly Pitch Count Auditing & Ages 7–16 Reg VI Reference",
    "tags": [
      "pitch count",
      "regulation vi",
      "audit",
      "rest days",
      "catcher",
      "doubleheader",
      "50/70",
      "juniors"
    ],
    "content": "### Auditor-in-Chief of Arm Safety (LLI Regulation VI)\nPitch counts are **non-negotiable Little League International health mandates**, not strategic suggestions. Ignoring them causes permanent growth-plate injuries (*Little League Elbow/Shoulder*) and exposes the Board to severe liability.\n\n### Official LLI Regulation VI Master Reference (12U + Ages 13–16)\n#### 1. Daily Pitch Maximums by League Age (`Reg VI(c)`)\n- **League Age 6**: **May NOT pitch** in any division (`Reg VI(a)`).\n- **League Age 7–8**: **50** pitches/day | **League Age 9–10**: **75** pitches/day\n- **League Age 11–12**: **85** pitches/day | **League Age 13–16 (50/70, Jr, Sr)**: **95** pitches/day\n\n#### 2. Required Calendar Days of Rest (`Reg VI(d)`)\n| Required Rest | Ages 14 & Under Pitches | Ages 15–16 Pitches (Jr/Sr) | Calendar Day Example (Pitched Tuesday) |\n| :--- | :--- | :--- | :--- |\n| **0 Days Rest** | **1 – 20** pitches | **1 – 30** pitches | Eligible **Wednesday** *(Note: Max 2 consecutive days!)* |\n| **1 Calendar Day** | **21 – 35** pitches | **31 – 45** pitches | Rest Wed &rarr; Eligible **Thursday** |\n| **2 Calendar Days** | **36 – 50** pitches | **46 – 60** pitches | Rest Wed, Thu &rarr; Eligible **Friday** |\n| **3 Calendar Days** | **51 – 65** pitches | **61 – 75** pitches | Rest Wed, Thu, Fri &rarr; Eligible **Saturday** |\n| **4 Calendar Days** | **66+** pitches | **76+** pitches | Rest Wed–Sat &rarr; Eligible **Sunday** |\n\n#### 3. All THREE Pitcher / Catcher Crossover Traps (`Reg VI(a) & VI(c)`)\n1. **Pitcher &rarr; Catcher (`41-Pitch Ban`)**: Throwing **41+ pitches** = **cannot catch** for the remainder of that calendar day *(all ages; 40 mid-batter revert applies)*.\n2. **Catcher &rarr; Pitcher (`4-Inning Ban`)**: Receiving **even 1 pitch** in a **4th inning** at catcher = **cannot pitch** on that calendar day *(all ages)*.\n3. **Catcher &rarr; Pitcher &rarr; Catcher (`The 21/31-Pitch Trap`)**: Catching **3 innings or fewer**, moving to pitcher, and throwing **21+ pitches** *(Ages 14 & under; **31+ pitches** for Ages 15–16)* = **cannot return to catcher** that calendar day *(20/30 mid-batter revert applies)*!\n\n#### 4. Threshold Reverts, Consecutive Days & Doubleheaders (`Reg VI(b), (d), (k)`)\n- **Mid-Batter Threshold Revert**: Reaching **any** rest (`20/35/50/65` or `30/45/60/75`), catcher (`20/30/40`), or daily max threshold mid-batter lets the pitcher finish that batter and **revert to the lower tier** *if removed before pitching to another batter*—scorekeepers MUST note `Started Last Batter at Pitch #__` in GameChanger!\n- **Never 3 Consecutive Days (`Reg VI(b)`)**: No player may pitch on **3 consecutive calendar days** under any circumstance.\n- **Doubleheaders (`Reg VI(k)`)**: **Minors, Majors, & Intermediate (50/70)** = **Max 1 game pitched per day**. **Juniors & Seniors** = May pitch in 2 games/day *only* if **≤30 pitches** in Game 1 (31+ in G1 = ineligible for G2; combined ≤95; **12-year-olds playing Juniors are strictly limited to 1 game/day**).\n\n### Monday UIC GameChanger Audit Protocol\nOpen **GameChanger Org Admin -> Pitch Count Report** every Monday. Flag any rest-day, consecutive-day, or C/P crossover breach immediately to the **Accountability Circle** (**{{ accountability_emails }}**)."
  },
  "UIC-14": {
    "book": "1. UIC Command & Ops",
    "section": "04. Financials, Gear & Crisis Ops",
    "title": "4.4 Protests (Rule 4.19), Ejections (Rule 4.07) & All-Star Hub",
    "tags": [
      "protest",
      "rule 4.19",
      "ejection",
      "rule 4.07",
      "spectators",
      "rule 9.01f",
      "all-stars",
      "4-umpire"
    ],
    "content": "### Managing High-Temperature Moments by the Book\n\n### 1. Formal Game Protests (LLI Rule 4.19)\n- **What Can & Cannot Be Protested**: Judgment calls are **never** protestable (`4.19(a)`). Only **misinterpretation of a playing rule** (must be lodged *before the next pitch/play*, `4.19(c)`) or **ineligible pitcher/player** (before final out, `4.19(d)`) is valid.\n- **On-Field De-Escalation**: First huddle with your partner (`Rule 9.02(c)`)—if you misapplied a dead-ball base award, fix it right there! If the manager still protests, stay calm (never eject for a polite protest), announce *\"Game continues under protest\"*, and have the Official Scorekeeper record a **Frozen Snapshot** (Inning, Half, Outs, Count, Baserunners, Pitch Counts, Time Remaining, Exact Rule Cited).\n- **24-Hour Neutral Firewall (`4.19(f)`)**: Manager submits written protest to the League President within 24 hours; UIC submits crew report; resolved by President, Player Agent, UIC, and neutral Board Directors with **zero ties to that division**.\n\n### 2. Ejections (Rule 4.07) & Unruly Spectators (Rule 9.01(f))\n> [!CAUTION]\n> **Adult vs. Minor Post-Ejection Child-Safety Distinction (Rule 4.07):**\n> - **Ejected Adult (Manager/Coach)**: Must leave the **game site** immediately (not lingering in bleachers or parking lot). Game pauses until they depart; refusal = suspend game.\n> - **Ejected Minor Player**: **NEVER send a minor child out of the ballpark alone!** Unless released directly to their parent/guardian, an ejected player remains **in the dugout under adult supervision** taking no further part in play.\n> - **Automatic Next-Game Sit-Out**: Under **Rule 4.07**, any ejected manager, coach, or player is **automatically suspended for their team's next physically played game** (and may not be at the game site). File the written report to **{{ accountability_emails }}** within 24 hours.\n- **Unruly Fans (`Rule 9.01(f)`)**: Umpires **never** argue with bleachers! Call `\"Time!\"`, send **both teams into their dugouts**, and suspend play until the **Adult Game Coordinator / Board MOD** resolves or removes the spectator.\n\n### 3. June All-Stars, 4-Umpire Mechanics & District Support\n- **Tournament Rule Shift**: LLI Tournament Play eliminates local ground-rule overrides and time limits, enforces **Mandatory Tournament CBO (`Tourney Rule 9`)**, **prohibits coaches from warming up pitchers (`Tourney Rule 3(f)`)**, and adds `15/10/8`-run mercy thresholds.\n- **3-/4-Umpire Transition**: Train nominated crews on **U1/U3 foul-line & fly-ball wedges**, **U2 inside working mechanics**, and **counter-clockwise/clockwise base rotations** before District games.\n- **Regional Lifeline**: **Little League District {{ district_number }}** — District UIC **{{ district_uic_name }}** (`{{ district_uic_email }}`), plus [Little League University](https://www.littleleague.org/university/umpires/) and the Official **Little League Rulebook Mobile App**."
  },
  "UMP-01": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "01. Core Clinic & Signals",
    "title": "1.1 The Three T's, Calls Hierarchy & Tonal Presence",
    "tags": [
      "clinic",
      "timing",
      "tracking",
      "tone",
      "presence",
      "calls hierarchy"
    ],
    "content": "### Commanding the Diamond at Any Age\nOfficiating isn't merely judging balls and strikes—it is **leading the rhythm and safety of the game**. Whether you are 13 or 53, coaches and players respect officials who master the **Three T's**:\n\n1. **Timing (\"Pause, Read, React\")**: Never rush a call. Let the ball settle in the glove, verify the fielder held control through the ground/tag, take a half-breath, and *then* fire your call. Fast calls cause blown Dropped-Ball reversals; deliberate timing projects total certainty.\n2. **Tracking (Head Still, Eyes Through Impact)**: Keep your chin steady from pitcher release all the way into the catcher's mitt—or watch the runner's foot hit the base while listening for the pop of the first baseman's mitt. If your head bobs, the zone moves.\n3. **Tonal Authority**: Be **Brief**, **Loud**, and **Decisive**. Say `\"OUT!\"`—never *\"He got him on the tag!\"*\n   - **The Veteran Volume Secret**: On a routine play by 15 feet, give a crisp, medium-volume mechanic. On a **bang-bang** play at 1st base or a full-count corner strike, step toward the play and **sell it at 100% volume**—decisiveness shuts down 90% of dugout complaints before they start.\n\n### The 5-Step Calls Hierarchy\nEvery play follows a strict priority order:\n1. **Play / Time (`Rule 5.11`)**: Nothing happens validly until you put the ball in play, and nothing pauses until an umpire grants *\"Time!\"*\n2. **Strike / Ball**: The heartbeat of every plate appearance.\n3. **Fair / Foul**: Determined strictly by the **position of the ball** relative to the foul line/base—never where the fielder's feet are touching!\n4. **Catch / No Catch**: Secure possession in hand/glove + **voluntary release** (surviving contact with the ground).\n5. **Safe / Out**: Tag or force beat the runner—or runner beat the play."
  },
  "UMP-02": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "01. Core Clinic & Signals",
    "title": "1.2 Official Verbal & Physical Signals Table",
    "tags": [
      "signals",
      "strike",
      "ball",
      "count",
      "fair",
      "foul",
      "infield fly",
      "play",
      "time"
    ],
    "content": "### Standardized Western Region Signal Mechanics\nNever invent personal signals—clean, universal mechanics allow your partner, scorekeepers, coaches, and fans to stay locked in sync.\n\n| Situation | Verbal Call | Physical Mechanic & Critical Nuances |\n| :--- | :--- | :--- |\n| **Called Strike** | Loud **`\"STRIKE!\"`** | Step/rise solidly; bring right fist forward (**\"pound the wall\"** or crisp side hammer). |\n| **Swinging Strike** | **SILENT** *(No verbal!)* | Give the physical strike mechanic **without yelling `\"Strike!\"`**—everyone in the park saw the batter swing! *(Exception: verbalize `\"Strike three!\"` if uncaught/out clarity is needed).* |\n| **Ball** | Crisp **`\"BALL!\"`** | **No hand mechanic.** Stay down/rise smoothly after a beat. |\n| **Giving the Count** | **`\"[Balls] balls, [Strikes] strikes!\"`** | **Left Hand = Balls**, **Right Hand = Strikes** held high above shoulder every 3–4 pitches, after foul balls/plays, or at `3-2`. |\n| **3–2 Count (\"Full\")** | **`\"Three balls, two strikes!\"`** | Show **3 fingers LH / 2 fingers RH**. **NEVER yell `\"Full Count!\"`** (sounds identical to *\"Foul!\"* or *\"Four!\"*) and **NEVER bump closed fists**! |\n| **Fair Ball** | **100% SILENT!** | **Point firmly toward fair territory—NEVER yell `\"Fair!\"`** (sounds exactly like *\"Foul!\"* and freezes baserunners!). |\n| **Foul Ball** | Loud **`\"FOUL!\"`** | Both arms straight up (**Dead Ball**) + point into foul territory. |\n| **Putting Ball in Play** | Crisp **`\"PLAY!\"`** | Point directly at the pitcher (`Rule 5.11`)—mandatory after *every* foul ball, dead ball, or time-out once batter & catcher are set! |\n| **Time Out / Dead Ball** | Loud **`\"TIME!\"`** | Step out and thrust **both open hands straight overhead**. |\n| **Safe / No Tag** | **`\"SAFE!\"`** / **`\"Safe—no tag!\"`** | Sweep both arms wide horizontally at chest height, palms down. |\n| **Out** | Loud **`\"OUT!\"`** | Sharp, decisive right-arm fist hammer (elbow 90°). |\n| **Infield Fly** | **`\"INFIELD FLY! IF FAIR, BATTER IS OUT!\"`** | Right arm straight overhead (index finger or fist) at the apex of the fly ball *(ball remains **LIVE**—runners advance at own risk!)*. |"
  },
  "UMP-03": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "01. Core Clinic & Signals",
    "title": "1.3 The 5-Minute Plate Meeting Command Script",
    "tags": [
      "plate meeting",
      "script",
      "ground rules",
      "7.05",
      "9.03d",
      "chirping",
      "lineups"
    ],
    "content": "### Winning the Game's Respect in the First 3 Minutes\nThe Plate Meeting is the **Theater of Calm Authority**. Especially for youth umpires, following a crisp, repeatable 5-step script establishes immediate professionalism with adult managers.\n\n### The Word-for-Word 5-Step Protocol (Start at T-5 Minutes)\n1. **The Summons**: Stand behind the point of Home Plate facing the field:  \n   *\"Managers—and our Adult Game Coordinator—to the plate with lineup cards, please.\"*\n   > [!IMPORTANT]\n   > **LLI Rule 9.03(d) Hard Gate:** If **all** working umpires on the crew are under age 18, an adult (18+) non-coaching **Game Coordinator** MUST be introduced at this meeting, or **the game cannot begin**.\n2. **Introductions & Lineup Audit (`Rule 4.01`)**: Shake hands, introduce yourself and your partner clearly. Inspect both lineup cards: verify **Starting Pitcher #**, **Starting Catcher #**, **Continuous Batting Order (CBO)** alignment, and any **ineligible pitchers**.\n3. **Equipment & Safety Confirmation**:  \n   *\"Coaches, please confirm all players are legally equipped per Little League standards: **USA Baseball (USABat)** stamp on all non-wood bats, **dangling throat guards and protective cups** on all catchers (`Rule 1.17`), NOCSAE helmets with no uncertified attachments (`Rule 1.16`), no hazardous/distracting jewelry, and **zero on-deck bats** in or outside the dugout (`Rule 1.08`).\"*\n4. **Ground Rules & Accurate Dead-Ball Awards (`Rule 7.05`)**:  \n   Point out fence openings/imaginary dead-ball lines with the Home Manager, then state **accurate** Rulebook awards (never say *\"1 base on everything\"*!):\n   - **Wild Pitch out of play (`Rule 7.05(h)`)** = **1 base** (Time of Pitch).\n   - **Fielder's Throw (`7.05(g)`) or Fair Bounding Ball (`7.05(f)`) out of play** = **2 bases**!\n5. **Conduct, Chirping & Official Clock**:  \n   *\"Managers are responsible for dugout conduct. Zero tolerance for verbal distractions timed to the pitcher's delivery (e.g., shouting 'SWING!')—we will call **'Time! No pitch!'**, issue one Team Warning (`Rule 4.06`), and eject on repeat. Head coaches only for rule questions after requesting Time. Official time limit is **{{ time_limit }}** on my plate watch—it is now [Time]. Good luck—Play Ball!\"*"
  },
  "UMP-04": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "02. Plate & Base Mechanics",
    "title": "2.1 Plate Mechanics: Slot, Lock, Hand Safety & Clearing",
    "tags": [
      "plate mechanics",
      "slot",
      "locked position",
      "hand safety",
      "mask",
      "opening the gate"
    ],
    "content": "### Seeing Every Pitch Clearly Without Getting Hurt\n90% of missed outside/inside strikes and plate-umpire bruises come from setting up directly over the top of the catcher's head or leaving hands exposed.\n\n### 1. Finding \"The Slot\" (Heel-Toe Alignment)\n- **Footwork**: Step into the natural window **between the catcher and the batter**:\n  - *Right-handed batter*: Left foot forward (heel-toe with catcher's left hip), right foot back.\n  - *Left-handed batter*: Right foot forward, left foot back.\n- **Head Height Rule**: Align your nose with the inside edge of the catcher's helmet, with **your chin NO LOWER than the top of the catcher's helmet**! Dropping below a crouching 9-year-old catcher buries your eyes behind their shoulder and leaves your collarbone exposed to foul tips.\n\n### 2. The \"Locked\" Stance & Critical Hand Safety\n- **Timing the Drop**: Stay relaxed standing tall until the pitcher starts their windup/set, then drop smoothly into your **Locked Stance** so your head is a **fixed tripod** before release.\n> [!CAUTION]\n> **NEVER Put Your Hands Behind the Catcher!** Resting hands on or behind a youth catcher's back/shoulders guarantees **broken fingers** from foul tips or sudden catcher lunges. Lock both hands snugly **against your own inner thighs, hips, or behind your own hamstrings**—tucked behind your body armor!\n\n### 3. Left-Hand Mask Removal & \"Opening the Gate\"\n- **Left Hand Owns the Mask**: Whenever the ball is hit or uncaught, grip the lower cage bar with your **LEFT hand** and pull forward/off. Keeping the mask in your left hand leaves your **RIGHT hand 100% free** to point Fair, signal Safe/Out, or call Time!\n- **Open the Gate & Clear the Bat**: Step **back and away** on the catcher's non-throwing side to clear a wide lane for pop-ups or bunts. If a bat lies near Home Plate while a runner approaches to score, wait until play moves away and toss the bat safely toward the backstop—never kick it into play."
  },
  "UMP-05": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "02. Plate & Base Mechanics",
    "title": "2.2 Base Mechanics: 60ft Outside Theory vs. 90ft Diamonds",
    "tags": [
      "base mechanics",
      "outside theory",
      "position a",
      "position b",
      "position c",
      "working area",
      "library",
      "50/70",
      "90ft"
    ],
    "content": "### Why 60-Foot Little League Base Mechanics Start OUTSIDE\nOn a **60-foot Little League diamond** (**Tee-Ball through Majors**), **Rule 7.13 prohibits lead-offs** until the pitch reaches the batter. Starting *inside* a compact 60ft infield puts the Base Umpire directly in the pitcher's sightline, blocks middle-infield throwing lanes, prevents seeing `Rule 7.13` early breaks, and exposes you to 42-foot line drives!\n\n<div style=\"display:flex;justify-content:center;margin:20px 0;\">\n<svg viewBox=\"0 0 120 110\" width=\"240\" height=\"220\" role=\"img\" aria-label=\"60ft Little League Base Positioning, Working Area, and Library Diagram\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;\">\n  <path d=\"M60 18 L98 56 L60 94 L22 56 Z\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"60\" y1=\"94\" x2=\"115\" y2=\"39\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"60\" y1=\"94\" x2=\"5\" y2=\"39\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"2.5 2\"/>\n  <circle cx=\"60\" cy=\"56\" r=\"4\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.6\"/>\n  <ellipse cx=\"60\" cy=\"38\" rx=\"14\" ry=\"8\" fill=\"rgba(34,197,94,0.22)\" stroke=\"#16a34a\" stroke-dasharray=\"2 1\" stroke-width=\"0.8\"/>\n  <text x=\"60\" y=\"39.5\" font-size=\"4.4\" fill=\"#14532d\" font-weight=\"800\" text-anchor=\"middle\">WORKING AREA</text>\n  <polygon points=\"30,70 42,82 37,87 25,75\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#d97706\" stroke-width=\"0.6\"/>\n  <text x=\"30\" y=\"83\" font-size=\"4.2\" fill=\"#92400e\" font-weight=\"800\" text-anchor=\"middle\">LIBRARY</text>\n  <polygon points=\"90,70 78,82 83,87 95,75\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#d97706\" stroke-width=\"0.6\"/>\n  <text x=\"90\" y=\"83\" font-size=\"4.2\" fill=\"#92400e\" font-weight=\"800\" text-anchor=\"middle\">LIBRARY</text>\n  <rect x=\"57.5\" y=\"15.5\" width=\"5\" height=\"5\" transform=\"rotate(45 60 18)\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"0.7\"/>\n  <rect x=\"95.5\" y=\"53.5\" width=\"5\" height=\"5\" transform=\"rotate(45 98 56)\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"0.7\"/>\n  <rect x=\"19.5\" y=\"53.5\" width=\"5\" height=\"5\" transform=\"rotate(45 22 56)\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"0.7\"/>\n  <path d=\"M58 91 h4 v3.5 l-2 2 l-2 -2 z\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"0.7\"/>\n  <circle cx=\"106\" cy=\"50\" r=\"3.6\" fill=\"#b91c1c\"/><text x=\"112\" y=\"52\" font-size=\"7\" fill=\"#b91c1c\" font-weight=\"800\">A</text>\n  <circle cx=\"80\" cy=\"27\" r=\"3.6\" fill=\"#1d4ed8\"/><text x=\"85\" y=\"29\" font-size=\"7\" fill=\"#1d4ed8\" font-weight=\"800\">B</text>\n  <circle cx=\"40\" cy=\"27\" r=\"3.6\" fill=\"#1d4ed8\"/><text x=\"31\" y=\"29\" font-size=\"7\" fill=\"#1d4ed8\" font-weight=\"800\">C</text>\n</svg>\n</div>\n\n### 60-Foot Pre-Pitch Starting Positions (\"The Outside Theory\")\n- **Position A (Bases Empty)**: Entirely in **foul territory, 10–12 ft *behind* 1st Base** (never in front of 1B in the coach's box!), heels near the RF line, hands on knees at pitch delivery.\n- **Position B (Runner on 1st Only)**: **Outside** on the outfield grass edge behind the 2nd Baseman (midway between 1B and 2B, 2–3 steps onto the grass).\n- **Position C (Any Runner on 2B or 3B — R2, R3, R1+R2, R1+R3, R2+R3, or Loaded)**: **Outside** on the outfield grass edge behind the Shortstop (midway between 2B and 3B).\n\n### \"Working Area\" vs. \"The Library\" — Never Confuse the Two!\n- **The Working Area (Base Umpire — Inside Between Mound & 2B)**: On a **clean hit to the outfield**, BU moves from A/B/C *inside* into the Working Area, squares **chest-to-ball**, reads the throw, and reverse-pivots to a **90° angle** on the play! *(On routine grounders fielded in the infield, BU stays **outside** and takes 2 steps toward a 90° angle to the throw).*\n- **The Library (Plate Umpire — Foul Territory up 3B/1B Lines)**: After clearing the catcher, PU steps into **foul territory** halfway up the line to **quietly \"read\" the play** (like reading in a library!) before either breaking to cover 3B (*\"I've got third!\"*) or retreating to Home Plate.\n\n> [!NOTE]\n> **50/70 Intermediate & 90-Foot Juniors/Seniors Callout:** Because primary lead-offs and balks are legal on **70ft and 90ft diamonds**, Base Umpires transition to **Standard 90ft Inside Mechanics** with runners on base: **Inside B** (infield dirt behind the mound on the 1B side with R1 only) and **Inside C** (behind the mound on the 3B side with R2/R3/multiple runners)."
  },
  "UMP-06": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "02. Plate & Base Mechanics",
    "title": "2.3 Two-Umpire Coverage, Rotations, Timing & Rundowns",
    "tags": [
      "rotations",
      "1st to 3rd",
      "timing play",
      "rundowns",
      "fair foul",
      "catch no catch"
    ],
    "content": "### Synchronized Two-Umpire Crew Coverage (60ft Standard)\n\n### 1. Outfield Catch/No-Catch & Fair/Foul Line Split\n- **Base Umpire NEVER \"Goes Out\" on a 60ft Field**: On outfield fly balls, the **Plate Umpire** clears the mask, steps toward the Library/infield cutout, and judges **all outfield Catch/No-Catch** plays while the **Base Umpire** moves into the **Working Area** watching every runner's base touch and tag-up!\n- **Fair / Foul Line Responsibility**:\n  - *BU in Position A*: PU owns the entire 3B line and Home-to-front-of-1B; **BU owns front edge of 1st Base to the RF foul pole**.\n  - *BU in Position B or C*: **PU owns BOTH entire foul lines** from Home to both foul poles!\n\n### 2. The 1st-to-3rd Rotation (Runner on 1st Only)\n- **Pre-Pitch Signal**: PU taps chest / points toward 3B with left hand; BU echoes to confirm.\n- **Execution**: On a clean outfield hit with R1, BU moves into the Working Area (taking R1 at 2B and BR at 1B/2B). PU moves up the 3B foul line into **The Library** to read R1:\n  - *If R1 commits past 2B toward 3B*: PU steps into fair cutout and yells **`\"I've got third!\"`**—taking any play at 3B while BU keeps BR—*Wait*: if R1 breaks for Home, **PU MUST immediately vacate 3B and sprint back to Home Plate** while BU slides over to cover 3B!\n  - *If R1 holds at 2B*: PU immediately retreats back to Home Plate.\n\n### 3. Timing Plays (`Rule 4.09(a)`)\n- **Pre-Pitch Signal**: With **2 outs** and runner(s) in scoring position on a **non-force** configuration (e.g., R2 only, R3 only, R2+R3), PU taps **left wrist** (watch mechanic); BU **must echo**.\n- **Rule**: If the 3rd out is a tag/appeal out (NOT on BR before 1B and NOT a force out), PU lines up directly on the **3B foul-line extension** watching Home Plate while listening/glancing for BU's 3rd-out call—then forcefully signals either **`\"Score the run!\"`** (points twice at plate) or **`\"No run—no run!\"`** (waves off overhead).\n\n### 4. Half-Field Rundowns (\"The Pickle\")\n- Stay **8–10 feet outside** the throwing lane on opposite ends of the rundown.\n- Establish **eye contact** with your partner. Tap your chest (*\"I've got this end!\"*) as the runner heads toward your bag—and **wait until the tag actually occurs** before yelling `\"OUT!\"` or `\"Safe—no tag!\"`."
  },
  "UMP-07": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "02. Plate & Base Mechanics",
    "title": "2.4 Solo Umpire Survival & Partner No-Show Protocol",
    "tags": [
      "solo",
      "one umpire",
      "no-show",
      "burst and angle",
      "9.03d"
    ],
    "content": "### Thriving When Working Solo\nEvery community league eventually faces a last-minute illness or traffic delay leaving one official at the field. Follow this exact protocol to keep the game safe, crisp, and indisputable.\n\n### 1. The T-25 Arrival & T-15 Escalation Gate\n- **Arrive at T-25**: Dress and walk to the field 15 minutes prior. If your partner has not arrived by **T-15**, text the League UIC (copying parent if youth) and locate the **Board Member of the Day (MOD)**.\n- **Youth Solo Hard Gate**:\n  1. Under **LLI Rule 9.03(d)**, a solo youth (<18) umpire **cannot** start the game without an appointed **Adult (18+) Game Coordinator** present at the plate meeting and on site.\n  2. Never leave a Tier 1 rookie (ages 12–14) completely alone—recruit a cleared-BG-check parent in flat shoes as an emergency **Base Helper** (*never* bumping the trained youth off the Plate!).\n- **Lineup Card Payroll/Credit Verification**: Have both Managers initial `\"Solo Official\"` at the top of the lineup card at the Plate Meeting so your **{{ rate_solo }}** solo upgrade (or double service credit) is documented.\n\n### 2. Solo Mechanics: ALWAYS Work Behind Home Plate!\n> [!IMPORTANT]\n> **Never Call a Trained Solo Game from Behind the Pitcher's Mound!** Standing behind the mound destroys outside/high-low strike-zone depth, puts you directly in infielder throwing lanes, and exposes your shins/ribs without plate armor. Always wear full gear in **The Slot** behind Home Plate!\n\n### 3. The \"Clear, Burst & Angle\" Triangle\n1. **Pitch**: Call Balls/Strikes from your locked Slot stance.\n2. **Ball in Play**: Pull mask off with your **left hand** and **burst forward** into fair territory toward the **pitcher's circle / working lane**:\n   - *Ground ball to infield (Bases empty)*: Jog 12–18 ft up the inside of the 1B line, **stop completely set** before the ball arrives at 1B, and judge **Angle over Distance** (~45°–70° to the throw).\n   - *Steal of 2B / Outfield Hits*: Burst to the **home-plate side of the pitcher's mound**, pivot toward the active base (`1B -> 2B -> 3B`), and hustle back to the point of Home Plate ahead of any lead runner rounding 3B!\n   - *Humility Rule*: Tell managers at the plate meeting: *\"Working solo today, I'll hustle into the working lane on every ball in play—angle beats distance, and we'll have a great game.\"*"
  },
  "UMP-08": {
    "book": "2. Umpire Clinic & Mechanics",
    "section": "03. High-Frequency Rules",
    "title": "3.1 The Big 6 Little League Rules Every Umpire Must Nail",
    "tags": [
      "rule 7.13",
      "leaving early",
      "uncaught third strike",
      "infield fly",
      "obstruction",
      "interference",
      "check swing",
      "illegal bat",
      "6.06d",
      "double first base"
    ],
    "content": "### Master the 6 Rules That Trigger 99% of Youth Controversies\n\n### 1. Runner Leaving Base Early on 60ft Diamond (`LLI Rule 7.13`)\n- **Rule**: In Majors & below (60ft), no runner may leave their base until the pitch **reaches the batter**.\n- **Mechanic**: **DELAYED DEAD BALL!** *Never* yell \"Time!\" mid-pitch! Drop your red indicator flag / extend left arm with closed fist, let the entire play finish, then call `\"Time!\"` and apply the exact outcome:\n  1. **No Batted Ball (Caught/Uncaught Pitch)**: Any defensive out stands; otherwise **all runners return** to Time-of-Pitch bases *(never an automatic out in LL Baseball!)*.\n  2. **Infield Hit / Bunt / Uncaught 3rd Strike**: Outs stand; **NO RUN MAY SCORE**; surviving runners return to original base or nearest unoccupied base forced by BR reaching 1B.\n  3. **Clean Outfield Hit**: Outs stand; surviving runners advance **at most the base value of the batter's hit** (Single = 1 base if forced; Double = 2 bases; Triple = 3 bases)—unforced runners return to nearest unoccupied base!\n\n### 2. Uncaught Third Strike (`Rules 6.05(b)(2) & 6.09(b)`)\n- **Division Gate**: **Majors, 50/70, Juniors & Seniors ONLY** *(in Minors & below, batter is **automatically OUT** on Strike 3, though ball stays live for existing runners!)*.\n- **Eligibility**: Batter may run to 1B if the 3rd strike is not caught in flight **AND** either **(a) 1st Base is unoccupied**, OR **(b) there are TWO outs** (even if bases are loaded—creating a force at Home!).\n\n### 3. Infield Fly Rule (`Rules 2.00 & 6.05(d)`)\n- **4 Conditions**: **(1)** Fewer than 2 outs (`0` or `1` out) + **(2)** Runners on **1st & 2nd** OR **Bases Loaded** + **(3)** Fair fly ball (**never** a bunt or line drive) + **(4)** Catchable by an infielder with **ordinary effort** (judged relative to *that* age division!).\n- **Effect**: Batter is OUT (if fair); **ball stays LIVE**—runners only have to tag up if caught!\n\n### 4. Obstruction (`Rule 7.06` — Defense Fault) vs. Interference (`Rule 7.09` — Offense Fault)\n- **Type A Obstruction (`7.06(a)` — Play being made right now on that runner, or BR before 1B)**: **IMMEDIATE DEAD BALL!** Call `\"TIME! Obstruction!\"` and award **at least 1 base** beyond last legally touched base.\n- **Type B Obstruction (`7.06(b)` — No play being made on that runner, e.g., blocking bag without ball)**: **DELAYED DEAD BALL!** Point laterally (`\"That's obstruction!\"`), let play finish, then award bases that nullify the obstruction.\n- **Offensive Interference (`7.09` / `7.08(b)`)**: **IMMEDIATE DEAD BALL!** Violating runner/batter is **OUT**; other runners return to Time-of-Pitch bases *(intentional DP breakup = **2 outs**)*.\n\n### 5. Check-Swing Appeals (`Rule 9.02(c) Comment`)\n- Appealed **ONLY** when Plate Umpire calls a **BALL** (never on a called strike!), and requested **ONLY** by the **Catcher or Defensive Manager**. Ball stays **LIVE**! PU steps out and asks BU: *\"Did he go?\"* BU gives either crisp Safe (*\"No, he didn't go!\"*) or Out fist (*\"Yes, he went!\"*).\n\n### 6. Double First Base (`Rule 7.15`) & Illegal Bats (`Rule 6.06(d)`)\n- **Double 1st Base (`7.15`)**: Whenever a play is being made on BR at 1B from the infield, **BR touches orange/colored half**, **fielder touches white half**. Once reached safely (or on clean OF extra-base rounding with no play at 1B), either half is legal.\n- **Illegal Bat (`Rule 6.06(d)` — NEVER Eject a Youth Player!)**: Triggered as soon as batter steps into box with illegal bat (e.g., USSSA 1.15 BPF instead of `USABat`). **Remove bat immediately.** Defense chooses **Batter Out** (runners return) **OR Result of Play** + Offense **loses 1 adult base coach** for the game (**1st team violation = NO ejection**; **2nd team violation = Manager Ejected**). *(Note: 2026 `Rule 1.10 Note 2` permits pine tar on handle/grip only, never obscuring `USABat` mark; choke-knobs are illegal).*"
  },
  "B1-S0": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.0 How to Use This Playbook: Maximum Reps, Maximum Fun",
    "tags": [
      "overview",
      "philosophy",
      "binder",
      "reps",
      "stations"
    ],
    "content": "### Your Complete Coaching Architecture\nThis pillar unites three resources into one dugout-ready playbook for **{{ league_name }}**:\n1. **Sections 01–02 (The Season Playbook)**: Off-field team building, parent culture, GameChanger logistics, arm-care budgets, fair-rotation lineups, and rule myth-busting.\n2. **Sections 03–04 (Practice Plans & Age-Tier Foundations)**: Turnkey 90- and 120-minute station plans plus age-calibrated skill ladders from **Tee-Ball (Ages 4–6)** through **50/70 & Juniors/Seniors (Ages 13–16)**.\n3. **Sections 05–06 (The Drill Lab)**: Deep biomechanical cues (*\"The Why\"*) paired with rapid bulleted execution (*\"The Field Guide\"*).\n\n### The Core Standard: Zero Lines, Maximum Touches\nChildren do not quit baseball because it is too hard—they quit because standing 9th in line waiting for one ground ball is boring. Break every practice into **micro-stations of 3–4 players** so every athlete logs 100+ touches per session."
  },
  "B1-S1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.1 Community-First Mission & Joint Practices",
    "tags": [
      "philosophy",
      "joint practice",
      "collaborative",
      "community",
      "no-cut"
    ],
    "content": "### Neighbors Coaching Neighbors\nIn a chartered Little League (**Tier 1 Community Baseball**), success is measured by one metric above all others: **how many of your 12 players fall in love with the game and sign up again next spring**. We develop every child on the roster rather than \"tiering\" lineups for adult ego.\n\n### The \"Joint Practice\" Standard\nPartnering with another team in your division transforms practice energy and mentors newer volunteer coaches automatically:\n- **60 Minutes of Combined 4-Corner Stations**: Pool both coaching staffs across 4 simultaneous stations (Infield, Outfield, Battery, Hitting Nets).\n- **45-Minute Developmental Scrimmage**: Finish with a rapid-pace coach-pitched or situational scrimmage. Pause immediately for 20-second **\"Teachable Do-Overs\"** so players execute the right read in real time.\n\n### The 4 Rules of the Road for Collaborative Practices\n1. **5-Minute Pre-Arrival Coach Sync**: Head coaches assign exact station leads before players step onto the grass.\n2. **One Official Timekeeper**: Set a loud 15-minute phone timer so rotations snap on schedule.\n3. **One Voice During Scrimmage**: Designate *one* on-field coach to pause play for \"do-overs\" so kids never hear four adults shouting conflicting instructions.\n4. **Check Your Ego at the Gate**: Joint scrimmages are 100% laboratory, 0% scoreboard."
  },
  "B1-S2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.2 CEO Staffing, Base Coaches & The Volunteer Vest Rule",
    "tags": [
      "staffing",
      "delegation",
      "volunteer dad",
      "base coaches",
      "background check",
      "no-huddle"
    ],
    "content": "### The \"CEO\" Coaching Staff Model\nWhen a Head Coach tries to hit every fungo, tie every cleat, and score GameChanger alone, they notice nothing. Delegate explicit lanes on Day 1:\n- **Head Coach (The CEO)**: Owns the written Practice Plan, field tempo, parent culture, and roaming 1-on-1 mechanical feedback.\n- **Bench Coach (The Dugout Strategist)**: Posts the **6-Inning Fair-Rotation Sheet** on the fence, lines batters in order on the bench, tracks catcher gear-up with 2 outs, and enforces **LLI Rule 1.08 Note 1** (*zero on-deck bats in or outside the dugout in Majors & below*).\n- **1st & 3rd Base Coaches**: Teach baserunning reads, give clear verbal/visual stop-and-round cues, and remind runners of **Rule 7.13** timing. *(Note: Any youth player under 18 coaching a base MUST wear a NOCSAE batting helmet per `Rule 1.16(d)`!).*\n- **Station Instructors**: Own one specific drill station with one crisp mechanical cue (*\"Two hands out front!\"*).\n- **Team Parent (Logistics Shield)**: Owns GameChanger RSVPs, Official Scorekeeper/Pitch Counter scheduling, and snack/event logistics.\n\n### Managing \"Volunteer Helpers\" Safely\n> [!CAUTION]\n> **Mandatory Cleared-Volunteer Rule (`LLI Reg I(c)(8)-(9)`):** No parent, relative, or \"friend of the family\" may step onto the practice grass or inside the game dugout without completing **{{ league_name }}**'s annual **JDP + SafeSport background check** and **LLI Abuse Awareness Training**.\n- **The \"No-Huddle\" Rule**: Coaches never stand in a circle chatting while 12 kids stand idle. If adults are huddling, players are losing reps.\n- **Calming Over-Intense Helpers**: Pull eager assistants aside privately: *\"I love your passion, and on our field we teach with calm, positive mechanical cues—zero yelling at umpires or kids.\"*"
  },
  "B1-S3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.3 Five-Tool Evaluation & Anti-Pigeonholing Plan",
    "tags": [
      "evaluation",
      "five tools",
      "positions",
      "safety",
      "1st base",
      "pigeonholing"
    ],
    "content": "### Evaluating Every Athlete in Week 1\nUse your first two practices to run low-pressure station games assessing baseball's **Five Developmental Tools**—not to label kids, but to protect safety and chart each child's growth goals:\n1. **Glove-Reflex & Catching Safety**: Can the player reliably track and glove a firm chest-high throw? *(Mandatory safety gate before playing **1st Base** or **Pitcher** in live games!)*\n2. **Throwing Accuracy & Arm Action**: Clean separation, front-shoulder alignment, and carry across the diamond.\n3. **Ground-Ball Footwork**: Moving feet to get in front of hops rather than reaching sideways.\n4. **Bat-to-Ball Contact**: Quiet head, balanced finish, and willingness to swing aggressively.\n5. **Baserunning Speed & Instincts**: Running through 1B and reading balls in the dirt.\n\n### The Anti-Pigeonholing Mandate\nNever lock a 9-year-old into \"Right Field Only\" or \"1st Base Only\" in March! Every child in regular-season Little League deserves weekly reps at middle infield, corner infield, outfield, and (if interested) bullpen pitching/catching."
  },
  "B1-S4": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.4 The First 24 Hours: Family Call & Welcome Post",
    "tags": [
      "communication",
      "first 24 hours",
      "phone call",
      "welcome message",
      "rule of two"
    ],
    "content": "### Winning Season Buy-In Before Practice #1\nYour first 24 hours after receiving your roster sets the emotional temperature for the entire spring.\n\n### Step 1: The 90-Second Family Speakerphone Call\n> [!IMPORTANT]\n> **SafeSport / MAAPP \"Rule of Two\" Standard:** Always dial the **parent/guardian's phone number**, introduce yourself to the parent first, and ask them to put the phone on **speakerphone with the parent present**—never initiate private 1-on-1 calls or texts directly to a minor player's device!\n- **Parent Opener**: *\"Hi [Parent Name], this is [Your Name], your child's {{ league_name }} coach! Do you have 60 seconds to put [Player's Name] on speaker with you so I can welcome them to the team?\"*\n- **Player Script**: *\"Hey [Player's Name]! I am fired up to have you on the [Team Name] this season! Bring your glove, water bottle, and big energy to our first practice on [Day] at [Time] at [Field]. We're going to have a blast!\"*\n- **Parent Wrap-Up**: *\"Is there anything helpful I should know—medical notes, inhalers, confidence goals, or carpool needs—so [Player's Name] has an awesome season?\"*\n\n### Step 2: The Written GameChanger Welcome Announcement\nImmediately post a pinned message in your team app confirming:\n1. **First Practice Date, Field, & Arrival Time** (`10 mins early cleats on`).\n2. **Player Gear List**: Glove (labeled with name!), USABat-stamped bat, NOCSAE helmet, molded cleats, protective cup (strongly recommended for all males; **mandatory for catchers per Rule 1.17**), and labeled water bottle.\n3. **Notice of the 15-Minute Mandatory Parent Huddle** held during the final 15 minutes of Practice #1."
  },
  "B1-S5": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.5 The 15-Minute Parent Power-Meeting",
    "tags": [
      "parent meeting",
      "agenda",
      "expectations",
      "playing time",
      "volunteers"
    ],
    "content": "### Aligning Families on Day 1\nHold this crisp 15-minute meeting on the grass during the **last 15 minutes of Practice #1** while your assistant coaches finish outfield relay races with the players.\n\n### The 6-Point Agenda\n1. **Your \"Why\"**: Share your goal: *\"Every player leaves better at baseball and eager to play again next year.\"*\n2. **Single Source of Truth**: All schedules, field changes, and RSVPs live in **GameChanger**—*\"If it isn't in the app, it doesn't exist. Please mark RSVPs 24 hours ahead so we can build fair rotation sheets.\"*\n3. **Transparent Playing-Time Standard**: Explain **Continuous Batting Order (`Rule 4.04`)**, **Mandatory Play (`Reg IV(i)` — minimum 6 defensive outs)**, and our **Fair-Rotation Promise** (no back-to-back bench innings; infield + outfield rotation for every child, subject to 1B/P catch-safety readiness and practice attendance/attitude).\n4. **Player & Bleacher Code**: Players hustle, cheer teammates, and never throw helmets/bats. Parents cheer effort for *both* teams—**zero coaching from behind the backstop** and **zero chirping at umpires** (especially youth umpires!).\n5. **The Mandatory 24-Hour Cooling-Off Rule**: No strategy or playing-time debates at the field after a game.\n6. **Assign Specific Roles on the Spot**: Don't ask *\"Who wants to help?\"* Hand out a clipboard for **Team Parent**, **2 Official GameChanger Scorekeepers**, **2 Pitch-Count Spotters**, and **Cleared Practice Station Helpers**."
  },
  "B1-S6": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "01. Season Playbook & Staff",
    "title": "1.6 Coaching Challenges, 24-Hour Rule & The Parent Shield",
    "tags": [
      "24-hour rule",
      "parent shield",
      "tier 3",
      "playing time",
      "complaints"
    ],
    "content": "### Protecting Your Volunteer Sanity & Team Culture\n\n### 1. Enforcing the 24-Hour Cooling-Off Rule\nEmotions run high right after the final out. Neither coaches nor parents make wise statements in a parking lot.\n- **Exact Field-Side Script**: *\"I care a lot about [Player's Name] and value your perspective. Out of respect for our team's 24-hour rule, let's set a quick call tomorrow afternoon at 5:00 PM so I can give this my full attention.\"*\n- **Immediate Exceptions**: Child safety, injury/medical issues, or lost gear are always addressed immediately.\n\n### 2. \"The Parent Shield\": Deflecting Tier 3 Club Pressure\nFriction erupts when families bring **Tier 3 (Paid Travel/Club)** demands—such as benching developing teammates or riding one ace pitcher—into a **Tier 1 (Community Little League)** dugout.\n- **Calm Boundary Script**: *\"In Little League, our charter mandate is developing all 12 neighbors on this roster and protecting every child's arm. I am a volunteer neighbor coaching for the kids, and hostility violates our league code of conduct.\"*\n- **Board Escalation Backup**: If a parent attempts an end-run or becomes belligerent, document the date/quote and loop in the **Accountability Circle** (**{{ accountability_emails }}**)."
  },
  "B1-S7": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.1 Complete Arm Care, Bullpen Budgets & Rule 3.09",
    "tags": [
      "arm care",
      "bullpen budget",
      "pitch count",
      "rule 3.09",
      "tournament rule 3f",
      "curveballs"
    ],
    "content": "### Protecting Young Arms Beyond the Game Scorebook\nVolunteer coaches often obey game pitch limits while accidentally burning 40 uncounted full-effort throws in pre-game warmups! Enforce this complete arm-care standard:\n\n### 1. The Pre-Game Bullpen Pitch Budget\n- **Starting Pitcher Pre-Game Cap (`15–18 Pitches TOTAL`)**:\n  - `5 throws` flat-ground at 50% rhythm -> `5 pitches` off mound at 75% fastball command -> `5–8 pitches` at 90–100% intent. **Stop there—save your bullets for the game!**\n- **In-Game Reliever \"Quick-Hot\" Routine**: When the Official Scorekeeper gives the **15-pitches-remaining alert**, your next pitcher throws `8–10` controlled bullpen tosses, followed by their **8 official mound warm-up pitches (1 minute max, LLI Rule 8.03)**.\n- **Tactical Crossover Pull Alerts (`LLI Reg VI`)**:\n  - Want your starter to **catch later today**? Pull them at **$le 40$ pitches** (*40 mid-batter revert applies if removed after that batter!*).\n  - Want your starting catcher to **pitch later today**? Swap catchers after **3.0 innings** (*receiving 1 pitch in the 4th inning locks them out of pitching!*).\n  - Did your catcher **catch $le 3$ innings and move to pitch**? Pull them at **$le 20$ pitches** (*$le 30$ for Ages 15–16*) if you need them to return to catcher!\n\n### 2. Verified 2023–2026 Rule Update: Who May Warm Up a Pitcher?\n> [!IMPORTANT]\n> **Know the Exact Regular-Season vs. All-Star Distinction (`Rule 3.09` vs. `Tourney Rule 3(f)`):**\n> - **Regular Season (`LLI Rule 3.09` — 2023+ Update)**: Cleared **Managers and Coaches ARE permitted** to warm up a pitcher at home plate, in the bullpen, or between innings to keep pace of play moving while the catcher gears up!\n> - **All-Star Tournament Play (`Tournament Rule 3(f)`)**: Adults/Coaches are **STRICTLY PROHIBITED** from warming up a pitcher anywhere! Assign a uniformed bench/outfield player wearing a **catcher's helmet with dangling throat guard (`Rule 1.17`)** + catcher's mitt!\n> - **Universal Player Rule**: *Any player* warming up a pitcher in any setting **MUST** wear a catcher's helmet with a dangling throat guard (`Rule 1.17`).\n\n### 3. Pitch Selection & Multi-Team Disclosure\n- **Zero Curveballs/Sliders in 12U**: Teach **4-Seam Fastball**, **2-Seam Fastball**, and **Circle/3-Finger Changeup**—changing speeds + location dominates youth hitters safely without elbow torque.\n- **96-Hour Outside Pitch Check**: Always ask parents before games if a child pitched in PE, backyard, or an outside select game within the past 4 days."
  },
  "B1-S8": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.2 GameChanger Single Source of Truth & RSVP Workflow",
    "tags": [
      "gamechanger",
      "rsvp",
      "scorekeeping",
      "lineup",
      "communication"
    ],
    "content": "### Running Frictionless Team Logistics in GameChanger\nTreat **GameChanger** as your team's operational cockpit so nothing gets lost in buried group texts:\n1. **72-Hour RSVP Discipline**: Train families in Week 1 to tap **Going / Not Going** at least 48–72 hours before every game and practice. Knowing you have 10 vs. 12 players *the night before* lets you build a balanced **6-Inning Fair-Rotation Sheet** at your kitchen table instead of panicking 6 minutes before first pitch.\n2. **Pre-Game Lineup Setup (\"Bat All Players\")**: Enter your CBO batting order in GameChanger **and remove absent players before Pitch 1** (leaving an absent child in an active GC lineup breaks pitch/AB tracking).\n3. **Appoint Dedicated Game-Day Roles**: Never try to manage 3rd base *and* tap GameChanger on your phone! Assign **1 Official Scorekeeper** (if Home) and **1 Pitch-Count / Catcher-Inning Spotter** so you keep 100% of your eyes on the kids."
  },
  "B1-S9": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.3 25-Min Grass-Only Game Countdown & Dugout Architecture",
    "tags": [
      "pre-game",
      "warmup",
      "countdown",
      "dugout",
      "on-deck",
      "rule 1.08"
    ],
    "content": "### Winning Pre-Game Without Touching Infield Dirt\nMost youth complexes have back-to-back games with zero pre-game infield access. Run this crisp **25-minute outfield-grass routine** so your team steps to the plate sharp and calm:\n\n- **T-30 to T-22 (8 Mins — Dynamic Stretch)**: Jog to CF pole & back, High Knees, Butt Kicks, Carioca, Arm Circles.\n- **T-22 to T-14 (8 Mins — Structured Partner Throw + Starter Bullpen)**: Pairs throw crisp chest-high progression (`30ft -> 45ft -> 60ft`). Starting pitcher + starting catcher peel off at `T-18` for their **15-pitch capped bullpen**.\n- **T-14 to T-06 (8 Mins — Two-Line Micro-Reps)**:\n  - *Line A*: Heavy-balls / wiffle mini-balls front-toss with a broomstick or game bat (safe grass spacing!).\n  - *Line B*: Rapid barehand/glove short-hop knelt flips (15 seconds per player).\n- **T-05 (Plate Meeting & Dugout Lock)**: Head Coach heads to Home Plate with 3 copies of the lineup card (Umpire, Opposing Book, Own Fence).\n\n### Safe, Self-Running Dugout Architecture\n1. **Bench Seating in Batting Order**: Seat players down the bench from `#1` (nearest field gate) to `#12` (far end). Kids instantly know who bats next without shouting *\"Who's up?!\"*\n2. **Strict LLI Rule 1.08 Note 1 Enforcement (ZERO Bats in Dugout)**: Rack all bats outside/in the bat rack. In Majors and below, **there is NO on-deck batter**—only the current batter stepping to the plate holds a bat!\n3. **2-Out Speed-Up Catcher Rule**: If your catcher is on base with **2 outs**, use a **Courtesy Runner (last recorded out, `Rule 7.14(b)`)** where adopted so your catcher puts shin guards on immediately and the next half-inning starts within 60 seconds!"
  },
  "B1-S10": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.4 Coach–Umpire Respect & Top 8 Rule Myths Debunked",
    "tags": [
      "rule myths",
      "umpire respect",
      "rule 9.02",
      "tie goes to runner",
      "must slide",
      "hands part of bat"
    ],
    "content": "### Eliminating Embarrassing Rulebook Myths\nNothing undermines a manager's credibility faster than charging out of the dugout to argue a playground myth that doesn't exist in the **Official Little League Rulebook**. Memorize these **8 verified truths**:\n\n| Common Dugout Myth | Official Little League Rulebook Reality |\n| :--- | :--- |\n| **1. \"Hands are part of the bat!\"** | **FALSE (`Rule 2.00 Person / 6.05(f)`)**. Hands are part of the *batter's body*. Pitch hits hand while swinging = **Dead Ball Strike** (Strike 3 = Out!). Pitch hits hand while *not* swinging out of zone = **Hit By Pitch**! |\n| **2. \"Runner MUST slide at home!\"** | **FALSE (`Rule 7.08(a)(3)`)**. There is **no \"must slide\" rule**! When a fielder *has the ball in hand waiting to make a tag*, the runner must **slide OR attempt to get around** the fielder. No ball = defensive obstruction (`7.06`)! |\n| **3. \"Tie goes to the runner!\"** | **FALSE (`Rule 6.05(j) / 7.08(e)`)**. There are no ties in rulebook physics—either the ball beat the runner or the runner beat the ball. |\n| **4. \"Head-first dive back to 1B is out!\"** | **FALSE (`Rule 7.08(a)(4)`)**. In Majors & below, head-first slides are illegal **only while advancing**. Diving head-first **back** to a bag is **100% legal** *(and all head-first slides are legal in 50/70, Juniors & Seniors)*! |\n| **5. \"Turning left after 1B puts you in play!\"** | **FALSE (`Rule 7.08(c) & (j)`)**. Overrunning 1B and turning toward fair territory does **not** put BR in jeopardy unless they make an **actual move/feint toward 2B**. |\n| **6. \"Bounced pitch can't be Hit By Pitch!\"** | **FALSE (`Rule 6.08(b) A.R.`)**. A pitched ball that bounces in the dirt and hits the batter (who didn't swing and tried to avoid) **IS a legal Hit By Pitch**! |\n| **7. \"Caught foul pop = Foul Tip!\"** | **FALSE (`Rule 2.00 Foul Tip`)**. A Foul Tip goes *sharp and direct from bat to catcher's mitt* (live ball, strike). Any pop-up with perceptible arc caught by C is a **caught Foul Fly = Batter OUT**! |\n| **8. \"Infield Fly applies to line drives!\"** | **FALSE (`Rule 2.00 Infield Fly`)**. Explicitly excludes **line drives and bunts**, requires `< 2` outs with `R1+R2` or `Loaded`, and the ball stays **LIVE**! |\n\n### The Golden Rule for Rule Questions (`LLI Rule 9.02`)\nStep out, ask calmly for ***\"Time\"***, wait for the umpire to raise both hands, walk out **alone (Head Coach only)**, and ask: *\"Blue, help me understand how you ruled on that obstruction/tag?\"* Listen, say thank you, and return to your dugout."
  },
  "B1-S11": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.5 The 6-Inning Fair-Rotation & Rolling CBO System",
    "tags": [
      "rotation",
      "lineup",
      "fair play",
      "mandatory play",
      "cbo",
      "right field"
    ],
    "content": "### Ending \"Right Field Prison\" & Accidental Mandatory-Play Violations\nUnder **LLI Regulation IV(i)** and **Continuous Batting Order (`Rule 4.04`)**, every rostered player present must bat continuously and play **at least 6 defensive outs**. Go further with these **4 Fair-Rotation Guardrails** (and print **[Coach's Game-Day Sheet](guides/html/coach-gameday-sheet.html)** for your clipboard!):\n\n1. **Zero Back-to-Back Bench Innings**: Nobody sits two innings in a row, and **nobody sits a 2nd inning until every healthy teammate has sat once**.\n2. **Infield-by-Inning-4 Rule**: Every player logs $ge 1$ infield inning (`P, C, 2B, 3B, SS`, or `1B` if catch-tested) within the first 4 innings.\n3. **2-Inning Outfield Cap**: No player spends more than 2 consecutive innings in `LF/CF/RF`.\n4. **Rolling CBO Lineup (AA / AAA / Minors)**: In Game 1 bat `#1–#12`; if `#9` made the final out of Game 1, **`#10` bats leadoff in Game 2**! Over a 14-game spring, every child gets identical plate appearances.\n\n### Turnkey 12-Player, 6-Inning Balanced Template (Everyone Plays 4.5 Innings / 27–36 Spots!)\n| Slot | Inning 1 | Inning 2 | Inning 3 | Inning 4 | Inning 5 | Inning 6 | Bench Count |\n| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n| **P1–P3** | `P / C / 1B` | `LF / CF / RF` | **BENCH** | `2B / SS / 3B` | `P / C / 1B` | **BENCH** (1–2) | 1–2 inn. |\n| **P4–P6** | `2B / SS / 3B` | **BENCH** | `P / C / 1B` | `LF / CF / RF` | **BENCH** | `2B / SS / 3B` | 1–2 inn. |\n| **P7–P9** | `LF / CF / RF` | `2B / SS / 3B` | `LF / CF / RF` | **BENCH** | `2B / SS / 3B` | `P / C / 1B` | 1 inn. |\n| **P10–P12** | **BENCH** | `P / C / 1B` | `2B / SS / 3B` | `P / C / 1B` | `LF / CF / RF` | `LF / CF / RF` | 1 inn. |\n*(With **11 players**, only 2 sit per inning [everyone plays 5 innings!]; with **10 players**, only 1 sits per inning [5+ innings each!]).*"
  },
  "B1-S12": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.6 Division Progression: Pitching & Baserunning Pathways",
    "tags": [
      "pathways",
      "progression",
      "pitching",
      "baserunning",
      "stealing",
      "aa",
      "aaa",
      "minors",
      "majors",
      "50/70",
      "juniors"
    ],
    "content": "### Multi-Year Player Development Roadmap\nPitching and baserunning are **skills taught to the whole roster**, not private clubs reserved for two early-maturing kids.\n\n### 1. The Pitcher Development Pathway (\"Walks Are Reps, Not Failures\")\n| Division | Core Goal | Practice Focus | In-Game Approach & Arm Limits |\n| :--- | :--- | :--- | :--- |\n| **AA (7–8)** | Love the mound & strike intent | Balance Point + Towel Whip | **Coach Rescue**: After 4 balls, offensive coach steps in to finish AB—eliminates walk marathons & keeps defense awake (Max 50p). |\n| **AAA (8–10)** | Complete full kid-pitch ABs | Repeatable release + 4-seam grip | **Full Kid Pitch (No Rescue)**: Pitchers learn composure through counts (50–75p limit). |\n| **Minors (9–11)** | Pitcher as **5th Infielder** | Full **PFP** + Changeup intro | Enforce strict Reg VI counts (75–85p), bunt/1B coverage, & 2-out catcher speed-up. |\n| **Majors (10–12)** | Command & speed changes | Fastball/Changeup tunneling + spots | Full LLI rules (85p max); pitch-calling rhythm & situational outs. |\n| **50/70 & Jr/Sr (13–16)** | **Hold runners & 90ft command** | **Slide-step stretch, inside move & balk control** | **95 pitches/day**; Ages 15–16 rest brackets (`30/45/60/75`); holding primary leadoffs! |\n\n### 2. The Baserunning & Stealing Pathway\n| Division | Core Goal | Practice Focus | In-Game Rules & Approach |\n| :--- | :--- | :--- | :--- |\n| **AA (7–8)** | Batted-ball instincts | Sprint through orange 1B + Banana turns | **No stealing**; aggressive advancement on cleanly hit balls. |\n| **AAA (8–10)** | Timed `Rule 7.13` reads | Secondary shuffle as ball reaches plate | **Two-Phase Option**: *1st Half* steal 2B/3B only (no stealing Home); *2nd Half* full stealing after ball reaches batter. |\n| **Minors (9–11)** | Dirt-ball reads | Reading downward pitch angle early | Unlimited stealing after ball reaches batter (`Rule 7.13`); 1st-and-3rd awareness. |\n| **Majors (10–12)** | High-IQ pressure | Delayed steals & 3B bounce-angle reads | Full 60ft pressure baserunning; 2-out P/C courtesy runners (`Rule 7.14(b)`). |\n| **50/70 & Jr/Sr (13–16)** | **Primary Leads (70/90ft)** | **3.5-step primary lead, dive-backs & walking leads** | **Primary leads legal before pitch!** Reading lefty vs. righty pitcher heels/shoulders. |"
  },
  "B1-S13": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.7 The 'Growth-First' End-of-Season Speech",
    "tags": [
      "closing speech",
      "end of season",
      "huddle",
      "retention",
      "culture"
    ],
    "content": "### Sealing Next Season's Registration in 3 Minutes\nThe final **3 minutes** of your season—held on the center-field grass with **players only** before parents join for photos and treats—cements how every child remembers this spring.\n\n### The 4-Part Center-Field Script\n1. **The Transformation**: *\"Look at the teammates to your left and right. Think back to our very first practice in the cold wind and look at the ballplayers sitting here today. You built this together.\"*\n2. **Grit Over Scoreboard**: *\"Baseball is the hardest game on earth, and I am proud of how you responded after tough hops and tough strikeouts using our 10-Second Rule.\"*\n3. **12 Specific Micro-Wins**: Prepared on an index card in your pocket, name **one specific, genuine moment of growth for every single child** (*\"Maya, the way you blocked three balls in the dirt Tuesday; Leo, turning your first unassisted force at 2B...\"*).\n4. **The Send-Off**: *\"Keep throwing in the yard this summer. You will always be a [Team Name], and I can't wait to see every one of you back on these fields next spring!\"*"
  },
  "B1-S14": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.8 The All-Star Tournament Excellence Addendum",
    "tags": [
      "all-stars",
      "tournament",
      "cbo",
      "scrimmage gauntlet",
      "affidavit",
      "ejection"
    ],
    "content": "### Shifting from Spring Development to District Tournament Precision\nCoaching an International Tournament (All-Star) team is a privilege carrying heightened community scrutiny and strict **Official LLI Tournament Rules**.\n\n### The Four Tournament Pillars\n1. **Upfront Family Commitment Transparency**: At the All-Star Parent & Player Meeting, share the practice/tournament calendar clearly so families disclose conflicts *before* Tournament Affidavit certification. *(Constitutional Note: Once certified on an LLI Tournament Affidavit, a manager **cannot** unilaterally cut a player—any roster action requires League President, Player Agent, AND District Administrator approval).*\n2. **Mandatory Tournament CBO Power (`LLI Tournament Rule 9`)**: Every player on the roster bats in a **Continuous Batting Order** (and plays defensively per Tournament Mandatory Play rules). Your #10, #11, and #12 hitters win tight District games—coach them as elite table-setters, and utilize **2-out Courtesy Runners for Pitcher and/or Catcher (`Rule 7.14(b)` — must use most recent out[s])**.\n3. **Tournament Bench & Bullpen Discipline**:\n   - **Zero Tantrums**: Throwing helmets or bats results in immediate benching by the coaching staff.\n   - **NO Adult Pitcher Warmups (`Tournament Rule 3(f)`)**: Unlike regular season, **managers and coaches are STRICTLY FORBIDDEN from warming up pitchers** in All-Stars! Always keep an equipped player (helmet + **dangling throat guard**, `Rule 1.17`) ready for bullpen and between-inning warmups.\n4. **Higher-Standard Coach Conduct (`Tournament Rule 4.07`)**: Any ejection carries an automatic **next-physically-played-game suspension** (with potential full-tournament removal by the LLI Tournament Committee in Williamsport or the local Board of Directors).\n\n### The 3-Phase All-Star Prep Schedule\n- **Phase 1 — Install Systems (First ~5 Practices)**: Bunt wheel plays, 1st-and-3rd cuts, relay tandem lines, and situational signs.\n- **Phase 2 — The Scrimmage Gauntlet (Next 7–10 Days)**: Scrimmage neighboring District charters frequently—testing defensive combinations and high-heartbeat innings rather than hoarding one pitcher to \"win\" a practice game.\n- **Phase 3 — Taper & Polish (Final 2–3 Practices)**: Crisp 75-minute high-energy fungo, BP, and arm-freshness reset before Game 1."
  },
  "B1-S15": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "02. Game Day, Lineups & Pathways",
    "title": "2.9 Coach's Essential Gear Bag & Baseball Glossary",
    "tags": [
      "gear checklist",
      "equipment",
      "glossary",
      "terms",
      "fungo",
      "first aid"
    ],
    "content": "### The Prepared Coach's Trunk Checklist\n- **Mandatory Safety & Game Bag**: Stocked **First-Aid Kit** + instant cold packs (verify field AED location!), full **Team Catcher's Gear** (NOCSAE helmet **with attached dangling throat guard**, chest protector, shin guards), 1 dozen game balls, clipboard with **[Coach's Game-Day Sheet](guides/html/coach-gameday-sheet.html)**, and lineup cards.\n- **Station Efficiency Kit**: 1–2 buckets of practice balls + 6–8 tennis/foam squish balls, **2 Batting Tees** + **1–2 Pop-Up Hitting Nets**, 12 flat poly cones (*Field Hack: no cones? Use spare gloves, helmets, or water bottles!*), 24\" hand towel (Towel Drill), and 50ft clothesline rope (String Cutoff Drill).\n- **Nice-to-Have**: Wood fungo bat, protective L-screen for live BP, and heavy/mini hitting balls.\n\n### Quick Volunteer Baseball Glossary\n- **The Battery**: The Pitcher (`#1`) and Catcher (`#2`) working as a unit.\n- **CBO (Continuous Batting Order)**: `LLI Rule 4.04` lineup where all present players bat 1..N continuously with free defensive swaps.\n- **Five-Hole**: The gap between a fielder's or catcher's legs.\n- **Fungo**: A lightweight, long-barreled bat coaches use to toss-and-hit accurate grounders and fly balls.\n- **Long Hop**: A throw intentionally bounced 12–15 ft *in front* of the target base so it rises cleanly to chest height (vs. a nasty \"short hop\" right at the cleats).\n- **PFP (Pitcher's Fielding Practice)**: Drills training pitchers as the \"5th infielder\" on comebackers, bunts, and covering 1B.\n- **The Slot**: For hitters, keeping hands connected inside the ball; for plate umpires, the viewing window between batter and catcher."
  },
  "B2-S1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "03. Practice Plans & Warm-Up",
    "title": "3.1 The 15-Minute Dynamic Warm-Up & Throwing Progression",
    "tags": [
      "warmup",
      "dynamic stretching",
      "throwing progression",
      "injury prevention",
      "carioca"
    ],
    "content": "### Preparing Youth Bodies for Explosive Movement\nStatic toe-touching on cold muscles reduces power and wastes time. Start **every** practice and game with this exact **15-minute routine** so players build blood flow, hip mobility, and throwing mechanics simultaneously.\n\n### Part A: Dynamic Movement Lines (6 Minutes — Two Foul-Line Columns, 60ft Out & Back)\n1. ** Jog & Controlled Skip**: 1 easy foul-pole jog, then high skips swinging arms loose.\n2. **High Knees (60ft Out) &rarr; Butt Kicks (60ft Back)**: Rapid posture-tall foot strikes.\n3. **Carioca / Grapevine (60ft Out & Back)**: Swivel hips cleanly while keeping shoulders square.\n4. **Walking Lunges w/ Torso Twist + Frankenstein Leg Swings**: 8 steps each leg to open hips and thoracic spine.\n5. **Arm Circles**: 10 small forward, 10 large forward, 10 backward.\n\n### Part B: Structured Throwing Progression (9 Minutes — Pairs Parallel to Foul Line!)\n> [!CAUTION]\n> **Field Spacing Rule:** Always align throwing pairs **parallel** (all balls traveling the same direction, e.g., foul line toward CF)—never criss-crossing throws!\n1. **One-Knee Wrist/Elbow Flips (`12ft`, 8 reps)**: Isolate clean 4-seam backspin snap.\n2. **Standing T-Pose / Power Position (`25ft`, 10 reps)**: Point glove/front shoulder at partner—**Cue: `\"Show them your chest/back number, step & fire!\"`**\n3. **Shuffle-Step Rhythm Throws (`45–60ft`, 12 reps)**: Catch with two hands, quick Right-Left crow-hop/shuffle, hit partner's chest (\"Four-seam chest!\").\n4. **Age-Appropriate Long Toss & Quick-Hands Finish (`2 mins`)**: Stretch out 10–15ft comfortably (arc, never strain), walk back to `40ft` for 5 crisp quick-transfer throws."
  },
  "B2-S2-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "03. Practice Plans & Warm-Up",
    "title": "3.2 Plan A: Full-Field Split-Squad Practice (120 Mins)",
    "tags": [
      "practice plan",
      "full field",
      "split squad",
      "120 minutes",
      "stations"
    ],
    "content": "### Maximizing Touches with Full Dirt & Grass Access\n**Goal**: Zero lines longer than 3 players by dividing your roster and staff into simultaneous **Infield/Battery** and **Outfield/Hitting** zones.\n\n### Minute-by-Minute Master Clock (2:00)\n- **`0:00 – 0:15` (15m) — Dynamic Warm-Up & Throwing (`3.1`)**: Full-team movement + parallel throwing progression. *(Water break: 60 seconds!)*\n- **`0:15 – 0:55` (40m) — Split-Squad Skill Circuit (20m per Zone, 1 Swap)**:\n  - **Zone A (Infield & Battery)**: Pitchers/Catchers run Balance Point + PFP (`6.1, 6.3`) for 10m while Infielders run Short Fungo / 4-Corner Flip (`5.2, 5.3`), then unite for Everyday Infield (`5.6`).\n  - **Zone B (Outfield & Hitting Nets)**: 3 hitters rotate Tee -> Soft Toss -> On-Deck Shag (`6.6, 6.7`) while 3 outfielders run Outfield Star & Gap Calls (`5.7, 5.8`); swap at 10m.\n- **`0:55 – 1:10` (15m) — Team Defense Install**: Pick **one** team system per practice: String Drill Cutoffs (`6.9`), Continuous Rundown (`5.4`), or Bunt Priority (`6.10`).\n- **`1:10 – 1:45` (35m) — Situational Live Scrimmage (`6.8`)**: Coach-pitch (or controlled kid-pitch w/ 1-1 count); pause for instant 20-second \"do-overs.\"\n- **`1:45 – 2:00` (15m) — Competitive Finisher**: Competitive Cauldron (`6.12`) or Base-Relay Race + 90-second shout-outs."
  },
  "B2-S2-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "03. Practice Plans & Warm-Up",
    "title": "3.3 Plan B: Wet-Dirt / Outfield-Grass Practice (120 Mins)",
    "tags": [
      "practice plan",
      "wet field",
      "yellow status",
      "grass only",
      "rain"
    ],
    "content": "### Turning \"Yellow Field Status\" Into a Championship Edge\nWhen league field status is **🟡 YELLOW (Stay Off Infield Dirt)**, never cancel practice! Outfield tracking, sliding confidence, hitting mechanics, and pitching balance require **zero** dirt—and staying off soft clay prevents ankle-rolling ruts.\n\n### Minute-by-Minute Grass Clock (2:00)\n- **`0:00 – 0:15` (15m) — Dynamic Warm-Up & Long Toss (`3.1`)**: Run along the outfield warning track/grass perimeter.\n- **`0:15 – 1:00` (45m) — 3-Station Outfield & Baserunning Rotation (15m x 3)**:\n  - *Station 1 (Left Field)*: **Outfield Star & Gap Communication (`5.7, 5.8`)**.\n  - *Station 2 (Center Field)*: **Timed `Rule 7.13` Secondary Shuffle & Steal Break (`5.9`)** using throw-down rubber bases at 60ft.\n  - *Station 3 (Right Field)*: **Cardboard / Wet-Grass Figure-4 Sliding Progression (`5.10`)**.\n- **`1:00 – 1:45` (45m) — Hitting & Battery Grass Circuit (22m x 2)**:\n  - *Group A*: **5 & 5 Tee + Soft-Toss Net Station (`6.7`)** + Heavy-Ball Front Toss.\n  - *Group B*: **Balance Point + Towel Drill (`6.1, 6.2`)** & **Tennis-Ball Catcher Blocking (`6.4`, helmet + dangling throat guard on!)** on flat turf.\n- **`1:45 – 2:00` (15m) — Outfield Tandem Cutoff Races & Wrap-Up**."
  },
  "B2-S2-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "03. Practice Plans & Warm-Up",
    "title": "3.4 Plan C: 90-Minute Indoor Cage / Gym Session",
    "tags": [
      "practice plan",
      "indoor",
      "batting cage",
      "rainout",
      "90 minutes",
      "insurance"
    ],
    "content": "### Zero-Waste Indoor Turf & Batting-Cage Efficiency\nIndoor cage rentals move fast. Warm up in the lobby/hallway **before** your paid clock starts so every single minute of paid turf time is spent on high-rep ball contact!\n\n> [!IMPORTANT]\n> **League Financial & Insurance Compliance (`LLI Reg XIII`):** Never run informal cash \"slush funds\" or sign facility waivers in the league's name without approval! Coordinate indoor rentals through the **{{ league_name }} Treasurer and Safety Officer** so third-party facility Certificates of Insurance (COI) and cost-sharing policies comply with Little League Charter standards.\n\n### Pre-Rental + Full 90-Minute Paid Clock\n- **`-0:15 – 0:00` (Lobby / Covered Breezeway — Pre-Clock)**: Dynamic stretch, arm circles, and dry **Shadow Balance-Point holds (`6.1`)** so players walk into the cage 100% warm at `:00`!\n- **`0:00 – 0:45` (45m Paid — Divider Open / 3 Micro-Stations, 15m x 3)**:\n  - *Zone 1 (Turf Strip)*: **Rapid-Fire Kneeling Short Fungo / Tennis-Ball Wall Picks (`5.3`)** — pure soft hands, zero long throws.\n  - *Zone 2 (Tee & Connection Net)*: **Core 5 Swing + Connection-Ball Tee Work (`6.6, 6.7`)**.\n  - *Zone 3 (Angled Toss Net)*: **45° Coach Soft-Toss / Colored-Ball Call-Out**.\n- **`0:45 – 1:25` (40m Paid — Dividers Closed: Live Tunnels & Bullpen)**:\n  - *Tunnel 1*: Coach L-Screen Front Toss (situational hit-to-opposite-gap rounds).\n  - *Tunnel 2 / Bullpen Lane*: Pitchers throw **capped 15-pitch bullpens** to geared catchers (**`Rule 1.17` mask + dangling throat guard + cup**) while waiting hitters stand in helmets **tracking pitch release** (never standing idle!).\n- **`1:25 – 1:30` (5m Paid — Ball Sweep & 10-Second Rule Chalk Talk (`6.11`))**: Clean every ball in 90 seconds; leave the facility cleaner than you found it."
  },
  "DRILL-L1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "04. Age-Tier Foundations (Levels 1–4)",
    "title": "4.1 Level 1 Foundations: Tee-Ball & Intro (Ages 4–6)",
    "tags": [
      "level 1",
      "tee-ball",
      "intro",
      "4-6",
      "ready rock",
      "crocodile",
      "safety base"
    ],
    "content": "### Organized Play, Spatial Joy & 60-Second Talk Caps\nAt ages 4–6, attention spans last **45–60 seconds**. Keep groups to 3 players per adult helper, use soft/foam squish balls to prevent ball fear, and turn every fundamental into an imaginative game!\n\n### The 5 Essential Level 1 Stations\n1. **Infield Ready Stance — \"The Gorilla Ready Rock\"**:\n   - *Execution*: Kids jog in place; coach shouts `\"READY ROCK!\"` Players hop into wide feet with both hands out front like a friendly gorilla.\n   - *Standard*: Hands visible out front—never resting on knees!\n2. **Two-Hand Grounders — \"Crocodile Chomp\"**:\n   - *Execution*: Roll foam/tennis balls from 10ft. Glove is the bottom jaw on the dirt; bare throwing hand hovers on top and **chomps** shut as the ball enters!\n   - *Cue*: `\"Nose over toes—don't let it sneak under your belly!\"`\n3. **Catching High Tosses — \"Thumbs Together, Look at the Sky\"**:\n   - *Execution*: Gentle 6ft underhand foam-ball tosses. Teach fingers pointing **up** (thumbs together) above chest height rather than basket-catching at the waist.\n4. **Baserunning — \"Sprint Through the Orange Bag\"**:\n   - *Execution*: Hit off the tee, **set the bat down on the mat** (never throw it!), and sprint full speed *through* the **orange safety half of 1st Base (`Rule 7.15`)**, peeling right toward foul grass.\n   - *Coaching Habit Note*: Turning right toward the foul fence builds tidy spatial habits *(note: under `LLI Rule 7.08(c)/(j)`, turning left does NOT put a runner out unless they make an actual attempt toward 2B!)*.\n5. **Throwing — \"Starfish / T-Pose Step & Fire\"**:\n   - *Execution*: Stand sideways to a big bucket/net target, arms in a `T` pointing glove at target, step and throw."
  },
  "DRILL-L2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "04. Age-Tier Foundations (Levels 1–4)",
    "title": "4.2 Level 2 Building Blocks: Coach / Machine Pitch (Ages 6–8)",
    "tags": [
      "level 2",
      "coach pitch",
      "machine pitch",
      "aa",
      "one knee",
      "triangle",
      "banana route"
    ],
    "content": "### Moving Pitches, Flat Trajectories & Next-Play Habits\nPlayers are now tracking moving baseballs. How the coach delivers pitches makes or breaks a 7-year-old's swing!\n\n### The Golden Rule of Coach Pitch: Throw From ONE KNEE at 30–35 Feet!\n> [!TIP]\n> **Why Standing Coach-Pitch Ruins Swings:** A 6-foot adult throwing downward from 42ft creates a steep rainbow arc that teaches kids to uppercut/golf! Drop to **one knee at 30–35 feet** so your hand releases on the exact flat eye-level plane of an 8-year-old pitcher, cap at **5–6 crisp strikes per AB**, and keep **zero children standing behind the coach pitcher**!\n\n### The 5 Essential Level 2 Drills\n1. **Infield — \"Cone Triangle Rhythm\"**: Two cones for feet, one cone 18\" out front for the glove tip. Rhythm: `\"Right-Left-Field — Right-Left-Throw!\"`\n2. **Outfield — \"Point & Drop-Step\"**: Coach points left or right and yells `\"BACK!\"` Player opens hips to that side and runs forward to the spot—**zero heel-backpedaling**.\n3. **Baserunning — \"The Banana Turn at 1st\"**: On clean hits past the infield, bow out 3 steps into foul grass 15ft before 1B (*\"follow the banana\"*), touch the inside corner of white 1B, and peek right to read the ball before committing or retreating.\n4. **Throwing — \"One-Knee Power Position\"**: Throwing elbow at shoulder height (90° `L`), pull the front glove elbow cleanly into the ribs as the chest rotates.\n5. **Hitting — \"Load, Stride & Freeze Finish\"**: Off tee + one-knee front toss; hold balanced 2-second finish checking **still head** and **driven back knee**."
  },
  "DRILL-L3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "04. Age-Tier Foundations (Levels 1–4)",
    "title": "4.3 Level 3 Transition: Kid-Pitch AAA & Minors (Ages 8–10)",
    "tags": [
      "level 3",
      "kid pitch",
      "aaa",
      "minors",
      "secondary read",
      "rule 7.13",
      "communication"
    ],
    "content": "### Game Speed, Position Craft & Rule 7.13 Reads\nIn AAA and Minors, walks, passed balls, and outfield gaps enter the game. Build athletic decision-makers across the whole roster:\n\n### The 5 Essential Level 3 Drills\n1. **Infield Range — \"Lateral Crossover First Step\"**: Coach rolls balls 10ft left/right. First move MUST be an explosive **crossover step** (crossing trail foot over lead foot), staying low through the hop.\n2. **Outfield Priority — \"Mine! x3 & Peel Backup\"**: Toss fly balls between two fielders. Calling player shouts **`\"BALL! BALL! BALL!\"`**; partner replies **`\"TAKE IT!\"`** and immediately circles 15ft *behind* their teammate to back up any bobble.\n3. **60ft Baserunning — \"Rule 7.13 Secondary & Dirt-Ball Read\"**:\n   - *Rule Standard*: Left foot stays on 1B until the pitch **reaches the batter (`LLI Rule 7.13`)**—zero early leadoffs!\n   - *Execution*: Time two explosive lateral shuffles so the runner lands balanced right at the plate zone, reading **downward trajectory**: ball in dirt = burst to 2B; clean catch = sharp sprint return to 1B!\n4. **Pitching Direction — \"Chalk-Line Stride Beam\"**: Draw a straight chalk line from pivot instep to home plate. Lift tall, stride straight down the line, finish with chest over firm front knee. *(Count full-effort practice throws toward weekly arm load!)*\n5. **Catching — \"Geared Dirt-Ball Wall\"**: Full catcher gear (**mask + dangling throat guard + cup, `Rule 1.17`**). Coach tosses controlled short bounces from 18ft; catcher seals 5-hole with glove first, chin tucked, shoulders rounded over the ball."
  },
  "DRILL-L4": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "04. Age-Tier Foundations (Levels 1–4)",
    "title": "4.4 Level 4 Advanced: Majors & 50/70–Seniors (Ages 11–16)",
    "tags": [
      "level 4",
      "majors",
      "50/70",
      "juniors",
      "seniors",
      "double play",
      "wheel play",
      "primary lead"
    ],
    "content": "### Championship Precision, Team Rotations & 70/90ft Transition\nAt Majors and upper divisions, games hinge on pre-pitch anticipation, crisp relay geometry, and situational execution.\n\n### The 5 Essential Level 4 Drills\n1. **Middle Infield — \"Double Play Feeds & Footwork\"**:\n   - *Goal*: Turn a **zero-out or one-out** baserunner into a rally-killing double play!\n   - *Standard*: Inside `10–12ft` = crisp **underhand flip** showing the ball (clear your glove hand!). Outside `12ft` = firm **chest-high 4-seam dart** over the bag.\n2. **Outfield Arm — \"Fence-to-Cutoff One-Hop Rope\"**: Eliminate slow rainbow throws! Aim head-high through the cutoff man's chest or skip a crisp **long hop** 15ft in front of 2B/3B/Home.\n3. **Scoring IQ — \"3rd-Base Downward-Angle Freeze\"**: At 3B on a 60ft diamond, wait until ball reaches batter (`Rule 7.13`), take aggressive secondary shuffle in **foul territory** (so a fair batted ball can't hit you for `Rule 7.08(f)` interference!), freeze on line drives, break on downward grounders/wild bounces.\n4. **Team Defense — \"The Wheel Bunt Rotation (R1 & R2)\"**: Corners (`1B/3B`) + `P` crash bunts while `SS` rotates to cover **3B** (or **2B**) and `2B` covers **1B** on Catcher's loud base call!\n5. **Mental Pre-Pitch — \"Point Your Play!\"**: Before every live BP pitch, coach shouts outs/runners; all 9 defenders physically point to their primary base + backup spot.\n\n> [!NOTE]\n> **50/70 Intermediate & 90ft Juniors/Seniors Expansion (Ages 13–16):** Add a 10-minute **Primary Lead & Pickoff Progression** every practice: **(a)** 3.5-step balanced primary lead (right foot -> left -> shuffle, eyes on pitcher's heels/front shoulder), **(b)** head-first dive-back to back corner of 1B *(legal at all levels when returning; head-first advancing also legal in 50/70+ per `Rule 7.08(a)(4)`)*, and **(c)** pitcher **slide-step (<1.35s)** + legal step-off vs. inside-move balk rules (`Rule 8.05`)."
  },
  "B2-S3-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.1 Momentum Fielding (The Cone Triangle)",
    "tags": [
      "infield",
      "ground balls",
      "momentum",
      "footwork",
      "triangle",
      "alligator hands"
    ],
    "content": "### Attacking the Hop Instead of Letting the Hop Play You\n**The Goal**: Train infielders to create smooth, right-left footwork and forward momentum through ground balls toward 1st Base.\n\n<div style=\"display:flex;justify-content:center;margin:16px 0;\">\n<svg viewBox=\"0 0 180 90\" width=\"240\" height=\"120\" role=\"img\" aria-label=\"Cone Triangle Fielding Footwork Diagram\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;\">\n  <polygon points=\"55,68 105,68 80,26\" fill=\"rgba(30,64,175,0.08)\" stroke=\"#1e40af\" stroke-dasharray=\"3 2\" stroke-width=\"1.2\"/>\n  <circle cx=\"55\" cy=\"68\" r=\"5\" fill=\"#ea580c\"/><text x=\"55\" y=\"82\" font-size=\"8\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"middle\">L Foot</text>\n  <circle cx=\"105\" cy=\"68\" r=\"5\" fill=\"#ea580c\"/><text x=\"105\" y=\"82\" font-size=\"8\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"middle\">R Foot</text>\n  <circle cx=\"80\" cy=\"26\" r=\"5.5\" fill=\"#16a34a\"/><text x=\"80\" y=\"16\" font-size=\"8\" font-weight=\"800\" fill=\"#166534\" text-anchor=\"middle\">Glove Out Front</text>\n  <line x1=\"112\" y1=\"48\" x2=\"156\" y2=\"48\" stroke=\"#1e40af\" stroke-width=\"2\"/>\n  <polygon points=\"154,43.5 162,48 154,52.5\" fill=\"#1e40af\"/>\n  <text x=\"136\" y=\"42\" font-size=\"7.5\" font-weight=\"700\" fill=\"#1e40af\" text-anchor=\"middle\">Momentum &rarr; 1B</text>\n</svg>\n</div>\n\n### Execution\n- **Setup**: Set 3 cones in an equilateral triangle (2 base cones shoulder-width apart for feet; 1 apex cone 18–24\" out front). Player starts 8ft behind the triangle.\n- **Action**: Coach rolls a firm grounder. Player approaches slightly to the right of the ball (\"banana angle\"), plants **Right-Left** at the base cones, fields the ball **out at the front cone** with two hands, and shuffles **Right-Left** toward 1st Base.\n- **Mechanical Cues**: **`\"Right-Left-Field, Right-Left-Throw!\"`** and **`\"Glove out front, butt down, flat back!\"`**\n- **AA / AAA Modification**: Use tennis/foam balls with no throw—make it a game to see who keeps their eyes closest behind the glove!\n\n### The Coaching Why\nFlat-footed infielders field balls deep between their ankles where bad hops eat them up. Attacking out front lets the athlete catch either the clean long hop or clean short hop while carrying leg power directly into the throw."
  },
  "B2-S3-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.2 4-Corner Infield Flip Drill",
    "tags": [
      "infield",
      "double play",
      "underhand flip",
      "soft hands",
      "transfers"
    ],
    "content": "### Building Rapid Transfers & Double-Play Touch\n**The Goal**: Develop soft hands, instant glove-to-hand transfers, and accurate underhand feeds on the move.\n\n### Execution (2-Round Progression)\n- **Setup**: Place 4 cones in a square with 1–2 players per cone. Start with 1 ball (advance to 2 balls opposite each other for Majors/Jr/Sr!).\n- **Round 1 — Touch & Arc (`10–12ft` Short Square)**: Receive with two hands, separate ball from glove immediately, present the ball clearly out front, and **pendulum-flip** chest-high to the next corner—**following your flip** to take their spot.\n- **Round 2 — Double-Play Speed (`18–20ft` Large Square)**: Firm, flat underhand dart flip (or sidearm dart feed) simulating an SS-to-2B force turn.\n\n### Key Mechanical Checkpoints\n1. **Clear the Glove Hand**: Pull your glove back out of the partner's sightline so they see the white baseball cleanly the entire way!\n2. **Stiff Wrist, Pendulum Shoulder**: Swing from the shoulder like tossing a horseshoe—never flick your wrist upward (which pops the ball into the clouds).\n3. **Cue**: **`\"Show the ball, flip with your legs, follow your throw!\"`**\n\n### The Coaching Why\nGames are lost at 2nd base when fielders wind up from 8 feet away and rocket an uncatchable fastball at a teammate's face. High-rep square flips lock in automatic touch."
  },
  "B2-S3-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.3 Rapid-Fire Short Fungo (Ball-Bucket Circuit)",
    "tags": [
      "infield",
      "short fungo",
      "soft hands",
      "reps",
      "hand-eye"
    ],
    "content": "### 25 Ground Balls in 60 Seconds (Zero Arm Wear)\n**The Goal**: Isolate pure glove presentation and hop-reading at 5x normal practice density without taxing throwing arms.\n\n### Execution\n- **Setup**: Split into two micro-lines (1B dirt & 3B dirt). Coach/helper kneels `15–18ft` out front with a bucket of 20–25 balls and an empty drop-bucket beside the active fielder.\n- **Phase A (The Rapid Round)**: Coach rolls or taps 12–15 rapid-fire grounders (center, forehand, backhand). Fielder works quick feet, fields cleanly, and drops each ball into the empty bucket—next ball is already on the way!\n- **Phase B (Active Shaggers)**: The 2 waiting players stand 12ft behind as live backup shaggers—any missed hop is corralled immediately so zero balls roll into the outfield. Swap buckets and rotate!\n\n### The Golden Rule\n**`\"See It All the Way Into the Leather!\"`** By removing the throw to 1st Base, players stop peeking up at a target early—eliminating the #1 cause of boot errors."
  },
  "B2-S3-4": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.4 Continuous Rundown ('The Pickle')",
    "tags": [
      "infield",
      "rundown",
      "pickle",
      "tag",
      "two throws"
    ],
    "content": "### Executing the Out in Two Throws or Fewer\n**The Goal**: Shrink the basepath aggressively and record the out **without** letting the runner advance to the lead bag (or obstructed-runner awards!).\n\n### Execution (The Dart & Lane Method)\n1. **Clear Throwing Lane**: Establish an inside or outside lane immediately—never chase directly behind the runner's back where your throw hits their helmet!\n2. **Sprint Full Speed With Ball High**: Hold the ball barehanded up by your ear (elbow 90°—**zero pump-fakes** that freeze your own receiver!). Sprint 100% at the runner to force full commitment toward the trailing base.\n3. **One Crisp Dart & Follow**: When your receiver steps *in front* of the bag calling **`\"BALL! BALL! BALL!\"`**, snap a chest-high dart throw and **peel off to replace the teammate you just threw to**!\n   - **Rulebook Safety (`LLI Rule 7.06(b)`)**: Fielders *without* the ball MUST stay completely clear of the runner's lane after releasing—standing in the path causes Type B/A Obstruction!\n4. **AA / AAA Regression (\"3-Player Pickle\")**: Start with just 2 fielders + 1 runner focusing solely on sprinting hard to force commitment and delivering **one** clean ahead-of-runner throw."
  },
  "B2-S3-5": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.5 First-and-Third Defensive Plays",
    "tags": [
      "infield",
      "first and third",
      "steal",
      "pump fake",
      "cutoff"
    ],
    "content": "### Shutting Down the Free-Run Double Steal\n**The Goal**: Defend runners on 1st & 3rd with pre-called discipline so you never throw the ball into center field while R3 jogs home.\n\n### Three Pre-Called Battery Options (Catcher Signals Before Pitch!)\n1. **Play 1 — The Hard Look & Pump Fake (Default Standard)**: Catcher receives pitch, snaps eyes to **freeze R3**, executes a hard footwork **pump fake toward 2B**, and fires to 3B if R3 got greedy off the bag!\n2. **Play 2 — The Shortstop Crash Cut**: Catcher fires a crisp chest-high line drive as `SS` (or `2B`) crashes 12ft *in front* of 2B inside the grass/dirt cut. If R3 breaks for Home, `SS` cuts and fires a strike to the plate; if R3 holds, `SS` lets it through (or tags R1)!\n3. **Play 3 — Pitcher Fake-Cut / Through to 2B**: Used with 2 outs when you trust your middle infielder's tag to end the inning before R3 crosses Home (`Timing Play — Rule 4.09(a)`!).\n\n### Division Calibration\n- **AA / Early AAA**: Focus on clean receiving and checking R3 back—don't overcomplicate!\n- **Minors / Majors / 50-70+**: Install Play 1 (Pump Fake) + Play 2 (Crash Cut) with verbal pre-pitch infield codes."
  },
  "B2-S3-6": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.6 The Everyday Infield Fungo (3-Round Progression)",
    "tags": [
      "infield",
      "fungo",
      "everyday",
      "double play",
      "slow roller"
    ],
    "content": "### Reading Live Hops Off the Bat Across the Full Diamond\n**The Goal**: Build game-speed rhythm, long-throw footwork, and infield communication in 12 crisp minutes.\n\n### Setup & \"Bucket Pace Rule\"\nPlace players at `3B, SS, 2B, 1B` + geared `C` at Home (with a spare ball bucket behind the plate). **Never stop the round to chase an overthrow**—coach immediately hits the next ball!\n\n### The 3-Round Sequence (5 Balls per Cycle: `3B -> SS -> 2B -> 1B -> C Bunt`)\n1. **Round 1 — \"Get One!\" (Standard Depth)**: Charge, read the big hop or short hop, set feet, hit `1B` chest-high (`1B` works stretch footwork *after* seeing throw location!).\n2. **Round 2 — \"Turn Two!\" (Double-Play Depth)**: `3B/SS/2B` feed `2B` -> pivot throw to `1B`; `1B` fires `3-6-3` inside feed to `SS` covering 2B (`P` sprints to cover 1B on balls to 1B's right!).\n3. **Round 3 — \"Do-or-Die Slow Roller!\"**: Charge aggressively off the grass, field off left/glove foot (or barehand stationary), throw accurately on the run."
  },
  "B2-S4-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.7 Outfield Star Drill (5-Angle Tracking)",
    "tags": [
      "outfield",
      "fly balls",
      "tracking",
      "drop step",
      "star drill"
    ],
    "content": "### Mastering Every Fly-Ball Angle Without Backpedaling\n**The Goal**: Train outfielders to open their hips, sprint smoothly on the balls of their feet (so eyes don't bounce!), and catch fly balls at all 5 game trajectories.\n\n### Execution (Coach-Lob Precision Method)\n- **Setup**: Visualize a 5-point star on the outfield grass. Players line up beside the coach with a ball bucket.\n- **The 5-Point Cycle** *(Coach leads the runner with an accurate high underhand lob on `\"GO!\"`)*:\n  1. **Point 1 (Deep Overhead)**: Drop-step and sprint back at 45°; catch over throwing-side/glove shoulder.\n  2. **Point 2 (Glove-Side Gap)**: Hard lateral crossover run; extend glove smoothly in stride.\n  3. **Point 3 (Backhand Line)**: Turn hips and track across body to backhand side.\n  4. **Point 4 (Shallow Angle Cut)**: Cut off a sinking liner in the alley.\n  5. **Point 5 (Full-Speed Do-or-Die Charge)**: Sprint straight in on a dying Texas-leaguer—glove out front, transition immediately into crow-hop throw position!\n\n### The Golden Rule\n**`\"Never Backpedal — Drop Step, Run to the Spot, Quiet Eyes!\"`**"
  },
  "B2-S4-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.8 Outfield Gap Communication (Turn, Locate & Back Up)",
    "tags": [
      "outfield",
      "communication",
      "gap",
      "collision",
      "backup"
    ],
    "content": "### Eliminating Collisions & Unbacked Gap Triples\n**The Goal**: Train outfielders to turn blindly into the gap, find the ball high in the sky, claim priority early, and **back up their fellow outfielder** automatically.\n\n### Execution\n- **Setup**: Set two cones/gloves `12ft` apart in shallow OF. Two outfielders stand between the cones facing the coach.\n- **The Blind Turn**: On `\"GO!\"`, both players turn and sprint **around the outside** of their cone deep into the alley—*eyes forward for 3 hard strides before looking up!*\n- **The Sky Locate**: Coach launches a high fly ball between them into the gap.\n- **Priority & Teammate Backup**:\n  - **Calling Outfielder (`CF` has priority over `LF/RF`)**: Screams **`\"BALL! BALL! BALL!\"`** loud and early at the ball's apex.\n  - **Non-Calling Outfielder**: Replies **`\"TAKE IT!\"`**, peels **12–15 feet *behind* the catching outfielder** on the exact line of flight (so a sun drop stays a single instead of an inside-the-park HR!), and calls out the next throw: **`\"HIT TWO! HIT CUT!\"`**\n\n### The Coaching Why\n\"I got it\" whispered at the last second causes concussions and dropped balls. Practicing blind-turn location + automatic outfielder backup turns chaos into clockwork."
  },
  "B2-S4-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.9 60ft Timed Secondary Shuffle & Steal Break (Rule 7.13)",
    "tags": [
      "baserunning",
      "stealing",
      "secondary lead",
      "rule 7.13",
      "crossover",
      "dirt ball read"
    ],
    "content": "### Explosive 60-Foot Baserunning Without Early-Departure Penalties\n**The Goal**: Maximize first-step speed on batted balls, dirt pitches, and steals while staying **100% legal under Little League Rule 7.13** (*runner may NOT leave the bag until the pitch reaches the batter!*).\n\n### Two Distinct Skills (Never Mix Shuffle & Steal Footwork!)\n1. **Mode A — The Timed Secondary Shuffle (Batted-Ball & Dirt-Ball Read)**:\n   - *Timing*: Left foot stays anchored on the front/right edge of 1B as the pitcher delivers. Right as the ball **reaches the batter**, explode off 1B into **two low, athletic lateral shuffles** (chest facing the plate).\n   - *The Read*: Ball hit or bouncing downward into dirt = plant left foot and **drive right knee across** toward 2B! Clean catch by catcher = **NO LAZY RETURNS**—plant right foot hard and sprint straight back to 1B!\n2. **Mode B — The Straight-Steal Crossover Break**:\n   - *Execution*: In a called steal on 60ft, **do NOT lateral-shuffle**! Stand in a sprinter stagger with back/left foot touching the front edge of 1B, time the pitcher's arm so your foot leaves the bag the instant the ball reaches the plate zone, and **drive your crossover knee** directly at 2B!\n\n> [!NOTE]\n> **50/70 & 90ft Juniors/Seniors Upgrade:** Replace the bag-anchored start with a **10–12ft balanced primary lead**, reading the pitcher's back heel (RHP) or front hip/knee lift (LHP) to steal on first movement toward home."
  },
  "B2-S4-4": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "05. Infield, Outfield & Baserunning Lab",
    "title": "5.10 The 'Figure-4' Bent-Leg Sliding Progression",
    "tags": [
      "sliding",
      "figure 4",
      "safety",
      "rule 7.08a4",
      "head first",
      "cardboard"
    ],
    "content": "### Building Fearless, Wrist-Safe Sliding Muscle Memory\n**The Goal**: Remove \"road-rash\" fear so every player executes a smooth, late bent-leg slide without jamming ankles or wrists.\n\n### Official Little League Sliding Rule (`Rule 7.08(a)(4)`)\n> [!IMPORTANT]\n> **Know the Exact Rulebook Boundary:**\n> - **Majors & Below (12U)**: Sliding **head-first *while advancing*** to a base is **ILLEGAL (automatic live-ball OUT)** and causes broken fingers/wrists. However, **diving head-first *back* when returning to a base IS 100% LEGAL**!\n> - **50/70 Intermediate, Juniors & Seniors (13–16)**: Head-first slides are legal both advancing and returning (still coach *\"hands up / fingers up\"* if used).\n\n### The 4-Stage Confidence Progression\n1. **Stage 1 — Grass Sit (\"Make a 4, Hold Two Bags of Groceries\")**: Sit on soft grass, extend preferred lead leg straight toward bag, tuck trail shin cleanly underneath into a `4`, chin tucked to chest, **both hands held shoulder-high** (\"carrying groceries\" so palms never slap the dirt!).\n2. **Stage 2 — Jog & Glute Glide**: Wet morning grass or sock-only turf; 4-step jog and **drop-and-glide** onto outer thigh/glutes (*Cue: `\"Slide across like an airplane landing—never jump up and slam down!\"`*).\n3. **Stage 3 — Flattened Cardboard / Slip-Tarp Runway**: Lay flattened moving boxes on outfield grass—zero friction lets hesitant kids slide at 100% game speed laughing!\n4. **Stage 4 — Throw-Down Base Target**: Practice timing the takeoff roughly **1 body-length + 2ft** before the bag."
  },
  "B2-S5-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.1 Pitching: The Balance Point & Two-Ball Drill",
    "tags": [
      "pitching",
      "battery",
      "balance point",
      "mechanics",
      "two-ball rule"
    ],
    "content": "### Controlling the Delivery Engine Before Moving Forward\n**The Goal**: Eliminate rushing (\"falling toward home plate\") so pitchers repeat their release slot effortlessly.\n\n### 2-Phase Team Execution (Coach Scans All 12 Players at Once!)\n- **Phase A — Foul-Line Team Shadow Holds (10 Reps, No Ball)**:\n  - Entire team stands spaced along a foul line. On coach's cadence: **`\"LIFT!\"`** (front knee rises straight up to hip height; head centered directly over back instep, glove relaxed in front of chest) &rarr; **`\"HOLD 1... 2... 3!\"`** (zero sway!) &rarr; **`\"DRIVE!\"`** (break hands thumbs-down and stride straight toward target, finishing flat-backed over firm front leg).\n- **Phase B — Partner Throws w/ \"The Two-Ball Rule\" (10 Reps at `35–45ft`)**:\n  - Pairs repeat the 3-second freeze into a real chest-high throw.\n  - **The Two-Ball Pace Rule**: Every pair holds **2 baseballs**. If a throw sails past a partner, **nobody chases it mid-set**—grab the spare ball immediately and keep rhythm! Clean up stray balls only after all 10 reps finish.\n\n### Mechanical Cue\n**`\"String on top of your cap — Stay Tall, Hold 3, Drive the Back Hip!\"`**"
  },
  "B2-S5-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.2 Pitching: The Towel Whip Extension Drill",
    "tags": [
      "pitching",
      "towel drill",
      "extension",
      "arm care",
      "release point"
    ],
    "content": "### High-Speed Release Mechanics With Zero Elbow Stress\n**The Goal**: Train loose arm whip, consistent front-side direction, and full out-front extension without adding weighted-ball pitch load.\n\n### Safe Setup & Execution\n- **Grip**: Loop a small `18\"–24\"` hand towel over the index and middle fingers (tucked securely against thumb/palm).\n- **Safe Target Placement**: Have a coach or partner kneel *to the open side* holding an outstretched **fielder's glove at waist/knee height** roughly `1 stride + 2ft` in front of the pivot foot—*(or place a bucket/folding chair on the turf; **NEVER whip a towel toward an unprotected teammate's face!**)*.\n- **Action (10–12 Reps)**: Execute full Balance-Point lift -> stride -> rotate torso -> **loose arm whip** so the towel tip *snaps* downward across the outstretched glove with chest finishing squarely over a firm front knee.\n\n### Troubleshooting Feedback\n- *Towel misses high/short?* Pitcher pulled their front shoulder off-line early or stood up stiff-legged instead of reaching out over their front knee.\n- *Cue*: **`\"Loose arm, reach out and snap the mitt!\"`**"
  },
  "B2-S5-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.3 Pitcher Fielding Practice (PFP — The 4-Play Cycle)",
    "tags": [
      "pitching",
      "pfp",
      "bunt",
      "covering first",
      "5th infielder",
      "catcher trail"
    ],
    "content": "### Turning Your Pitcher Into a Lockdown 5th Infielder\n**The Goal**: Eliminate the \"statue follow-through\" and stop giving opponents free bases on comebackers, bunts, and grounders to deep 1B.\n\n### Setup & 3-Catcher Rotation\nStation Pitchers at the mound, First Basemen at `1B`, and **3+ rotating Catchers** in full gear (`Rule 1.17` mask + dangling throat guard + cup) at Home Plate (place a parent/helper behind Home with a spare ball bucket as a **Safety Valve** so missed throws never stall the line!).\n\n### Execute All 4 Plays Per Pitcher Before Rotating\n1. **Play 1 — The Comebacker**: Dry delivery -> finish squared in athletic fielding stance -> field firm grounder -> set feet -> crisp 4-seam throw to `1B` *(Catcher bursts `12–15ft` up the 1B line to back up overthrows!)*.\n2. **Play 2 — Hard Bunt Up 1B Line**: Pitcher breaks off mound, clears ball with glove + two hands, plants back foot (\"bow-and-arrow\"), fires inside lane to `1B`.\n3. **Play 3 — Soft Dead-Zone Bunt (Catcher's Ball)**: Rolled 5ft in front of Home; Catcher yells **`\"MINE! ONE! ONE!\"`**, rounds behind ball facing 1B, and fires while Pitcher yields out of the lane.\n4. **Play 4 — Covering 1st Base (\"Banana Arc\")**: Grounder hit wide right to `1B`; Pitcher sprints on a curved path hitting the foul line `12ft` before 1B, runs **parallel inside fair territory**, receives chest-high underhand feed, tags **inside edge of white 1B**, and peels right to avoid collision!"
  },
  "B2-S5-4": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.4 Catching: The 3-Stage Blocking Progression",
    "tags": [
      "catching",
      "blocking",
      "throat guard",
      "rule 1.17",
      "5-hole",
      "battery"
    ],
    "content": "### Sealing the 5-Hole With Zero Fear\n**The Goal**: Transform catchers from \"stabbing sideways with the mitt\" into a fearless chest-angled wall that drops wild pitches dead on Home Plate.\n\n> [!CAUTION]\n> **Mandatory LLI Rule 1.17 Safety Gear in ALL 3 Stages!** Any player in a catcher's crouch receiving or blocking pitches/drills **MUST wear a NOCSAE catcher's helmet/mask WITH an attached dangling throat guard (including hockey-style helmets!) and a protective athletic cup (males) across Stages 1, 2, AND 3**—never run crouch drills unmasked!\n\n### The 3-Stage Progression (Coach Feeds Only!)\n1. **Stage 1 — Hands Locked Behind Back (Tennis/Foam Balls, `12ft`)**: Catcher starts on knees in mask/throat-guard/chest-protector with **both hands locked behind their lower back** (cures the reflex to stab barehanded at dirt bounces!). Coach tosses tennis balls into dirt; catcher rounds shoulders forward, **tucks chin to collarbone**, exhales on impact, and deadens the ball straight down.\n2. **Stage 2 — Glove Seals the 5-Hole (Tennis Balls -> Softies)**: From secondary squat, drop knees simultaneously while **jamming mitt palm-up flat into the dirt between the knees** with bare hand tucked safely **behind the mitt**!\n3. **Stage 3 — Live Baseballs & Pounce Recovery (`20–25ft`)**: Full shin guards + gear. Coach mixes strikes and dirt balls; on dirt read, **Glove Hits Dirt First**, bare throwing hand tucks in a **closed fist behind right glute/ankle** (zero exposed fingertips!), block, pounce to feet, locate ball!"
  },
  "B2-S5-5": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.5 Catching: 'Pop-Time' Footwork & Long-Hop Throws",
    "tags": [
      "catching",
      "pop time",
      "stealing",
      "footwork",
      "long hop",
      "2nd base"
    ],
    "content": "### Winning Steal Attempts With Feet, Not Arm Strain\n**The Goal**: Shave 0.3–0.5 seconds off catch-to-tag time at 2nd Base while delivering an easy-to-handle throw for your middle infielders.\n\n### Execution (Right-Handed Catcher Standard — Mirror for Lefties)\n1. **Athletic Runner-On Stance**: Slightly wider hips in squat so you can explode horizontally, not pop straight up into the ceiling.\n2. **The \"Right-Left\" Jab/Replacement Step**: As the pitch travels in, jab your **right instep** directly underneath your center of mass where your left foot was, driving your **left foot** straight toward 2nd Base (automatically squaring your front shoulder to `2B`!).\n3. **Ball-to-Ear Transfer**: Pull ball straight from mitt to right ear—never drop your hand down by your hip in an outfielder windup.\n4. **Aim for the Pitcher's Helmet (\"Keep It Low, Let It Go!\")**:\n   - On a 60ft diamond (`84'10\"` throw Home-to-2B), most 9–11-year-olds over-arc a high rainbow that floats slow. Aim a firm, flat line drive right over the pitcher's cap so it Either reaches on a frozen rope **OR skips one crisp Long Hop `12–15ft` in front of 2B**! A long hop is effortless to tag with; a rainbow never beats a runner."
  },
  "B2-S6-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.6 Hitting: The 5 Core Swing Components (Anti-Cast)",
    "tags": [
      "hitting",
      "swing mechanics",
      "drive the knee",
      "connection",
      "still head"
    ],
    "content": "### Building a Connected, Repeatable Line-Drive Swing\n**The Goal**: Break a complex 0.15-second swing into 5 simple checkpoints any volunteer coach can diagnose in real time.\n\n### The 5 Sequential Checkpoints\n1. **Athletic Stance & Rhythm Load**: Feet slightly wider than shoulders, knees soft on balls of feet, bat angled comfortably (~45°), soft coil into back hip.\n2. **Soft Stride & Separation**: Controlled forward toe-touch *while hands stay back*—**head remains dead-center and level** (zero lunging forward!).\n3. **Hip Engine (\"Drive the Back Knee\" — Retire \"Squish the Bug\"!)**: Fire the back hip/knee forward toward the inside of the front leg. *(Legacy \"squish the bug\" spins kids backward on their heel with zero forward weight transfer!).*\n4. **Slot Connection (Cure \"Casting\")**: Drop back elbow into the hip slot while the **knob leads inside the baseball**.\n   - *Instant Training Aid*: Tuck a **partially deflated mini-ball / rolled towel** between the hitter's back bicep and ribs (or use a Swing-Rail strap)—if they cast their arms out around the ball early, the ball drops *before* contact!\n5. **Extension Through Contact & Balanced Finish**: Drive **through** 3 baseballs toward center field, finishing high and balanced for a 2-count hold.\n\n### Golden Cue\n**`\"Still Head, Quiet Eyes — Knob to the Ball, Drive Through Center!\"`**"
  },
  "B2-S6-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.7 Hitting: The '5 & 5' Tee & Soft-Toss Net Station",
    "tags": [
      "hitting",
      "tee",
      "soft toss",
      "net station",
      "contact point"
    ],
    "content": "### High-Volume Swing Calibration in Minimal Space\n**The Goal**: Pair stationary path perfection (Tee) immediately with moving-ball timing (45° Soft Toss).\n\n> [!CAUTION]\n> **Mandatory Helmet & Spacing Safety Rule:** Any hitter holding a bat MUST wear a NOCSAE helmet, enforce a **15-foot clear perimeter** (`Rule 1.08`—waiting players stand safely behind a cone holding gloves only, never swinging an on-deck bat!), and if a **youth teammate** feeds soft toss instead of an adult coach, **BOTH the feeder and hitter MUST wear batting helmets**!\n\n### The \"5 & 5\" Rotation (3 Players per Net = Zero Standing Around)\n- **Player 1 — 5 Tee Swings + 5 Soft-Toss Swings**:\n  - *5 Tee Reps*: Place tee **slightly out in front of the front foot** (center/inside) or even with front instep (outside pitch—teach driving outside pitches to right-center!). Aim dead-center into the back of the net—no pop-ups into the top frame!\n  - *5 Soft-Toss Reps*: Feeder kneels at 45° outside front hip, shows ball high, drops arm smoothly, and firm-tosses belt-high into the front hitting window.\n- **Player 2 — Feeder / Pitch Tracker** (coach or helmeted partner).\n- **Player 3 — Reload Shagger** (gathers balls at net base *only after* all 10 swings conclude and bat is set down!)."
  },
  "B2-S6-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.8 Hitting: Competitive Situational Scrimmage (1–1 Count)",
    "tags": [
      "hitting",
      "situational",
      "scrimmage",
      "productive out",
      "team at-bat"
    ],
    "content": "### Teaching Kids That Moving a Teammate Over Is a Hero Play\n**The Goal**: Bridge cage swings to real game pressure by rewarding **situational execution** over solo batting average.\n\n### Execution & Point System\n- **Setup**: Split into Red vs. Blue (6v6 w/ ghost fielders, or full joint-practice 9v9). Every batter steps in with a **1–1 count** (keeps pace electric and teaches 2-strike battle!).\n- **Verbal Mission Gate**: Coach announces situation (*\"Runner on 2nd, 0 outs!\"*). Before stepping in, the batter MUST state their job aloud: *`\"Drive ball to right side to get him to 3rd!\"`*\n- **Team Scoring Rubric**:\n  - **`+2 Points`**: Clean base hit, RBI, or executed safety/sacrifice squeeze.\n  - **`+1 Point`**: **Productive Team Out** (grounder to 2B/1B advancing R2 to 3rd w/ 0 outs; deep sac fly scoring R3 w/ <2 outs; 6+ pitch foul-off battle!).\n  - **`0 Points`**: Non-productive pop-up with runner on 3rd and <2 outs.\n  - **`-1 Point`**: Called strike 3 with bat on shoulder (*we reward aggressive misses over frozen strikeouts!*)."
  },
  "B2-S7-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.9 Team Defense: Split-Squad High-Rep Fungo",
    "tags": [
      "team defense",
      "fungo",
      "split squad",
      "efficiency"
    ],
    "content": "### Doubling Defensive Reps With Two Simultaneous Fungos\n**The Goal**: Never leave 3 outfielders picking dandelions for 25 minutes while coaches hit grounders to the infield!\n\n### Execution\n- **Station A (Infield Dirt)**: Coach 1 stands just beside Home Plate hitting the **Everyday Infield Round of 5 (`5.6`)**—all throws go to `1B` or `2B` double-play turns into a drop bucket.\n- **Station B (Outfield Alley — Safe Non-Crossing Lane!)**: Coach 2 stands on the RF or LF foul line near the outfield grass edge hitting/lobbing gap liners and deep fly balls to `LF/CF/RF`, who throw to a stationary relay/bucket target *away* from the infield 1B throwing lane!\n- **Mid-Block Swap (12 Mins)**: Rotate players between Infield and Outfield so every roster member builds complete defensive versatility."
  },
  "B2-S7-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.10 Team Defense: 'The String Drill' (Cutoffs & Tandem Relays)",
    "tags": [
      "team defense",
      "cutoffs",
      "relays",
      "string drill",
      "alignment",
      "backups"
    ],
    "content": "### Visual Laser Alignment for Outfield Relays & Backups\n**The Goal**: Make invisible geometry visible so every cutoff man AND base-backup player sprints to the exact right blade of grass.\n\n### Execution\n- **Prop**: Keep a `50–75ft` bright paracord/clothesline in your coach's bucket.\n- **The Rep**: Place all 9 defenders on the field. Coach calls situation + hits/places ball in gap (*\"Runner on 1st, double in Left-Center alley!\"*) -> players sprint to positions -> coach blows whistle: **`\"FREEZE!\"`**\n- **Pull the String**: Stretch the rope from the outfielder's throwing hand directly to the target base (`3B` or `Home`):\n  1. **Single Cutoff (Routine Single)**: `SS` (LF/CF) or `2B` (RF) stands ~45ft in front of target base **directly beneath the taut string**, hands high (**`\"HIT ME! HIT ME!\"`**), ready to turn **glove-side**!\n  2. **Deep Gap Tandem Relay (Majors / 50-70 / 90ft)**: `SS` goes deep into shallow grass as **Lead Relay** while `2B` trails 25ft behind as **Trailer/Safety**!\n  3. **Mandatory Pitcher Backup Check**: Extend the string *past* `3B` or `Home` toward the fence—**the Pitcher MUST be standing 20ft behind the target base on that exact line**! (Pitchers never stand on the mound watching an outfield relay!)."
  },
  "B2-S7-3": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.11 Team Defense: Bunt Coverage & Pop-Fly Priority Chain",
    "tags": [
      "team defense",
      "bunt",
      "pop fly",
      "priority",
      "catcher",
      "collision"
    ],
    "content": "### Zero Hesitation on Texas-Leaguers & Drag Bunts\n**The Goal**: Install an ironclad vocal chain of command so two teammates never watch a 40-foot pop-up drop between them.\n\n### 1. The Pop-Fly Priority Hierarchy (\"Coming In Beats Going Back!\")\n1. **Center Fielder (`#8`)** is King of the Outfield (commands `LF` and `RF`).\n2. **Any Outfielder (`7/8/9`)** commands **All Infielders** (running forward with ball in front of eyes is 10x easier than an infielder drifting backward!).\n3. **Middle Infielders (`SS #6 > 2B #4`)** command Corners (`3B #5 / 1B #3`).\n4. **All Infielders** command **Pitcher (`#1`) & Catcher (`#2`)** *(Pitcher yields off the sloped mound immediately; Catcher only takes pop-ups straight above/behind the plate, tossing mask in the **opposite** direction after locating the ball!)*.\n- **Mandatory Vocal Rule**: Scream **3-word bursts** at apex (`\"BALL! BALL! BALL!\"`); overruled player yells `\"TAKE IT!\"` and drops below waist-level collision path.\n\n### 2. Bunt Command (\"Catcher Owns the Field\")\nBecause the Catcher is the **only defender facing all 8 teammates**, the Catcher must point and bark the base twice (**`\"ONE! ONE!\"`** or **`\"THREE! THREE!\"`**) while `1B/3B/P` crash and `2B` covers 1st Base!"
  },
  "B2-S10-1": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.12 Mental Game: The '10-Second Flush' Recovery Protocol",
    "tags": [
      "mental game",
      "resilience",
      "10-second rule",
      "flush",
      "composure"
    ],
    "content": "### Stopping One Bad Hop From Becoming Three Unearned Runs\n**The Goal**: Give 8-to-16-year-olds a concrete physical reset button when baseball's inevitable failures strike.\n\n### The 3-Step Physical Reset Routine\n1. **10 Seconds to Be Human**: After a strikeout, booted grounder, or walked run, the athlete gets **10 seconds** to feel frustrated (squeeze glove, take a breath—never throwing helmets or blaming teammates/umpires).\n2. **The Physical \"Flush\" Trigger**: At second #10, perform one chosen physical cue:\n   - *Infielders/Outfielders*: Scoop a pinch of dirt and drop it, or tap chest/brim of cap (*\"Flushed!\"*).\n   - *Pitchers*: Step **off** the back of the rubber, take one deep belly breath looking at the center-field trees, step back on fresh.\n3. **Name the Next Job**: Quietly whisper your next assignment (*\"Grounder to me = two hands, fire to 2nd\"*).\n\n### Coaching Cue from the Dugout\nHold up an open hand wipe across your chest: **`\"Flush it — Next Pitch!\"`**"
  },
  "B2-S10-2": {
    "book": "3. Coach's Playbook & Drill Lab",
    "section": "06. Battery, Hitting, Team Defense & Mental",
    "title": "6.13 Mental Game: The 'Competitive Cauldron' Finisher",
    "tags": [
      "mental game",
      "pressure",
      "cauldron",
      "finisher",
      "clutch"
    ],
    "content": "### Inoculating Players Against 6th-Inning Heartbeats\n**The Goal**: Make bases-loaded, 2-out championship moments feel familiar and fun by ending every practice inside the Cauldron.\n\n### Execution (Final 12 Minutes of Practice)\n- **Set the Stage**: Coach blows whistle: **`\"CAULDRON TIME!\"`** Announce a vivid scenario: *\"Bottom of the 6th, 2 outs, tie game, runner on 3rd, 3–2 count!\"*\n- **One Pitch, Real Stakes**: Pit 1 pitcher + defense against 1 hitter + baserunner (rotate 6–8 rapid matchups so everyone gets a rep!).\n  - *Defense gets the out* = Defense celebrates!\n  - *Hitter drives it through / steals the run* = Offense celebrates!\n- **Reframe Adrenaline**: Teach kids openly: *\"Feel your heart beating faster right now? That isn't fear—that's your body pumping rocket fuel to your muscles. Smile, breathe slow, and attack!\"*"
  },
  "PAR-01": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.1 Mission Alignment: The Three-Tier Ecosystem",
    "tags": [
      "parents",
      "three tiers",
      "charter",
      "select",
      "club",
      "expectations"
    ],
    "content": "### Understanding Where Your Family Fits in Youth Baseball\n90% of sideline frustration happens when expectations mismatch the program model. Youth baseball operates across **three distinct tiers**—each valid when kept in its proper lane:\n\n| Feature | Tier 1: Chartered Little League ({{ league_name }}) | Tier 2: Unaffiliated Community \"Select\" | Tier 3: Commercial / Club Travel |\n| :--- | :--- | :--- | :--- |\n| **Core Mission** | **Community-First**: Neighbors coaching neighbors; every child develops & belongs. | **Supplemental Bridge**: Extra reps for local kids; **Tier 1 Little League priority is absolute**. | **Performance / Paid Service**: Tryout cuts, regional travel, paid staff. |\n| **Roster Access** | **100% Inclusive** within league boundary/school map; Continuous Batting Order. | Tryout-based; separate legal entity from LL Charter. | Open geography; pure meritocracy. |\n| **Governance** | Elected volunteer Board bound by **Official LLI Rules & Regulations**. | Independent board, separate EIN & bank account. | Private ownership or club board. |\n\n### Why Mission Alignment Protects Everyone\nConflict erupts when adults try to force **Tier 3 cutthroat pressure** onto **Tier 1 community volunteers**—or when outside club loyalties compromise fair Little League operations. Accountability starts when families champion the community mission they signed up for."
  },
  "PAR-02": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.2 Community Select & Age-Segment Cutoff Parity",
    "tags": [
      "select",
      "league age",
      "august 31",
      "may 1",
      "all-stars",
      "evaluation"
    ],
    "content": "### Why Travel-Ball Age Brackets Don't Map 1:1 to Little League\nMany families participate in supplemental \"Community Select\" or travel tournaments alongside Little League. Understanding **age-eligibility cutoff math** prevents painful misunderstandings during spring drafts and June All-Star selections:\n\n- **Little League International Cutoff (`August 31`)**: A child's **LLI League Age** is their age on **August 31** of the current season.\n- **Outside Travel / USSSA Cutoff (`May 1`)**: Most club/select brackets use a **May 1** cutoff—creating a **4-month summer birthday overlap**!\n\n### The Peer-Parity Evaluation Principle\nBecause of that 4-month gap, a summer-birthday player competing in a `10U` May-1 travel bracket may actually be **League Age 11** under Little League's August 31 chart (or playing against opponents up to 16 months younger).\n> [!IMPORTANT]\n> **Fair All-Star Calibration:** Responsible League Player Agents and All-Star evaluators measure performance against **true chronological LLI League-Age peers** inside chartered division play—ensuring every child receives an objective, apples-to-apples evaluation."
  },
  "PAR-03": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.3 Charter Integrity: LLI Reg I(b) Visibility Check",
    "tags": [
      "charter integrity",
      "regulation ib",
      "independence",
      "conflict of interest",
      "insurance",
      "pii"
    ],
    "content": "### Protecting Your Community's World Series Path\nA local Little League charter is a formal legal agreement with **Little League International (LLI)**. Preserving strict independence from outside club/select programs protects both local families and tournament eligibility.\n\n### Official LLI Charter Independence Rules (`LLI Regulation I(b)`)\n1. **No Dual-Board Governance**: Under **LLI Regulation I(b)**, no officer or Board member of a chartered Little League may simultaneously hold office, sit on the board, or act as an official representative of another youth baseball/softball organization without explicit LLI Charter Committee review and conflict-of-interest compliance.\n2. **Annual Conflict-of-Interest Disclosure**: Every Board director must sign an annual Conflict of Interest statement ensuring zero divided loyalties.\n3. **Strict Registration PII Firewall**: Little League registration databases (player names, emails, evaluations) are **strictly confidential charter property** and may **never** be exported or used to market outside select/club tryouts.\n4. **Insurance & Financial Separation**:\n   - **Separate EIN & Bank Accounts**: Unaffiliated select teams must maintain completely separate non-profit status and bank accounts—never co-mingling funds with Little League registration dollars.\n   - **AIG Insurance Exclusion**: Little League's chartered accident/liability insurance **does NOT cover unaffiliated select/club games or practices**! Allowing outside teams to use chartered fields or gear without a public, audited facility/equipment agreement exposes volunteers to personal liability.\n\n### Community Visibility Right\nAny parent or member of **{{ league_name }}** has the right to request clarity from the **Accountability Circle** (**{{ accountability_emails }}**) regarding organizational and resource independence."
  },
  "PAR-04": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.4 Coach Behavioral Standards & The Accountability Circle",
    "tags": [
      "accountability circle",
      "behavior",
      "bad actors",
      "escalation",
      "reporting"
    ],
    "content": "### How Families Hold Culture Accountable Without Back-Channel Politics\nEvery manager, coach, and board volunteer wearing a **{{ league_name }}** cap models adult behavior for impressionable children. Intimidation, profanity, safety shortcuts, or dismissiveness is never \"just passion.\"\n\n### Red-Flag Indicators of a Compromised Dugout\n- **Youth Umpire Intimidation**: Standing outside the dugout staring down a 13-year-old umpire, chirping pitches from a bucket, or \"educating\" a youth official on judgment calls.\n- **Safety Corner-Cutting**: Pushing a pitcher past discomfort, ignoring Regulation VI rest/catcher crossovers, or skipping required throat guards/helmets in practice.\n- **Retaliation Against Families**: Cutting a child's infield reps or demeaning a player because a parent politely raised a safety or mandatory-play rule.\n\n### The 4-Officer \"Accountability Circle\" Protocol\n> [!CAUTION]\n> **Eliminate the \"Single Point of Failure\":** In volunteer leagues, reporting a serious rule or conduct violation to just one board member who happens to be friends with that coach allows complaints to vanish quietly. Send all formal safety, rule, or behavioral reports **simultaneously in one email** to all **four** core charter officers (**{{ accountability_emails }}**):\n1. **Player Agent** *(Constitutional advocate for players & roster fairness)*\n2. **Safety Officer** *(Guardian of physical, emotional, and ASAP safety)*\n3. **League President** *(Executive charter officer accountable to LLI)*\n4. **League UIC** *(Chief interpreter of Playing Rules & official protection)*"
  },
  "PAR-05": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.5 Defending League Integrity & Incident Documentation",
    "tags": [
      "documentation",
      "incident log",
      "transparency",
      "board",
      "24-hour rule"
    ],
    "content": "### Turning Emotion Into Actionable Facts\nVolunteer boards cannot act effectively on vague hearsay (*\"Coach is always mean\"*), and personal friendships should never override the **Official Little League Rulebook**.\n\n### How to Document Concerns Professionally\n1. **Respect the 24-Hour Rule for Strategy—Act Immediately on Safety**: Wait 24 hours before raising playing-time/position questions with your coach; **never** wait 24 hours to intervene on physical danger, SafeSport concerns, or live pitch-count/equipment safety hazards.\n2. **Use the 4-Fact Incident Log Format**:\n   - **Date, Time & Field**: e.g., *Saturday May 9, 11:20 AM, {{ local_park_example }} Field 2 (Top 4th)*.\n   - **Exact Rule or Safety Standard**: e.g., *LLI Regulation VI(a) Catcher-to-Pitcher 4-inning limit* or *LLI Rule 9.01(d) unsportsmanlike conduct toward youth umpire*.\n   - **Objective Observation (Quotes/Counts, Zero Adjectives)**: State exactly what was said or counted in GameChanger rather than guessing motives.\n   - **Requested Resolution**: Ask the **Accountability Circle** (**{{ accountability_emails }}**) for written confirmation of receipt and corrective guidance."
  },
  "PAR-06": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.6 Spotting the 'Canary in the Coal Mine'",
    "tags": [
      "canary",
      "umpire avoidance",
      "youth umpires",
      "culture",
      "bullying"
    ],
    "content": "### Three Early Warning Signs Parents Notice First\nToxic dugout environments rarely start with a dramatic ejection—they reveal themselves weeks earlier in how an adult treats people with either **less power** (youth umpires) or **equal rulebook authority** (veteran umpires):\n\n1. **The \"Veteran Umpires Hate Me\" Complaint**: When a manager constantly tells parents that experienced district umpires are *\"out to get us\"* or *\"power-tripping,\"* it almost always means veteran officials refused to let that coach bend **Rule 7.13**, **Rule 4.06**, or **Regulation VI**.\n2. **Dugout \"Coaching\" of Youth Umpires**: A coach calling out *\"That's too high, buddy, help both pitchers out!\"* to a 13-year-old plate umpire isn't \"helping\"—it is public adult pressure on a minor child (**Rule 9.01(d)** violation).\n3. **The \"Unassigned Game\" Pattern**: If every other team in the division has 2 umpires every Saturday while one specific manager's games mysteriously go uncovered, officials are voting with their feet to avoid mistreatment.\n\n### How Parents Help Protect Youth Officials\nApplaud good hustling calls, thank youth umpires by name as you walk past the backstop after the game, and alert the **Board Member of the Day (MOD)** or **Accountability Circle** immediately if any adult (coach *or* fellow parent!) harangues a youth official."
  },
  "PAR-07": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.7 Field Status (Green / Yellow / Red) & Rule 3.10 Authority",
    "tags": [
      "field status",
      "green yellow red",
      "rainout",
      "wet dirt",
      "rule 3.10"
    ],
    "content": "### Protecting Community Playing Surfaces & Preventing Ankle Injuries\nCheck **{{ agency_name }} Field Status** (**{{ field_status_link }}** / Hotline: **{{ field_hotline }}**) by **{{ status_deadline }}** on rainy days:\n\n- **🟢 GREEN — Full Access**: Infield clay and outfield grass open for normal play and dragging/raking.\n- **🟡 YELLOW — Caution / Stay on the Grass**:\n  - **Standard**: Outfield grass is open for **Plan B Wet-Field Practices (`3.3`)**, hitting nets, and fly-ball stations.\n  - **Why Wet Clay Is Off-Limits**: Cleats churning saturated infield dirt carve deep trenches that bake into **concrete-hard ankle-breaking ruts** and cost volunteer field crews hours of repair! Never sweep puddles into grass lips (which creates dam ridges).\n- **🔴 RED — Closed**: Zero team activity permitted on park turf or dirt (violating park agency closures revokes **{{ league_name }}**'s field permits!).\n\n### Who Controls Game Cancellation? (`LLI Rule 3.10`)\n- **Before Lineup Exchange (`Rule 3.10(a)`)**: Park agency / League Board / UIC / Home Manager determines field playability.\n- **Once Lineup Cards Meet at Home Plate (`Rule 3.10(b)`)**: The **Plate Umpire (and Adult Game Coordinator if youth crew)** becomes the **sole judge** of whether weather, darkness, or turf conditions allow play to continue!"
  },
  "PAR-08": {
    "book": "4. Parent & Safety Hub",
    "section": "01. Parent Empowerment & Charter",
    "title": "1.8 Parent's Guide to LLI Regulation VI Arm Safety",
    "tags": [
      "parents",
      "pitch count",
      "regulation vi",
      "arm care",
      "catcher",
      "rest days",
      "protest"
    ],
    "content": "### Every Parent's Cheat Sheet to Protecting Your Child's Arm\nGrowth plates in 7-to-16-year-old shoulders and elbows are softer than surrounding ligaments. **Little League Regulation VI** exists so no single Saturday game ever costs a child high-school baseball or lifelong arm health.\n\n### 1. Official Daily Pitch Limits & Calendar-Day Rest\n- **Daily Max (`Reg VI(c)`)**: Age **7–8** = `50` | Age **9–10** = `75` | Age **11–12** = `85` | Age **13–16 (50/70, Jr, Sr)** = `95` *(Age 6 may never pitch)*.\n- **Full Calendar-Day Rest (`Reg VI(d)` — NOT \"24 Hours\"!)**:\n  - *Ages 14 & Under*: `1–20` = **0d** | `21–35` = **1d** | `36–50` = **2d** | `51–65` = **3d** | `66+` = **4 Calendar Days**.\n  - *Ages 15–16*: `1–30` = **0d** | `31–45` = **1d** | `46–60` = **2d** | `61–75` = **3d** | `76+` = **4 Calendar Days**.\n  - *Calendar Math Example*: Throwing 38 pitches Tuesday evening (`2 Calendar Days Rest`) means resting **all of Wednesday AND all of Thursday**—next eligible pitch is **Friday**!\n- **Never 3 Days in a Row (`Reg VI(b)`)** & **Doubleheaders (`Reg VI(k)`)**: Zero pitching on 3 consecutive days! In **Minors, Majors & 50/70**, max **1 game pitched per day** *(Jr/Sr: 2nd game allowed only if $le 30$ pitches in Game 1; 12yo in Jr capped at 1 game)*.\n\n### 2. All THREE Pitcher / Catcher Crossover Rules (`Reg VI(a) & (c)`)\n1. **P &rarr; C (`41+ Pitches`)**: Threw **41+ pitches** today = **cannot play Catcher** today *(40 mid-batter revert OK if removed right after that batter)*.\n2. **C &rarr; P (`4+ Innings`)**: Caught **even 1 pitch in a 4th inning** today = **cannot Pitch** today.\n3. **C &rarr; P &rarr; C (`21+ / 31+ Pitches`)**: Caught **$le 3$ innings**, moved to pitch, and threw **21+ pitches** (*31+ for Ages 15–16*) = **cannot return to Catcher** today *(20/30 mid-batter revert OK)*!\n\n### 3. Speak Up *Before* the Pitch (Safety Over \"Gotcha\" Protests!)\n> [!IMPORTANT]\n> **Protect the Child First (`Reg VI(h)` & `Rule 4.19`):** Ineligible pitching is a **protestable rule violation** (resolved by the Protest Committee—not an automatic \"gotcha\" forfeit). Never sit silently waiting for an opposing child to throw an illegal pitch to win a protest! Alert your Manager or the Official Scorekeeper **immediately before a pitch is thrown** so the child's arm is protected on the spot."
  },
  "SAFE-01": {
    "book": "4. Parent & Safety Hub",
    "section": "02. LLI ASAP Safety & Compliance",
    "title": "2.1 Child Protection, SafeSport & MAAPP 'Rule of Two'",
    "tags": [
      "safesport",
      "abuse awareness",
      "jdp",
      "rule of two",
      "mandatory reporting",
      "asap"
    ],
    "content": "### Federal & Little League Child-Protection Mandates\nUnder **Little League Regulation I(c)(8)–(9)** and the federal **Protecting Young Victims from Sexual Abuse and Safe Sport Authorization Act**, child protection in **{{ league_name }}** has zero exceptions:\n\n1. **Mandatory Annual Screening + Training Before Day 1**:\n   - **JDP + U.S. Center for SafeSport Check**: Required **every year** for all Board members, Managers, Assistant Coaches, Adult Umpires, Team Parents, Dugout Scorekeepers, and regular-contact practice helpers.\n   - **Annual Abuse Awareness Training**: Every cleared adult volunteer must complete Little League's **Abuse Awareness Training** annually prior to stepping onto a field.\n2. **The MAAPP \"Rule of Two\" (Physical & Digital!)**:\n   - **Physical**: Never allow an isolated 1-on-1 situation between an unrelated adult volunteer and a minor athlete or youth umpire (no closed sheds, isolated bullpens, or 1-on-1 car rides). Keep all instruction observable and interruptible with a second cleared adult or parent present.\n   - **Digital / Texting**: Zero private 1-on-1 texts, DMs, emails, or phone calls between an adult coach/UIC and a minor player or youth umpire—**always include a parent/guardian** on the thread!\n3. **24-Hour Federal Mandatory Reporting**:\n   - All Little League volunteers are **Mandatory Reporters**. Any suspected physical or sexual abuse must be reported **directly to local Law Enforcement / Child Protective Services within 24 hours** (and notified to the League President & District Administrator)—volunteers and boards **never** conduct internal \"investigations\" prior to reporting."
  },
  "SAFE-02": {
    "book": "4. Parent & Safety Hub",
    "section": "02. LLI ASAP Safety & Compliance",
    "title": "2.2 Lightning (30-Min Reset), Heat Illness & AQI Smoke",
    "tags": [
      "lightning",
      "thunder",
      "30-minute rule",
      "heat",
      "aqi",
      "wildfire smoke",
      "weather"
    ],
    "content": "### Non-Negotiable Environmental Safety Thresholds (LLI ASAP)\n\n### 1. Lightning & Thunder: The Mandatory 30-Minute Reset\n> [!CAUTION]\n> **\"When Thunder Roars, Go Indoors!\"** Open baseball fields, chain-link dugouts, metal bleachers, and aluminum bats are extreme lightning hazards:\n> - **Immediate Trigger**: At the **very first sound of thunder or flash of lightning** (or weather-app strike within 10 miles), call **`\"TIME!\"`** and clear the field immediately.\n> - **Safe Shelter ONLY**: Evacuate to a **fully enclosed substantial building** or **hard-topped metal vehicles with windows rolled up**. **Open chain-link dugouts, picnic pavilions, and trees are NOT lightning-safe!**\n> - **Strict 30:00 Reset**: Wait **30 full minutes** after the **last** thunderclap or flash before resuming—every subsequent rumble resets the timer back to `30:00`.\n\n### 2. Heat Illness & Catcher Relief Protocol\n- **Hydration Cadence**: Mandatory shade/water breaks every `15–20 minutes` whenever Heat Index reaches **82°F+**.\n- **Catcher Gear Relief**: Have catchers unclip chest protectors in the shade during long offensive innings and rotate catchers on double/hot weekends.\n- **Exertional Heat Stroke Emergency**: Confusion, stumbling, or collapse in high heat = **Call 911 & Cool First, Transport Second** (ice-water towels/immersion on neck, armpits, groin immediately).\n\n### 3. Air Quality Index (EPA AirNow.gov Wildfire Smoke Standard)\n| AQI Range | Category | Mandatory League Action |\n| :--- | :--- | :--- |\n| **0 – 100** | Good / Moderate | Normal play; verify asthma **rescue inhalers are inside the dugout** (never locked in a parked car!). |\n| **101 – 150** | Unhealthy for Sensitive Groups | Reduce conditioning sprints; extra water breaks; sensitive/asthmatic players rest or opt out with **zero playing-time penalty**. |\n| **151+** | **Unhealthy / Hazardous** | **Mandatory suspension/cancellation** of all outdoor practices and games. |"
  },
  "SAFE-03": {
    "book": "4. Parent & Safety Hub",
    "section": "02. LLI ASAP Safety & Compliance",
    "title": "2.3 Concussion Protocol ('When in Doubt, Sit Them Out')",
    "tags": [
      "concussion",
      "head injury",
      "medical clearance",
      "aed",
      "first aid",
      "youth umpire"
    ],
    "content": "### Protecting Developing Brains: Players AND Youth Umpires\nUnder **LLI ASAP policy** and state youth-sports concussion laws, **neither a coach, parent, nor player can \"shake off\" a suspected head injury**:\n\n### 1. Immediate Removal Triggers\nRemove **any player OR youth umpire** immediately following a Hit-by-Pitch to the helmet, foul-tip mask impact, collision, or dive if they display *any* sign or symptom:\n- Headache, \"pressure in head,\" dizziness, balance stumble, nausea, blurry/double vision, sensitivity to light/noise, slow/confused answers (e.g., forgetting the inning/outs), or \"just not feeling right.\"\n- **\"Walk the Catcher / Umpire\" Rule**: After a sharp foul tip to the mask, call Time, inspect mask wire welds for cracks, walk slowly toward the mound together to let adrenaline settle, and watch their gait and eye focus carefully.\n\n### 2. Absolute Ban on Same-Day Return\n> [!CAUTION]\n> **Zero Same-Day Return:** Even if headache or dizziness clears 10 minutes later, an athlete or youth umpire removed for suspected concussion **MAY NOT return to play or officiate on that calendar day** under any circumstance (*Second-Impact Syndrome* can be fatal in youth!).\n\n### 3. Written Medical Return-to-Play Gate & AED Readiness\n- **Clearance**: Return requires **written medical clearance** from a licensed healthcare professional trained in concussion management + **League Safety Officer sign-off** + incident report filed within 48 hours.\n- **Pre-Game Emergency Check**: Before every practice/game at **{{ local_park_example }}**, confirm who holds the **First-Aid Kit**, verify the exact location of the complex **AED**, and know the street address for 911 dispatch."
  },
  "SAFE-04": {
    "book": "4. Parent & Safety Hub",
    "section": "02. LLI ASAP Safety & Compliance",
    "title": "2.4 Official LLI Equipment & Dugout Safety Checklist",
    "tags": [
      "equipment",
      "throat guard",
      "rule 1.17",
      "usabat",
      "rule 1.10",
      "on-deck",
      "rule 1.08",
      "jewelry",
      "helmets"
    ],
    "content": "### 2025/2026 Little League Equipment Compliance Reference\n\n| Item & LLI Rule | Mandatory Safety Requirement & Recent Updates |\n| :--- | :--- |\n| **Catcher's Mask & Throat Guard (`Rule 1.17`)** | NOCSAE catcher's helmet (no skull caps!) **PLUS a separate \"dangling\" throat guard attached to EVERY mask—INCLUDING hockey-style helmets**—during games, infield/outfield, AND bullpen warmups! Male catchers **must wear a protective cup**. |\n| **No On-Deck Batters (`Rule 1.08 Note 1`)** | In **Majors & below (12U)**, there is **NO on-deck circle** and **no player may hold or swing a bat in or outside the dugout** until walking directly to Home Plate *(50/70, Juniors & Seniors allow 1 on-deck batter).* |\n| **Bats & Grip Substances (`Rule 1.10 & 6.06(d)`)** | All non-wood bats in 12U must bear the **USA Baseball (`USABat`)** mark *(USSSA 1.15 BPF travel bats are illegal; `50/70` allows USABat or BBCOR; `Seniors` requires BBCOR)*. **2026 `Rule 1.10 Note 2`**: Pine tar/grip tack legal on lower handle (`18\"`) only, never obscuring `USABat` stamp; **choke-knobs prohibited**. |\n| **Batting Helmets (`Rule 1.16`)** | NOCSAE stamp intact; zero cracks or missing foam; **aftermarket C-Flaps/jaw guards illegal unless manufacturer-certified for that exact helmet model**; no unapproved paint/decals. **Youth base coaches (<18) must wear helmets**. |\n| **Jewelry (`2025+ Rule 1.11(j) Removal`)** | **2025+ Update**: LLI **removed the blanket ban on jewelry**—players may wear jewelry *unless* the umpire judges a specific item poses a **safety hazard** (e.g., loose hoops/snag risk) or **pitcher distraction** (pitchers still may not wear white/gray exposed sleeves or distracting items). |\n| **Pitcher Warmups (`Rule 3.09 vs. Tourney 3(f)`)** | **2023+ Regular Season (`Rule 3.09`)**: Cleared Managers/Coaches **MAY** warm up pitchers anywhere. **All-Star Tournament (`Tourney Rule 3(f)`)**: Adults **STRICTLY PROHIBITED** from warming up pitchers! Any *player* warming up a pitcher anywhere must wear catcher's helmet + dangling throat guard (`Rule 1.17`). |\n| **Bases & Cleats (`Rules 1.06 & 1.11(h)`)** | Disengageable bases required; **Double First Base (`Rule 7.15`)** orange safety half used by BR on initial infield play; **metal cleats prohibited in 12U** *(permitted in 50/70, Juniors & Seniors unless turf rules restrict)*. |"
  }
};
globalThis.coachingData = coachingData;
globalThis.BACKSTOP_DATA_VERSION = "15.1";
