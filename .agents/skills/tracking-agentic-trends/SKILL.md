---
name: tracking-agentic-trends
description: "Runs the monthly update of the trend pages at /coding/trends from the month's library additions. Use when asked to update or extend the trend data. Triggers on: update trends, monthly trends, agentic coding trends, trend patterns."
---

# Tracking agentic trends

The index opens with an opinionated direction, a "what changed" box, and one line per pattern with its status. Each pattern has its own page: a month-by-month timeline of claims, the evidence against the pattern, and a link from every claim to the summary it comes from. The data is `src/data/trends/coding.ts`; its shape is in `src/types/trends.ts`. Run one update per calendar month, after that month's resource refreshes have landed.

## Rules the data must keep

- Every claim cites one summary by its collection ID, such as `coding-with-agents/how-ramp-builds-with-ai`. A source without a public summary cannot be cited.
- Timeline evidence belongs to the month of its summary's `addedDate`. An older source can support a counter-signal or a watch item, but not a later month.
- A pattern's `slug` is its URL. Keep it when the title changes.
- `npm test` and the build both fail on an unknown summary ID, a month mismatch, or a direction point that names an unknown pattern. The error names the pattern and month.

## Workflow

1. **Gather the month's additions.** `updated` in the data file is the day of the last run. List the new month:

   ```sh
   node .agents/skills/tracking-agentic-trends/scripts/list-additions.mjs 2027-01
   ```

   Each line is the added day, the catalogs, the summary ID, and the title. Note anything that distorts the month, such as a backfill of old videos, for the month's `note`.

2. **Research independently.** Give the list and the current pattern titles to three researchers on different models, as subagents or threads. Each reads the summaries themselves, not the titles, and none sees another's report. Ask each for:
   - per existing pattern: what the month adds, with the exact figure or statement and the summary ID, or "nothing new";
   - evidence against any pattern, from this month or an earlier one;
   - candidate patterns that no existing pattern covers.

   Do not tell them what you expect to find.

3. **Aggregate.** Keep a finding that two researchers report, or that one reports and you confirm in the summary. Then, for each pattern:
   - Add a timeline entry for the month with a headline that says what changed in that month, and one to three evidence items. Add no entry for a quiet month; the page shows the gap.
   - Rewrite `summary` so it states where the pattern stands now.
   - Set `status`: `growing` when the month adds supporting evidence, `contested` when credible evidence now points both ways, `steady` when little changed. It is an editorial call; say why in the summary.
   - Add counter-signals. A pattern page without any says so, which is better than a weak one.
   - Put a candidate pattern in `watching`. Move it to `patterns` once summaries added in two different months support it.

   Revise `direction` last. It is the opinionated read at the top of the index: one thesis sentence, a few points that each name the patterns supporting them, and one piece of advice. Change it only when the month's evidence moves it, and keep it short enough to read in a minute.

4. **Fact-check every new claim against its summary.** Open the cited summary and find the sentence that supports each name, number, and qualifier in the claim. Keep the summary's own limits: who made the claim, whether a figure is first-party, an anecdote, or unchecked. Reword or drop a claim the summary does not support; the researchers' reports are not evidence.

5. **Update the data.** Add the month to `months` with two to four `changes` (what this update changed, one line each), set `updated`, and load [writing-plainly](../writing-plainly/SKILL.md) for the wording. To start another context, add `src/data/trends/<context>.ts` and register it in `src/data/trends/index.ts`; its pages and its section on the home and context pages follow from that.

## Verification

- Run the [README development checks](../../../README.md#development): lint, `astro check`, content guard, build, then tests.
- Follow the root `AGENTS.md` orb proof loop. Open `/coding/trends`, each changed pattern page, `/`, and `/coding` at desktop width and at 360px, and inspect the screenshots.
- On the rendered pages, follow three new claims to their summaries and confirm each one there.
- Report the month's addition count, the patterns that changed, anything promoted from `watching`, and the claims you dropped in fact-checking.
