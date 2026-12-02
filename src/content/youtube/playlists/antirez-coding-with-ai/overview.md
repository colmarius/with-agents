---
title: "Coding with AI"
status: reviewed
coveredVideoIds:
  - Ye6UFH2LfXU
  - XZZ_ddBvELc
  - WoaulxVqUUA
  - ro9ZPPoajJg
  - WiJ2SaI-BtY
  - 1HTtYNaCtcM
  - IoE3Hi2zpwk
  - SiOadQFUx2k
  - jaB2cor6zWI
  - 2Jn6Z2nr-44
  - 9AjeHE_VReY
  - l6lxgYeVZqs
  - Yajmt1CeiHg
  - uxAhuNPSBuE
  - todMmp6AGCE
  - N-iwRfCFbHE
  - Yy7pRTHbbf4
  - c95W__muKyI
  - pJ11diFOjqo
  - sMl3V0vjvjE
  - NDBQq_NzxiE
  - id9QG-mQSOo
  - 0buzDrn0aIY
  - yFa1BHzkzn8
  - sJ5E7P1i5b8
  - oNhkt0kKWA8
  - mKriLwS6Kek
  - ohAjXWjY8Nk
  - r7KH74DtMnM
---

## Coverage

- Manifest: 39 entries representing 39 unique video IDs; all 39 available.
- Captured: 29 manifest entries representing 29 unique source-language transcript and summary pairs.
- Summaries: 29 unique summaries.
- Incorporated: all 29 summaries and all 29 summarized manifest entries.
- Unavailable-recorded video IDs without source-library summaries: `H5cvtoSxdxI`, `D1_wPWzNkJ4`, `rCIZflYEpEk`, `qipoQGqMCp0`, `_pLlet9Jrzc`, `b7E-4jBPUec`, `v0WVsLQo3-k`, and `9h-Way-APlM`. A transcript-provider failure does not establish deletion. Existing standalone public transcripts and summaries for `v0WVsLQo3-k` and `9h-Way-APlM` remain separate from this source-library synthesis.
- Pending video IDs: `wDinQnn9mUw` and `QobBTNIIX04`, neither captured nor summarized in this source library. An existing standalone public transcript and summary for `QobBTNIIX04` remain separate from this source-library synthesis.

## Current Thesis

- Sanfilippo argues that coding agents move the experienced developer's center of effort from producing and exhaustively reading lines toward product intent, architecture, constraints, experiments, behavioral evidence, and targeted review; the shift delegates implementation but does not eliminate the need for implementation knowledge ([summary](../../videos/Ye6UFH2LfXU/summary.md), [summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/l6lxgYeVZqs/summary.md), [summary](../../videos/WiJ2SaI-BtY/summary.md)).
- Sanfilippo treats agent choice as a portfolio decision rather than a permanent commitment: interaction speed, steerability, hard-problem reliability, cost, quotas, policy, model knowledge, and harness behavior vary independently and must be tested on the team's actual work ([summary](../../videos/c95W__muKyI/summary.md), [summary](../../videos/sMl3V0vjvjE/summary.md), [summary](../../videos/WoaulxVqUUA/summary.md), [summary](../../videos/ro9ZPPoajJg/summary.md)).
- The local-inference reports treat coding-agent quality as an end-to-end property of model, quantization, runtime, context handling, caching, tools, server compatibility, observability, and sandboxing rather than a model benchmark or tokens-per-second figure ([summary](../../videos/IoE3Hi2zpwk/summary.md), [summary](../../videos/todMmp6AGCE/summary.md), [summary](../../videos/uxAhuNPSBuE/summary.md), [summary](../../videos/9AjeHE_VReY/summary.md), [summary](../../videos/Yajmt1CeiHg/summary.md)).
- Editorial: The playlist supports an expert-supervision thesis, not autonomous correctness. Its strongest examples pair rapid generated implementation with human-supplied architecture, real-task diagnostics, tests, instrumentation, and willingness to reject plausible but unsupported output ([summary](../../videos/9AjeHE_VReY/summary.md), [summary](../../videos/N-iwRfCFbHE/summary.md), [summary](../../videos/sMl3V0vjvjE/summary.md)).

## Stable Ideas

- Sanfilippo repeatedly prioritizes ideas, architecture, behavior, and constraints over code provenance or implementation speed. A rewrite completed quickly or a patch that compiles is not thereby maintainable, safe, or conceptually sound ([summary](../../videos/Ye6UFH2LfXU/summary.md), [summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/jaB2cor6zWI/summary.md), [summary](../../videos/SiOadQFUx2k/summary.md)).
- Sanfilippo argues that specifications help agents plan, reproduce, and transfer patterns, but mature source still contains edge cases and interactions that natural language cannot fully preserve; reference implementations and the code itself remain part of the contract ([summary](../../videos/0buzDrn0aIY/summary.md), [summary](../../videos/1HTtYNaCtcM/summary.md)).
- Expert orchestration remains grounded in implementation experience. Sanfilippo's examples assign the human the architecture, task framing, constraints, experiment design, diagnosis, and product judgment even when agents write most of the code ([summary](../../videos/l6lxgYeVZqs/summary.md), [summary](../../videos/WiJ2SaI-BtY/summary.md), [summary](../../videos/9AjeHE_VReY/summary.md), [summary](../../videos/todMmp6AGCE/summary.md)).
- Editorial: Real maintenance and systems tasks expose differences that headline benchmarks miss: agents can overlook bounds errors, fail to diagnose crashes, preserve green tests while damaging semantics, or misread exact program structure ([summary](../../videos/pJ11diFOjqo/summary.md), [summary](../../videos/sMl3V0vjvjE/summary.md), [summary](../../videos/N-iwRfCFbHE/summary.md), [summary](../../videos/oNhkt0kKWA8/summary.md)).
- Sanfilippo treats steerability and progress visibility as capabilities in their own right. Fast reciprocal dialogue can support design correction, while long opaque turns, hidden reasoning phases, or persuasive defenses of a wrong diagnosis increase supervision cost ([summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/WoaulxVqUUA/summary.md), [summary](../../videos/ro9ZPPoajJg/summary.md), [summary](../../videos/Yajmt1CeiHg/summary.md)).
- Sanfilippo argues that local inference offers privacy, control, fallback capacity, and freedom to change the stack, but memory fit alone does not establish useful quality, prefill, generation, tool use, compaction, correctness, cost, or maintainability ([summary](../../videos/IoE3Hi2zpwk/summary.md), [summary](../../videos/NDBQq_NzxiE/summary.md), [summary](../../videos/N-iwRfCFbHE/summary.md)).

## Emerging Ideas

- Sanfilippo reports that Astra improved his shift-based rotation approximation by reusing intermediate shifts and generating angle-specific Z80 instructions. He also attributes framebuffer and hidden-screen-memory tricks to the model; useful collaboration does not establish historical novelty or training-data provenance ([summary](../../videos/mKriLwS6Kek/summary.md)).
- Sanfilippo's ZX2040 session separates emulator conversion, behavioral comparison, and device throughput. Matching old outputs still left a video bottleneck; he and Opus 5.5 reworked video-state tracking and rendering before reporting a combined Spectrum/C64 device. The short tests and demanding demos are not exhaustive compatibility or stability evidence ([summary](../../videos/ohAjXWjY8Nk/summary.md)).
- Sanfilippo proposes agent-driven exploratory QA: keep a mission in source control, vary realistic stateful scenarios, and hand suspected failures to a separate session for confirmation. The source presents this as a testing direction, not demonstrated coverage or an independent oracle ([summary](../../videos/SiOadQFUx2k/summary.md)).
- Sanfilippo proposes reciprocal review between strong models as a way to challenge omissions and confident mistakes, but the motivating incident also shows that behavioral evidence and human challenge—not another fluent answer alone—caused reconsideration ([summary](../../videos/WoaulxVqUUA/summary.md)).
- Sanfilippo presents related implementations, compact reference programs, project instructions, and checked specifications as a reusable culture from which agents can transfer architecture and optimization patterns without treating repository search as understanding ([summary](../../videos/0buzDrn0aIY/summary.md), [summary](../../videos/1HTtYNaCtcM/summary.md), [summary](../../videos/c95W__muKyI/summary.md)).
- Editorial: The local-agent reports suggest adapting tools to model and environment: persistent prefix caches, canonicalized requests, minimal agents for slower models, explicit progress feedback, and tighter sandboxes for smaller or less-aligned models ([summary](../../videos/uxAhuNPSBuE/summary.md), [summary](../../videos/Yajmt1CeiHg/summary.md), [summary](../../videos/2Jn6Z2nr-44/summary.md)).
- Sanfilippo proposes a second, read-only chat on the same project to rebuild the developer's mental model while the main agent works. He keeps comprehension questions out of the working session to preserve its context and avoid stopping the agent, defines the chat's role and explanation style in a skill, and says a cheaper model is usually adequate for explaining existing code. He reports a large personal difference, not a measured one ([summary](../../videos/r7KH74DtMnM/summary.md)).
- Sanfilippo identifies developer attention and wellbeing as system constraints: parallel unattended runs can create monitoring anxiety, fragmented context, chronic fatigue, and less understanding even when nominal implementation throughput rises ([summary](../../videos/id9QG-mQSOo/summary.md), [summary](../../videos/l6lxgYeVZqs/summary.md)).

## Revisions and Tensions

- Editorial: Sanfilippo's distinction between implementation effort and conceptual invention is useful for locating human responsibility, but the categories overlap: implementation can expose constraints, create new ideas, and determine whether an architecture is viable. The historical and first-person examples illustrate his thesis without measuring the contribution of either side ([summary](../../videos/Ye6UFH2LfXU/summary.md)).
- Editorial: The move away from line-by-line review increases leverage but also removes one route to understanding and defect discovery. Behavioral QA, architecture review, and agent explanations must compensate, yet model-generated explanations and tests are not independent evidence ([summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/SiOadQFUx2k/summary.md), [summary](../../videos/jaB2cor6zWI/summary.md)).
- Editorial: The read-only explanation chat (2026-10-31) answers the loss of a working model described on 2026-02-17 (id9QG-mQSOo [00:02:14]-[00:03:10]) and the 2026-07-13 advice to ask the agent how components work (XZZ_ddBvELc [00:02:51]-[00:03:55]) with more model output. It can rebuild understanding and keep waiting time inside one project, but an explanation from the same or a cheaper model is not independent evidence of how the code behaves ([summary](../../videos/r7KH74DtMnM/summary.md), [summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/id9QG-mQSOo/summary.md)).
- Editorial: Agent acceleration can make programming more exploratory and preserve manual work for invention, learning, or aesthetics, while also encouraging overproduction, fragmented attention, and chronic supervision fatigue ([summary](../../videos/1HTtYNaCtcM/summary.md), [summary](../../videos/WiJ2SaI-BtY/summary.md), [summary](../../videos/id9QG-mQSOo/summary.md)).
- Editorial: Informal comparisons split interaction agility from hard-problem reliability: Claude Code is reported as faster and easier to direct, Codex as more persistent or dependable on difficult systems problems, and Fable as potentially stronger but costly and opaque during long turns ([summary](../../videos/sMl3V0vjvjE/summary.md), [summary](../../videos/WoaulxVqUUA/summary.md), [summary](../../videos/ro9ZPPoajJg/summary.md)).
- Editorial: Several summaries describe smaller and open-weight models as useful for bounded local tasks, yet exact structural tests and real optimization work still show material gaps from larger or frontier systems. Scale, training, quantization, harness, and task selection remain confounded ([summary](../../videos/NDBQq_NzxiE/summary.md), [summary](../../videos/Yy7pRTHbbf4/summary.md), [summary](../../videos/sJ5E7P1i5b8/summary.md), [summary](../../videos/oNhkt0kKWA8/summary.md), [summary](../../videos/N-iwRfCFbHE/summary.md)).
- Editorial: The controlled study summarized by Sanfilippo reports weaker conceptual learning with AI assistance and no significant completion-time gain in its setting, while his `flux2.c` example reports unusually broad output from experienced supervision. The anecdote does not rebut the study, and the study does not settle long-term expert workflows ([summary](../../videos/yFa1BHzkzn8/summary.md)).
- Editorial: Local stacks increase control and may reduce provider dependence, but model-specific kernels, quantizations, cache formats, agent conventions, and hardware targets also create maintenance, migration, correctness, and security obligations ([summary](../../videos/IoE3Hi2zpwk/summary.md), [summary](../../videos/9AjeHE_VReY/summary.md), [summary](../../videos/2Jn6Z2nr-44/summary.md)).

## Practical Implications

- Editorial: Match delegation and review depth to project criticality. State architecture and invariants before implementation, keep a behavioral reference where possible, and retain line-level or independent review where failure impact warrants it ([summary](../../videos/0buzDrn0aIY/summary.md), [summary](../../videos/XZZ_ddBvELc/summary.md), [summary](../../videos/SiOadQFUx2k/summary.md)).
- Editorial: Test agents on representative repository tasks with preserved prompts, tool access, versions, settings, patches, tests, and repeated runs. A single impressive fix or failure should guide follow-up experiments, not a universal model ranking ([summary](../../videos/pJ11diFOjqo/summary.md), [summary](../../videos/sMl3V0vjvjE/summary.md), [summary](../../videos/N-iwRfCFbHE/summary.md)).
- Editorial: Maintain enough portability to compare providers and models, but count the subscriptions, evaluation effort, context switching, policy differences, and harness-specific behavior that make a nominally low switching cost nonzero ([summary](../../videos/c95W__muKyI/summary.md), [summary](../../videos/WoaulxVqUUA/summary.md)).
- Editorial: Bound parallel work by the human's capacity to preserve a working model of each project. Use unattended agents for narrow searches or experiments, then return results to an informed review loop instead of treating concurrency as free throughput ([summary](../../videos/id9QG-mQSOo/summary.md), [summary](../../videos/l6lxgYeVZqs/summary.md)).
- Editorial: Evaluate a local coding stack end to end: model quality, quantization loss, prefill and generation, context growth and reuse, tool syntax, compaction, sandboxing, observability, hardware cost, cache correctness, and maintainability all belong in the acceptance criteria ([summary](../../videos/IoE3Hi2zpwk/summary.md), [summary](../../videos/todMmp6AGCE/summary.md), [summary](../../videos/uxAhuNPSBuE/summary.md), [summary](../../videos/Yajmt1CeiHg/summary.md)).
