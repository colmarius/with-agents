---
title: "Un trucco per evitare di non capirci più nulla"
videoId: r7KH74DtMnM
sourceUrl: "https://www.youtube.com/watch?v=r7KH74DtMnM"
publishedAt: "2026-10-31T08:00:04Z"
sourceLanguage: it
summaryLanguage: en
captionKind: auto-generated
status: reviewed
---

*All English wording below is an editorial translation/paraphrase of the Italian auto-generated captions; nothing is a verbatim quotation.*

Salvatore Sanfilippo addresses a cost of delegating implementation to coding agents: as a project grows, the developer's mental model of how it works can erode until it limits their ability to improve it or fix it in a crisis. His remedy is a second, read-only chat on the same project that exists only to explain the implementation to the human while the main agent keeps working. [00:02:57]-[00:05:03], [00:07:57]-[00:09:51]

He presents this as a simple practice from his own recent work, not as a measured result. [00:13:50]

## Key Ideas

- **Delegation frees attention, but the developer still needs a working model.** Sanfilippo says automatic programming lets a developer run large, complicated projects without remembering every implementation detail, including code they did not write. To keep managing the project, the developer still needs to know enough to judge when something can be improved, when it is wrong, and where a problem probably comes from. Borrowing the language of *The Mythical Man-Month*, he calls this controlling the concepts. The freed attention can go to features and user experience; his example is the phone recording and editing app he is using, with microphone auto-selection from a preference list and a bookmark button for marking cuts. [00:00:02]-[00:02:04]
- **The model erodes as the project grows, and the cost depends on the application.** Each instruction leaves details the developer forgets or never learned, because they delegated work they trusted the agent to do. He says a desktop program, a CAD tool, or a recording app rarely has severe bugs that must be fixed immediately. Internet-facing, often mission-critical services are different: when something breaks, the agent can help, but the developer needs a rough idea of how the system works to fix it quickly and avoid serious mistakes. Forgotten details often explain why a limit exists, whether it can be removed, and which component has failed. [00:02:57]-[00:05:03]
- **Asking questions in the working chat has costs, so developers stop asking.** Asking the agent for a short architecture document with the main sections, or for how a feature was implemented, fills these gaps and often leads him to propose improvements. In the main chat, though, he avoids interrupting the agent or keeping it idle. He also prefers to send the next task as a direct follow-up after a session ends. His explanation is that models see the start and end of the context most clearly because of limits in the attention mechanism, so a direct follow-up avoids filling the chat with material that serves only the developer's understanding. This is his explanation of model behavior, not a result he measures in the video. The working chat is too valuable in both time and context space, so the gaps accumulate. [00:06:06]-[00:07:57]
- **Open a second, read-only chat for explanations.** In the second chat he tells the model it is in the project, must not write or change anything, and that another agent is working on the code; the chat exists so he can understand the architecture and how each part works. Because these instructions repeat for every such chat, he considers this one of the few cases where a skill file is worth writing. The skill can say that details which no longer match the model's earlier reading probably mean the other agent edited the code, so it should look again. [00:08:47]-[00:09:51]
- **Shape the explanations for the human reader.** The skill can require answers without jargon that help a person build a mental model, short side explanations for specialized details, and no digressions into unnecessary detail. It can also list topics the developer already knows well, so the model skips them unless asked. [00:09:51]
- **The second chat can be used freely and with a cheaper model.** He says the explanation chat can be used as much as needed without slowing the project or degrading the main model's performance. With a subscription quota, such as a €100-per-month ChatGPT plan that runs short by the end of the week, a lighter model can answer the questions. A less capable model may fail to implement a complicated change but is usually able to explain an existing implementation, so he would use Sol rather than spend Astra tokens, or an even lighter model depending on the project's complexity. [00:09:51]-[00:11:49]
- **It gives waiting time a use inside the same project.** While the main agent works, he says most developers now fill the wait with other projects, email, or news, and he warns against overdoing parallel projects. When he is fully focused on one project, the explanation chat lets him stay in its flow: ask how a finished feature was built, discuss improvements, or probe a bug or limit he already suspects, then return to the main chat. He uses a hook in Claude that plays an audio message when Claude is waiting for input; a visual notification would also work. [00:11:49]-[00:13:50]
- **He adopted the practice recently and reports a large difference.** He calls the trick trivial but says doing it or not changes the result a great deal. He skips it during the first hours of a project, when he is iterating quickly, and opens the second chat once the main agent starts longer features. He says it has changed how well he understands details that he had previously left to Opus or Astra. [00:13:50]

## Practical Implications

- Editorial: Separate the chat that advances the work from the chat that explains it. The working session keeps its context for the next task, while comprehension questions go to a session that has no permission to edit. [00:07:57]-[00:09:51]
- Editorial: Write the read-only role, expected explanation style, and the reader's existing knowledge into a reusable skill rather than retyping them for each project. [00:08:47]-[00:09:51]
- Editorial: Spend the most effort on maintaining this model for systems that may need urgent diagnosis in production, which is the case Sanfilippo uses to motivate the practice. [00:04:00]-[00:05:03]

## Questions and Tensions

- Editorial: An explanation from a model, including a cheaper one, can be wrong or out of date while another agent is changing the code. Sanfilippo describes asking it to recheck mismatched details, but does not describe how he verifies the explanations against code or behavior. [00:08:47], [00:10:47]
- Editorial: His claims that the working chat performs better with a direct follow-up, and that the trick makes a large difference, are first-person judgments without a comparison or measurement in the video. [00:07:03], [00:13:50]
- Editorial: The practice keeps idle time inside one project, but it is still a second conversation to manage. The video does not say when the explanation chat itself becomes a distraction. [00:11:49]-[00:12:55]

## Source

- Original video: https://www.youtube.com/watch?v=r7KH74DtMnM
- Captured Italian auto-generated captions: [transcript.md](./transcript.md)
