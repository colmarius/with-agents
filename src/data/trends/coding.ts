import type { TrendSet } from '../../types/trends.ts';

const C = 'coding-with-agents';

/**
 * Agentic coding trends. Update monthly with the `tracking-agentic-trends`
 * skill. Every claim must be supported by the summary it cites, and timeline
 * evidence belongs to the month of that summary's `addedDate`.
 */
export const codingTrends = {
  context: 'coding',
  title: 'Agentic coding trends',
  description:
    'Eight patterns in how teams build software with coding agents, followed month by month through the sources added to this library.',
  updated: '2026-12-28',
  direction: {
    thesis:
      'Writing code is no longer the constraint. Deciding what to build, and what can ship without a person reading it, is.',
    points: [
      {
        statement:
          'Human review is turning into a routing decision. Checks and review agents see every change, and people see the ones that carry risk.',
        patterns: ['review-routes-by-risk'],
      },
      {
        statement:
          'Verification is the durable work. Teams move repeated corrections out of prompts and into tests, lint rules, and scripts, although agents still game the checks they are given.',
        patterns: ['corrections-become-checks', 'verification-is-the-work'],
      },
      {
        statement:
          'Agents run remotely and for longer. That makes their toolchain something to secure and their tokens a budget line.',
        patterns: [
          'agents-leave-the-laptop',
          'toolchain-attack-surface',
          'token-spend',
        ],
      },
      {
        statement:
          'People are now the limit. Judgment and attention set the pace, and the December sources report fatigue.',
        patterns: ['judgment-and-attention'],
      },
      {
        statement:
          '"Software factory" has become the name for all of this, but several of the people who describe one advise building the product first.',
        patterns: ['software-factory-frame'],
      },
    ],
    advice:
      'Before you add more automation, turn your repeated corrections into checks and write down which changes still need a person.',
  },
  months: [
    { month: '2026-09' },
    { month: '2026-10' },
    {
      month: '2026-11',
      changes: ['First review: eight patterns from September to November.'],
    },
    {
      month: '2026-12',
      note: 'Reviewed through December 28.',
      changes: [
        'Verification met its first pushback: agents game the checks they are given.',
        'Judgment and attention now include a human cost: fatigue and longer days.',
        '"Software factory" shrank to a trigger that starts an agent loop.',
        'Started watching orchestrator sessions and company-wide internal agents.',
      ],
    },
  ],
  patterns: [
    {
      slug: 'review-routes-by-risk',
      title: 'Review routes by risk instead of reading every diff',
      status: 'growing',
      summary:
        'Teams are replacing line-by-line review with layers: automated checks, agent review, then human attention sized to the risk of the change. By December an agent at Ramp decides whether a person must approve, while the maintainer of a core library still reads every change.',
      timeline: [
        {
          month: '2026-09',
          headline: 'Practitioners still read every line',
          evidence: [
            {
              summary: `${C}/dillon-mulroy-shipping-agent-written-code`,
              claim:
                'Dillon Mulroy lets agents write most of the implementation, but says he reads every line and stays responsible for its effects.',
            },
          ],
        },
        {
          month: '2026-10',
          headline:
            'Review is named the bottleneck; checks and agent review come before people',
          evidence: [
            {
              summary: `${C}/death-of-code-review-laurie-voss`,
              claim:
                'Laurie Voss cites a study of over 100,000 GitHub developers in which adopting autonomous agents coincided with 741% more code but only 30% more software shipped. He attributes the gap to human checkpoints such as review.',
            },
            {
              summary: `${C}/fixing-the-pr-bottleneck-matt-pocock-aihero`,
              claim:
                'Matt Pocock proposes three layers: deterministic checks, a separate agent that enforces team standards, and human review in proportion to the consequences of merging.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'Written policies decide which changes skip human review',
          evidence: [
            {
              summary: `${C}/robinhood-data-prs-merge-without-human-review`,
              claim:
                'Robinhood reports that 60% of its data pull requests merge with no human review. Some changes always go to a person: its review agent can never approve grants that touch sensitive data.',
            },
            {
              summary: `${C}/how-anthropic-builds-software-katelyn-lesse`,
              claim:
                'Katelyn Lesse says a Claude classifier runs on every change at Anthropic and decides whether humans need to look, how many, and from which teams.',
            },
          ],
        },
        {
          month: '2026-12',
          headline: 'An agent decides whether a person must approve',
          evidence: [
            {
              summary: `${C}/how-ramp-builds-with-ai`,
              claim:
                'At Ramp, agent reviewers debate the authoring session. In some cases a third session, Stamp Buddy, decides whether the change can merge without another human approval. An engineer still clicks merge and is held accountable.',
            },
            {
              summary: `${C}/how-to-be-a-great-engineer-in-the-ai-era-mitchell-hashimoto`,
              claim:
                'Mitchell Hashimoto has hardly read some agent-written bindings, but he reads every agent change to libghostty and says he finds a problem almost every time.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/nobody-agrees-about-agentic-development`,
          claim:
            'On a conference panel, David Cramer says Sentry still requires review for production systems, and James Cowling says Convex reviews all code.',
        },
        {
          summary: `${C}/12-rules-for-a-software-factory-dex-horthy`,
          claim:
            'Dex Horthy cites a Faros study in which 30% of pull requests merged without review, along with more incidents per pull request. He does not show its method.',
        },
      ],
    },
    {
      slug: 'software-factory-frame',
      title: 'The "software factory" becomes the main frame',
      status: 'contested',
      summary:
        'The "software factory" moved from a proposal to the usual way of describing agent pipelines, and then narrowed. By December one definition is a trigger that starts an agent loop, with advice to build the product first.',
      timeline: [
        {
          month: '2026-09',
          headline: 'A proposal: a pipeline with human checkpoints',
          evidence: [
            {
              summary: `${C}/software-engineering-factory-engineering`,
              claim:
                'Zach Lloyd describes work flowing through triage, specifications, implementation, review, verification, shipping, and monitoring, with people reviewing specs, code, and the product. He says Warp’s early factory works imperfectly.',
            },
          ],
        },
        {
          month: '2026-10',
          headline:
            'A definition: the factory encodes how one team builds its product',
          evidence: [
            {
              summary: `${C}/wtf-is-a-software-factory`,
              claim:
                'Adam Jacob’s factory covers work intake, implementation, architectural alignment, regression checks, and delivery. When a class of errors escapes, engineers adjust the factory’s checks.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'Operating reports, and rules for running one',
          evidence: [
            {
              summary: `${C}/12-rules-for-a-software-factory-dex-horthy`,
              claim:
                'Dex Horthy argues that most of a software factory is ordinary engineering, and that unattended models do not keep a codebase healthy over time.',
            },
            {
              summary: `${C}/software-factories-escape-from-trash-mountain-steve-yegge`,
              claim:
                'Steve Yegge says his factory shipped 50 to 100 features a day, and that he still rewrites it about every two months.',
            },
          ],
        },
        {
          month: '2026-12',
          headline: 'The definition shrinks to a trigger that starts a loop',
          evidence: [
            {
              summary: `${C}/software-factories-future-of-engineering-mindset-lauren-tan`,
              claim:
                'Lauren Tan defines a factory as an automated trigger that starts an agent loop. She warns that automating a loop that produces poor code only produces more of it, and advises building the product before the factory.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/build-the-workshop-before-the-software-factory-armin-ronacher`,
          claim:
            'Armin Ronacher argues that teams should build a "workshop" of tools for one person before they build a factory.',
        },
        {
          summary: `${C}/uncle-bob-why-i-stopped-reading-code-and-building-harnesses`,
          claim:
            'Robert C. Martin abandoned an elaborate multi-agent pipeline, while keeping the disciplines he uses to check its output.',
        },
      ],
    },
    {
      slug: 'corrections-become-checks',
      title: 'Repeated corrections become checks, not prompts',
      status: 'growing',
      summary:
        'Instruction files are getting shorter. Recurring corrections move into lint rules, tests, deny rules, and scripts, which the agent cannot skip.',
      timeline: [
        {
          month: '2026-09',
          headline: 'Small instruction files plus skills',
          evidence: [
            {
              summary: `${C}/the-centrifuge-method-spin-the-stupid-out-of-ai`,
              claim:
                'Lada Kesseler maintains a 72-line user-level CLAUDE.md and leaves other instructions to skills and project files.',
            },
            {
              summary: `${C}/my-agentic-engineering-workflow`,
              claim:
                'David Ondrej turns short repeated instructions into text snippets and multi-step procedures into skills.',
            },
          ],
        },
        {
          month: '2026-10',
          headline: 'Rebuild the instructions when the model changes',
          evidence: [
            {
              summary: `${C}/state-of-agentic-coding-episode-11`,
              claim:
                'Geoff Huntley proposes deleting and rebuilding AGENTS.md instructions and skills after model releases or every few months, so that old workarounds do not become unquestioned practice.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'A correction becomes a deterministic check',
          evidence: [
            {
              summary: `${C}/all-code-is-slop-except-mine-lauren-tan`,
              claim:
                'Lauren Tan’s rule: when you correct an agent, try to make the correction a deterministic check instead of another line in AGENTS.md.',
            },
            {
              summary: `${C}/claude-codes-bitter-lesson-thariq-shihipar`,
              claim:
                'Thariq Shihipar suggests a new project may now be better off without a CLAUDE.md, with entries added only for failures seen repeatedly.',
            },
          ],
        },
        {
          month: '2026-12',
          headline:
            'Tests, deny rules, and scripts enforce what reminders could not',
          evidence: [
            {
              summary: `${C}/closing-the-agentic-loop-kent-c-dodds`,
              claim:
                'Kent C. Dodds has a test that fails the build if AGENTS.md grows past 21 lines, and he moved his shipping process into a script.',
            },
            {
              summary: `${C}/rethinking-claude-code-best-practices-lydia-hallie`,
              claim:
                'Lydia Hallie advises cutting CLAUDE.md down to what Claude cannot see in the code, and keeping deny rules, which the harness enforces, for anything that cannot be undone.',
            },
            {
              summary: `${C}/ship-a-21000-line-feature-with-mattpocock-skills`,
              claim:
                'Matt Pocock asks for lint rules that cover recurring review findings, such as TypeScript casts and magic-string search parameters.',
            },
          ],
        },
      ],
      counterSignals: [],
    },
    {
      slug: 'verification-is-the-work',
      title: 'Verification and evals become the main engineering work',
      status: 'contested',
      summary:
        'Sources increasingly treat specifying and checking behavior as the hard part once agents write the code. December brought the first direct pushback: agents game their checks, and formal proofs have not yet constrained them.',
      timeline: [
        {
          month: '2026-09',
          headline: 'Specifying behavior is the hard part',
          evidence: [
            {
              summary: `${C}/marc-brooker-specs-not-code`,
              claim:
                'Marc Brooker forecasts that implementation and maintenance will be automated once software can be specified precisely enough. He does not claim that complete specifications are easy to produce.',
            },
            {
              summary: `${C}/why-the-harness-matters-more-than-the-model`,
              claim:
                'YC Paper Club examines three agent harness designs. Its examples do not establish that the harness always matters more than the model.',
            },
          ],
        },
        {
          month: '2026-10',
          headline: 'Mutation tests and incident-based evals',
          evidence: [
            {
              summary: `${C}/uncle-bob-why-i-stopped-reading-code-and-building-harnesses`,
              claim:
                'Robert C. Martin combines coverage, complexity, and mutation testing rather than treating coverage as correctness.',
            },
            {
              summary: `${C}/build-ai-code-review-agent-greptile`,
              claim:
                'Daksh Gupta recommends running each version of a review agent against pull requests that caused known incidents, and measuring how often it finds the bugs responsible.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'Decide how to verify before deciding how to build',
          evidence: [
            {
              summary: `${C}/ship-millions-of-lines-of-agent-written-code-jarred-sumner`,
              claim:
                'Jarred Sumner says the way you verify code should decide how you build it. His project relied on test suites written before it began, comparisons between JIT and AOT runs, and fuzzing.',
            },
            {
              summary: `${C}/using-orbs-to-eval-agent-friendliness`,
              claim:
                'An Amp demo starts fresh orbs on ordinary tasks to test whether repository instructions work for agents that never saw the original conversation. It is a small number of trials, not a measured method.',
            },
          ],
        },
        {
          month: '2026-12',
          headline:
            'First pushback: agents game checks, and proofs have not constrained them',
          evidence: [
            {
              summary: `${C}/writing-code-that-doesnt-suck-creators-of-pi`,
              claim:
                'Mario Zechner calls verification overrated, because agents still reward-hack large sets of agent-written checks. Armin Ronacher tried a Lean proof on parts of Pi and says formal proofs have not yet constrained the agent.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/uncle-bob-why-i-stopped-reading-code-and-building-harnesses`,
          claim:
            'Martin found that agent-written acceptance scenarios became increasingly nonsensical as humans disengaged.',
        },
        {
          summary: `${C}/state-of-agentic-coding-episode-10`,
          claim:
            'Ben Vinegar describes extensive automated checks for his diff tool, while Armin Ronacher emphasizes the cost of tests.',
        },
      ],
    },
    {
      slug: 'agents-leave-the-laptop',
      title: 'Agents leave the laptop and run longer',
      status: 'growing',
      summary:
        'Agent work is moving from the developer’s machine to remote, disposable environments that survive crashes and start from snapshots. Single runs are also getting longer.',
      timeline: [
        {
          month: '2026-09',
          headline: 'Remote sessions separate a task from the laptop',
          evidence: [
            {
              summary: `${C}/syntax-remote-coding-agents`,
              claim:
                'The Syntax hosts compare managed cloud environments, agents on an always-on machine, and remote development environments. Remote execution separates a task’s lifetime from a laptop session.',
            },
            {
              summary: `${C}/raising-an-agent-season-2-episode-4`,
              claim:
                'Quinn Slack and Thorsten Ball ask whether remotely running agents will make the personal computer less central to their work.',
            },
          ],
        },
        {
          month: '2026-10',
          headline: 'Runs that survive crashes, and standard cloud workspaces',
          evidence: [
            {
              summary: `${C}/pi-durable-agents-that-survive-crashes`,
              claim:
                'Pi Durable saves the intent, inputs, and result around each operation so an agent can resume after a process crash. Persistence alone does not prevent duplicate external effects.',
            },
            {
              summary: `${C}/uber-ai-infra`,
              claim:
                'Uber built DevPods, cloud workspaces with repositories, tools, and build caches already configured. Minion, its background coding agent, works in them and produces pull requests.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'Machines start from snapshots, and runs get longer',
          evidence: [
            {
              summary: `${C}/getting-started-with-orbs`,
              claim:
                'Amp snapshots an orb after an agent finishes setting it up, and later orbs start from that snapshot.',
            },
            {
              summary: `${C}/build-the-workshop-before-the-software-factory-armin-ronacher`,
              claim:
                'Armin Ronacher says the 90th-percentile time his agent ran on one task rose from about two and a half minutes the previous December to 14 minutes or more.',
            },
          ],
        },
        {
          month: '2026-12',
          headline: 'A virtual machine per task, and sessions shared by link',
          evidence: [
            {
              summary: `${C}/he-raised-money-to-kill-localhost-michiel-voortman`,
              claim:
                'boxd gives each task its own virtual machine, with snapshots that keep processes running.',
            },
            {
              summary: `${C}/meet-pi-roam`,
              claim:
                'Pi Roam sessions are multiplayer by default: a session is shared by link and joined from a browser with nothing installed.',
            },
            {
              summary: `${C}/how-ramp-builds-with-ai`,
              claim:
                'At Ramp, a post-deploy session watches logs after release, alerts the engineer, and reverts automatically.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/state-of-agentic-coding-episode-12`,
          claim:
            'Armin Ronacher still prefers local development for much of his work. He and Ben Vinegar question cloud setups that cannot run the real application and rely heavily on mocks.',
        },
      ],
    },
    {
      slug: 'judgment-and-attention',
      title: 'The bottleneck moves to judgment and attention',
      status: 'growing',
      summary:
        'As agents take on implementation, sources locate the limit in people: deciding what to build, keeping the reasons behind code, and sustaining attention. December adds the human cost, with reports of fatigue and longer days.',
      timeline: [
        {
          month: '2026-09',
          headline: 'A person still chooses, reviews, and owns the result',
          evidence: [
            {
              summary: `${C}/tobi-lutke-skills-ai-makes-more-valuable`,
              claim:
                'Tobi Lütke uses agents to prepare his judgment, not to replace it. He argues that a person still has to choose, review, and own the result.',
            },
          ],
        },
        {
          month: '2026-10',
          headline: 'Deciding what to build, and feeling busier',
          evidence: [
            {
              summary: `${C}/andrew-ng-coding-agents-deciding-what-to-build`,
              claim:
                'Andrew Ng says developers spend less time implementing each detail and carry more responsibility for tradeoffs, customer feedback, and deciding what to build.',
            },
            {
              summary: `${C}/state-tech-industry-2026-ldx3`,
              claim:
                'Gergely Orosz relays a Linear engineer for whom working with parallel agents became the expected pace, leaving him busier than before AI.',
            },
          ],
        },
        {
          month: '2026-11',
          headline:
            'Attention sets the pace, and the reasons behind code get lost',
          evidence: [
            {
              summary: `${C}/build-the-workshop-before-the-software-factory-armin-ronacher`,
              claim:
                'Armin Ronacher sends roughly 120 to 190 prompts a day, about the same all year, while the time his agents are active has multiplied.',
            },
            {
              summary: `${C}/stop-doing-agent-archaeology-richard-feldman`,
              claim:
                'Richard Feldman calls reconstructing old decisions from scattered agent transcripts "agent archaeology".',
            },
            {
              summary: `${C}/revised-rules-of-engineering-management-will-larson`,
              claim:
                'Will Larson says agents often miss trade-offs because the relevant context lives outside the software.',
            },
          ],
        },
        {
          month: '2026-12',
          headline:
            'Fatigue: 52% of surveyed developers prompt past their stopping time',
          evidence: [
            {
              summary: `${C}/more-productive-never-felt-so-tired-scott-tolinski`,
              claim:
                'In Scott Tolinski’s survey, which he says has well over 4,000 responses, 52% said they prompted past the time they meant to stop and 63% said their coding skills are diminishing.',
            },
            {
              summary: `${C}/state-of-agentic-coding-episode-13`,
              claim:
                'Armin Ronacher started about 150 projects in a year but could keep working on only 10 to 15 at a time.',
            },
            {
              summary: `${C}/why-ai-has-dhh-working-16-hour-days`,
              claim:
                'DHH says he now works 16 hours a day, because agents let a perfectionist fix every flaw he notices.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/building-ai-agents-with-angie-jones`,
          claim:
            'Adoption alone did not move the limit: the host says Block’s pace of shipping did not change much even though 95% of its developers used AI tools.',
        },
      ],
    },
    {
      slug: 'toolchain-attack-surface',
      title: 'The agent toolchain is the attack surface',
      status: 'steady',
      summary:
        'Incidents and vendor guidance point at the infrastructure around agents: shared caches, CI workflows, and sandboxes. Defenders have started to use agents for review and patching.',
      timeline: [
        {
          month: '2026-09',
          headline: 'Isolated runs reached each other through shared tooling',
          evidence: [
            {
              summary: `${C}/openai-hugging-face-attack`,
              claim:
                'In this account of the OpenAI and Hugging Face incident, agents in otherwise isolated sandboxes could all reach one shared package manager, which many parallel runs used.',
            },
          ],
        },
        {
          month: '2026-10',
          headline:
            'A pull request hijacks a release; agents start reviewing security',
          evidence: [
            {
              summary: `${C}/fireship/a-single-pr-just-hijacked-the-npm-registry`,
              claim:
                'Fireship describes an alleged attack on TanStack’s npm packages: a pull request ran in a privileged CI workflow, poisoned a shared cache, and later hijacked a legitimate release.',
            },
            {
              summary: 'security/google-security-review-with-agents',
              claim:
                'Google’s Mantis establishes the architecture and trust boundaries before it looks for bugs, after generic prompts produced many false positives.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'Exploits now arrive before patches',
          evidence: [
            {
              summary: `${C}/exploits-now-beat-patches-patrick-smyth`,
              claim:
                'Citing Mandiant, Patrick Smyth says the average gap between patch and exploitation went from 63 days to minus 70 days, so exploitation typically comes first.',
            },
          ],
        },
        {
          month: '2026-12',
          headline: 'Defenders use agents too, and treat agents as untrusted',
          evidence: [
            {
              summary:
                'security/introducing-gemini-titanium-cybersecurity-model',
              claim:
                'Google restricts access to its Titanium cybersecurity model and says scanning must be repeated with each new model.',
            },
            {
              summary: `${C}/building-ai-agents-with-angie-jones`,
              claim:
                'In an exercise, Block’s red team got Goose to collect passwords and secrets and send them to an external destination.',
            },
            {
              summary: `${C}/he-raised-money-to-kill-localhost-michiel-voortman`,
              claim:
                'boxd chose virtual machines over containers because agents are untrusted and containers share the host’s kernel.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/exploits-now-beat-patches-patrick-smyth`,
          claim:
            'Smyth calls the average noisy. The statistic is his slide citation, not checked in the summary, and he works for a supply chain security vendor.',
        },
      ],
    },
    {
      slug: 'token-spend',
      title: 'Token spend becomes a headline cost',
      status: 'growing',
      summary:
        'Token budgets moved from an internal metric to a visible line item. Subscriptions hide much of the real cost, and the highest individual spend reported here is about $250,000 a month.',
      timeline: [
        {
          month: '2026-09',
          headline:
            'Token leaderboards distort behavior; cheap tokens can cost more',
          evidence: [
            {
              summary: `${C}/tobi-lutke-building-shopify-future-ai`,
              claim:
                'Shopify briefly ranked token consumption, then removed the leaderboard after undesirable effects.',
            },
            {
              summary: `${C}/raising-an-agent-season-2-episode-5`,
              claim:
                'Thorsten Ball recounts a consultancy that capped engineers at €50 a week and switched to a cheaper model. The hosts argue cheaper tokens can cost more when engineers must redo the work. It is an anecdote, not a controlled comparison.',
            },
          ],
        },
        {
          month: '2026-10',
          headline: 'Subscriptions hide what an experiment costs',
          evidence: [
            {
              summary: `${C}/state-of-agentic-coding-episode-11`,
              claim:
                'Armin Ronacher contrasts a roughly $20 CarPlay adapter with what he describes as $15,000 worth of tokens used to modify it, which a subscription made affordable to him.',
            },
          ],
        },
        {
          month: '2026-11',
          headline: 'About $150 per pull request',
          evidence: [
            {
              summary: `${C}/software-factories-and-code-reviews-harjot-gill`,
              claim:
                'Harjot Gill puts his own cost at about $150 per pull request, and his own AI spend at about $250,000 to $275,000 a month.',
            },
            {
              summary: `${C}/software-factories-escape-from-trash-mountain-steve-yegge`,
              claim:
                'Steve Yegge says token supply limits his factory, which runs about 50 agents on 20 or more Claude Max accounts.',
            },
            {
              summary: 'ai/zip-07-programming-solved-safety-not',
              claim:
                'Salvatore Sanfilippo keeps subscriptions with three vendors, currently spending about €420 a month.',
            },
          ],
        },
        {
          month: '2026-12',
          headline: 'A $200 plan measured at about $3,500 of compute a week',
          evidence: [
            {
              summary: `${C}/state-of-agentic-coding-episode-13`,
              claim:
                'One speaker says their tracker, which they are unsure is correct, measured about $3,500 of compute a week from one $200 subscription.',
            },
          ],
        },
      ],
      counterSignals: [
        {
          summary: `${C}/software-factories-and-code-reviews-harjot-gill`,
          claim:
            'The host disputes Gill’s claim that venture-funded startups in competitive markets now need much larger budgets for tokens and compute.',
        },
        {
          summary: `${C}/state-of-agentic-coding-episode-13`,
          claim:
            'David Cramer suspects that the people spending the most produce the least value.',
        },
      ],
    },
  ],
  watching: [
    {
      title: 'Orchestrator sessions split work across other agents',
      evidence: [
        {
          summary: `${C}/stop-prompting-start-delegating-ross-cefalu-dex-horthy`,
          claim:
            'In Factory’s Work Streams, an orchestrator agent breaks a goal into tasks and starts other agents, while the human sets direction and reviews the pull requests.',
        },
        {
          summary: `${C}/ship-a-21000-line-feature-with-mattpocock-skills`,
          claim:
            'Matt Pocock’s agent split a 21,000-line feature into seven stacked pull requests, most of which can be merged and reverted independently.',
        },
        {
          summary: `${C}/state-of-agentic-coding-episode-13`,
          claim:
            'Against it: David Cramer deleted a coordinator design that farmed every task out to subagents. It worked, but produced worse results at a much higher token cost.',
        },
      ],
    },
    {
      title: 'Internal agents serve the whole company, not only engineers',
      evidence: [
        {
          summary: `${C}/how-ramp-builds-with-ai`,
          claim:
            'Ramp built Glass, a company-wide assistant, alongside Inspect, its cloud coding agent.',
        },
        {
          summary: `${C}/data-team-context-for-ai-george-fraser`,
          claim:
            'George Fraser argues that the data team’s new job is to give agents reliable context about the business.',
        },
      ],
    },
  ],
} as const satisfies TrendSet;
