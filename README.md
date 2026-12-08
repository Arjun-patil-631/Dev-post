# SkyLine Sight — Cloud9 x JetBrains Hackathon 2026

**Tactical Scouting, Utility Placement & Operator Tendency Engine for VALORANT & Game Changers**

> Built for the **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026**  
> **Primary Track:** Category 1 — VALORANT / Game Changers Tactical Scouting, Utility Placement & Operator Profiler  
> **Bonus Track:** Best AI-Powered Workflow Story ([`docs/AI_WORKFLOW_STORY.md`](docs/AI_WORKFLOW_STORY.md))

---

## Problem Statement

VALORANT & Game Changers coaching staffs spend **4+ hours per match** manually scrubbing VODs to answer three high-stakes tactical questions:
1. **Where** do opponents throw high-conversion utility (Smokes, Recon Darts, Flashes, Post-Plant Molotovs), and at what exact round timestamp?
2. **Which sightlines** does the enemy AWPer / Operator anchor across Full Buy, Glass Cannon, and Save states—and how fast do they rotate after first contact?
3. **How** do economy swings across 24 rounds correlate with Spike plant sites and Operator presence?

**SkyLine Sight** turns raw GRID Series/Round/Event telemetry into an instant, interactive tactical command center—zero backend setup required.

---

## Architecture Overview

```text
+-------------------------------------------------------------------+
|                        SkyLine Sight UI                           |
|  1. Tactical Map & Utility Lab   2. Operator & Sniper Profiler    |
|  3. Match Round Timeline (1-24)  4. AI Coach Insights             |
|  5. Workflow & Methodology + 1-Click JSON/Markdown Export         |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|              src/services/gridDataProvider.ts                     |
|  +-----------------------------+-------------------------------+  |
|  | Mock GRID Dataset (Loaded)  | Live GRID GraphQL API         |  |
|  | src/data/gridMockData.ts    | (VITE_GRID_API_KEY + fallback)|  |
|  +-----------------------------+-------------------------------+  |
+-------------------------------------------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|              src/types/esports.ts (Strict TS Schema)              |
|  MapMatchData -> RoundTelemetry[24], UtilityEvent[], KillEvent[], |
|                  OperatorPlayerProfile[]                          |
+-------------------------------------------------------------------+
```

---

## Quick Start (Zero Backend Required)

Judges and analysts can launch the full interactive application immediately in **Mock GRID Dataset** mode:

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Type Check

```bash
npm run typecheck
npm run build
```

---

## Live GRID API & Optional AI Hook Configuration

To connect **SkyLine Sight** to your live GRID GraphQL endpoint or an external LLM key:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Populate your credentials:
   ```env
   VITE_GRID_API_KEY=your_grid_api_key_here
   VITE_GRID_API_URL=https://api-op.grid.gg/central-data/graphql
   VITE_LLM_API_KEY=your_optional_llm_key_here
   ```
3. Toggle **"Live GRID API"** in the header pill switcher. If no key is present or the endpoint is unreachable, the app displays a non-blocking banner and gracefully falls back to the preloaded Mock GRID Dataset.

---

## Core Modules

1. **Tactical Map & Utility Lab (`src/components/UtilityLab.tsx`)** — Custom SVG vector mini-maps for **Ascent**, **Haven**, and **Bind** with density heatmaps, origin-to-target trajectories, conversion % badges, and click-to-inspect Counter-Utility cards.
2. **Operator & Sniper Profiler (`src/components/OperatorProfiler.tsx`)** — Profiles primary AWPers (`OXY`, `zekken`, `rossy`, `johnqt`) across `Full Buy`, `Force / Glass Cannon`, and `Save / Retake` states with SVG sightline cones, First-Blood rates, and rotation timings.
3. **Match Round Timeline (`src/components/RoundTimeline.tsx`)** — Interactive 24-round horizontal scrubber showing buy types, Spike plant sites, win conditions, and Operator presence.
4. **AI Coach Insights (`src/components/AiCoachPanel.tsx`)** — Synthesizes active map/team/utility filters into a 3-column Coach Scouting Brief (*3 Exploitable Tendencies*, *Recommended Counter-Utility Plan*, *Operator Denial Protocol*).
5. **Workflow & Methodology (`src/components/MethodologyView.tsx`)** — Documents the GRID ingestion pipeline, JetBrains AI engineering workflow, and provides 1-click **JSON / Markdown Scouting Report** exports.

---

## License

MIT License — see [LICENSE](LICENSE).
