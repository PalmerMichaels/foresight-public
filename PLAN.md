# Clean-Room Implementation Plan

## Assigned Scope

- Repository: `foresight-public`
- Company concept: Foresight, on-demand consumer insights
- Implementation target: an original TypeScript consumer research dashboard using synthetic panels, survey/interview responses, trend analysis, recommendations, and mocked research-data integrations only.

## Clean-Room Boundaries

- Use only original UI, logic, names, copy, data structures, and sample data created for this repository.
- Do not use proprietary code, private data, scraped assets, confidential workflows, access-control bypasses, trademarks beyond the assigned public company name in planning/reporting context, or marketing copy from any source.
- Keep integrations mocked and local-only; no live third-party APIs, credentials, tracking pixels, or external data pulls.
- Treat all respondent, panel, survey, interview, and trend records as synthetic demo data.
- Include a visible non-regulated demo disclaimer in documentation and app output.

## Milestones

1. Create a minimal runnable TypeScript project with scripts for development, build, and validation.
2. Add synthetic consumer research seed data covering panels, survey responses, interview notes, trends, and mock integrations.
3. Implement analysis logic for segment summaries, sentiment/trend scoring, recommendations, and integration health.
4. Build an original dashboard UI that presents insights, panel coverage, trend signals, recommendations, and research feed details.
5. Add validation scripts/tests for deterministic analysis results and data quality checks.
6. Document setup, commands, architecture, and clean-room/non-regulated limitations in `README.md`.
7. Run validation, commit to `main`, push to `origin main`, and report the final SHA and status.

## Validation Plan

- `npm install`: install project dependencies from `package.json`.
- `npm run typecheck`: verify TypeScript configuration and source types.
- `npm run test`: run deterministic analysis/data quality checks.
- `npm run build`: compile the TypeScript app and bundle the dashboard.
- `git status --short`: confirm the working tree after commit/push.
