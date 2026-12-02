---
title: "Coding with AI: a guided starting point"
resourceId: 22
date: "2026-08-10"
---

Salvatore Sanfilippo's Italian-language playlist follows coding agents through real systems work rather than presenting one fixed workflow. Its recurring subjects are architecture, specifications, model selection, behavioral testing, local inference, the changing value of implementation work, and the human cost of supervising more work than one person can understand.

The practical thread is expert supervision: agents can generate large implementations quickly, but the human still supplies constraints, representative experiments, product judgment, and the decision about which evidence is enough.

*This guide paraphrases Italian auto-generated captions in English; the original audio and video were not independently checked.*

### Key themes

- **Automation changes where value concentrates without making coding trivial.** Sanfilippo separates implementation effort from the conceptual choices that determine what software should be, then argues that models automate part of the programming culture people built rather than erasing it [00:57–03:03](https://www.youtube.com/watch?v=Ye6UFH2LfXU&t=57s), [10:06–12:12](https://www.youtube.com/watch?v=Ye6UFH2LfXU&t=606s).
- **Review shifts toward ideas, architecture, and behavior.** Sanfilippo argues for spending less time on exhaustive line reading and more on constraints, targeted design questions, manual QA, and model-assisted testing [00:01–03:55](https://www.youtube.com/watch?v=XZZ_ddBvELc&t=1s).
- **Specifications complement source code rather than replacing it.** Mature implementations retain edge cases and interactions that natural language loses, while curated related programs can teach agents reusable implementation patterns [03:20–05:34](https://www.youtube.com/watch?v=0buzDrn0aIY&t=200s).
- **Model evaluation belongs on representative work.** In one systems-programming test, a passing suite hid ineffective complexity and semantic breakage; Sanfilippo argues that benchmark gains can overstate practical gains [12:09–15:13](https://www.youtube.com/watch?v=N-iwRfCFbHE&t=729s). In his emulator rewrite, he reports matching old/new outputs in comparison tests, yet the device remained too slow. He redirected optimization toward video emulation [37:46–40:33](https://www.youtube.com/watch?v=ohAjXWjY8Nk&t=2266s), [45:34–49:29](https://www.youtube.com/watch?v=ohAjXWjY8Nk&t=2734s).
- **A persuasive explanation is not independent evidence.** He describes challenging a strong model's plausible diagnosis with observed failure behavior before it reconsidered the conclusion [05:44–09:03](https://www.youtube.com/watch?v=WoaulxVqUUA&t=344s).
- **Behavioral QA can explore states that fixed suites miss.** Sanfilippo proposes durable QA missions for bounded agents, followed by a separate confirmation pass before a suspected failure becomes an issue [03:15–09:23](https://www.youtube.com/watch?v=SiOadQFUx2k&t=195s).
- **Supervising many agents has a human cost.** Parallel and asynchronous agents can fragment the developer's working model, extend the workday, and create chronic supervision fatigue [04:03–09:48](https://www.youtube.com/watch?v=id9QG-mQSOo&t=243s).
- **A separate read-only chat can rebuild your understanding of the code.** In an October 31, 2026 video, Sanfilippo says developers stop asking the working agent how things were built, because questions interrupt it or fill the context the next task needs, so gaps in their mental model accumulate. He keeps a second chat on the same project that must not edit anything and explains the architecture in plain terms, with its role set in a skill; a cheaper model is usually enough for explaining existing code [06:06–11:49](https://www.youtube.com/watch?v=r7KH74DtMnM&t=366s). He reports a large personal difference, not a measured one [13:50](https://www.youtube.com/watch?v=r7KH74DtMnM&t=830s). Editorial note: the explanations still come from a model, not independent evidence of how the code behaves.

### Where to start

1. [Implementation effort, software ideas, and coding agents](https://www.youtube.com/watch?v=Ye6UFH2LfXU&t=57s) for the playlist's clearest argument about what automation changes without trivializing programming.
2. [My approach to automated programming](/summaries/coding-with-agents/my-approach-to-automated-programming) for feasibility investigation, a bounded prototype, and visual checks the agent can perform.
3. [Check the ideas, not every generated line](https://www.youtube.com/watch?v=XZZ_ddBvELc&t=1s) for its sharpest review argument.
4. [Why specifications do not replace code](https://www.youtube.com/watch?v=0buzDrn0aIY&t=200s) for a concrete research-to-reference-to-implementation workflow.
5. [Automatic programming fatigue](https://www.youtube.com/watch?v=id9QG-mQSOo&t=243s) for the attention and wellbeing limits of parallel agent work.
6. [When a convincing model diagnosis is wrong](https://www.youtube.com/watch?v=WoaulxVqUUA&t=344s) for reciprocal review and the need for behavioral evidence.
7. [Testing alternative models on real systems work](https://www.youtube.com/watch?v=N-iwRfCFbHE&t=729s) for the gap between benchmarks, passing tests, and useful implementation.
8. [When local inference makes sense](https://www.youtube.com/watch?v=IoE3Hi2zpwk&t=252s) for an end-to-end view of quality, prefill, generation, privacy, control, and hardware use.

The August 16 standalone talk [The Qualities of Tomorrow’s Programmers](https://www.youtube.com/watch?v=ONeJRuhsoi4) turns the same shift in developer responsibility into practical advice on scope, system understanding, testability, reversibility, consolidation, and communication.

For the full risk-scaled acceptance workflow, read [Make the Agent Prove It](/coding/posts/make-the-agent-prove-it), or [watch the full Coding with AI playlist](https://www.youtube.com/playlist?list=PLrEMgOSrS_3cU-ndLheq6TZiO3gWTAszA).
