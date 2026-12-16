---
title: "How to review AI-generated code (6-Step Guide)"
resourceId: 242
date: "2026-12-12"
---

In this Google Cloud Tech video, YK Sugi (CS Dojo) proposes a workflow for reviewing pull requests too large to read line by line. His name comes from the YouTube description, not the captions. He compares review to eating a watermelon: a small pull request can be read whole, but a large one has to be "sliced" and examined from several angles. His demonstration uses Google's Gemini code review, Google Antigravity, and Gemini 4 Hydrogen on a pull request in a demo repository.

This summary uses English auto-generated captions with light corrections to product and file names, not an audio review. It is vendor content: the video promotes Google products, and what those products do is the presenter's demonstration, not an independent comparison. The workflow is shown on one pull request, and the video gives no evidence about how many defects each step catches.

### Key points

- **First ask whether the pull request should be this large.** For a 200,000-line pull request, Sugi first asks whether it could be split into several smaller ones or achieve the same result with much less code. Keeping pull requests small was best practice before AI and still is, whether a person or an agent loop wrote the change. The rest of the workflow is for cases where splitting is not practical. [00:00–00:49](https://www.youtube.com/watch?v=otF2zoef_b4&t=0s)
- **Step 1: automated review comments.** In his demo, Gemini reviews every open pull request and leaves comments on specific parts, which the author or reviewer then addresses and resolves. Sugi calls these "one-shot" AI review systems: useful as a first step, but often not enough on their own. [00:49–02:53](https://www.youtube.com/watch?v=otF2zoef_b4&t=49s)
- **Step 2: interactive review with a coding agent.** He asks an agent, Antigravity in the demo though he says any similar coding agent works, for a one-sentence summary of each changed file. He then asks follow-up questions about a file, such as how `fetch_repo.py` ranks candidate files, and repeats this as many rounds as needed to understand the change. [01:52–03:58](https://www.youtube.com/watch?v=otF2zoef_b4&t=112s)
- **Step 3: review the tests through a generated test map.** Besides reading tests file by file, he has the agent write a `TESTING.md` that explains how to run each suite and what each one verifies. The document gives an overview of what has been tested; the reviewer can still open individual tests or ask the agent about them. [02:53–04:46](https://www.youtube.com/watch?v=otF2zoef_b4&t=173s)
- **Step 4: a visual walkthrough of the architecture.** The Repo Walkthrough skill, which is the code in the pull request under review, turns a diff, pull request, or repository into an interactive website and video. The demo output arranges the change in layers, starting with the README and `SKILL.md` (documentation for people and for the agent), then an SVG graph and diff visualizer. He presents this as a way to understand the architecture visually; asking the agent architecture questions is the alternative. [03:58–06:51](https://www.youtube.com/watch?v=otF2zoef_b4&t=238s)
- **Step 5: automated visual QA.** He describes a system he built in which Gemini 4 Hydrogen records the website at different screen sizes, and separate Gemini 4 Hydrogen "critic" agents review the videos and screenshots. They report problems to the main agent thread, which can report them or fix them, as with overlapping elements in his example. He says this catches many bugs but does not replace clicking through the site yourself. [05:51–07:53](https://www.youtube.com/watch?v=otF2zoef_b4&t=351s)
- **Step 6: an audio review.** With a private skill he set up, he turns the pull request into a few paragraphs of summary and an audio review page that can be played at different speeds. He says you might not want to review everything in this format. His broader advice is to find the formats, such as diagrams, video, or audio, that help you see the change from different angles. [06:51–08:45](https://www.youtube.com/watch?v=otF2zoef_b4&t=411s)
- **Match end-to-end tests to the kind of application.** He closes by saying the right review and testing approach depends on the project and the pull request. For a UI-heavy web app he suggests browser-based end-to-end tests; for a CLI, end-to-end tests driven through something like tmux; for a data-heavy application, tests that cover different kinds and volumes of data. [07:53–09:15](https://www.youtube.com/watch?v=otF2zoef_b4&t=473s)

### Practical interpretation

Editorial synthesis: the workflow treats an oversized pull request as something to understand through several generated views, alongside automated comments and tests. It does not say how to decide which code still needs a person to read it, and it does not show how much each step adds. Use it as a list of review aids to try on changes that cannot be split, not as a replacement for small pull requests or risk-based human review.

Full video: [How to review AI-generated code (6-Step Guide)](https://www.youtube.com/watch?v=otF2zoef_b4).
