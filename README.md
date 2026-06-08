# Consumer Signals Studio

Clean-room TypeScript demo for the assigned `foresight-public` scope: on-demand consumer insights using synthetic panels, survey/interview responses, trend analysis, recommendations, and mocked research-data integrations only.

## What This Includes

- A runnable Vite + TypeScript dashboard rendered from original DOM/CSS code.
- Synthetic consumer panel members, survey responses, interview notes, trend signals, and mocked integration status in `src/data/syntheticResearch.ts`.
- Deterministic insight logic in `src/insights.ts` for segment readouts, trend ranking, recommendations, and data validation.
- Vitest checks for data quality and analysis output.
- A visible clean-room disclaimer in the app and this README.

## Clean-Room And Non-Regulated Disclaimer

This repository is an original public-concept implementation. It uses synthetic demo data and mocked local integrations only. It does not contain proprietary code, private data, scraped assets, confidential workflows, production credentials, third-party data access, access-control bypasses, regulated advice, or production market-research recommendations.

The dashboard output is for software demonstration and validation only. Do not use it as a production analytics system or as a substitute for qualified research, legal, compliance, privacy, or business review.

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Validation Commands

```bash
npm run typecheck
npm run test
npm run build
```

Optional focused data validation:

```bash
npm run validate:data
```

## Project Structure

- `PLAN.md`: clean-room scope, milestones, and validation plan.
- `src/data/syntheticResearch.ts`: seed/sample data fixtures.
- `src/insights.ts`: reusable analysis and validation logic.
- `src/main.ts`: dashboard rendering entry point.
- `src/styles.css`: original responsive dashboard styling.
- `tests/`: Vitest validation coverage.

## Mocked Integrations

All integrations are local fixture records. They simulate survey intake, interview transcript parsing, commerce pulse summaries, and community-feed tags without making external network calls or requiring credentials.
