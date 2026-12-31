import type { ResourceCatalog } from '../../types/resources.ts';

type CatalogCuration = Pick<
  ResourceCatalog,
  'assessmentsByResourceId' | 'startHere'
>;

export const codingCuration = {
  assessmentsByResourceId: {
    260: {
      tier: 'useful',
      reason:
        'Explains why separate browser profiles can still write to the same service account and gives agents a concrete way to divide work and check results.',
    },
    256: {
      tier: 'context',
      reason:
        'Records one practitioner’s reasons for choosing Pi and T3 Code and for avoiding token-hungry bots and memory systems, but it is a short clip of opinions in answer to viewer questions, with an unsourced cost chart, and resources 53, 10, and 51 explain Pi itself in far more depth.',
    },
    255: {
      tier: 'context',
      reason:
        'Gives the manifesto editor’s account of how it was assembled and of matching review depth to the stakes and nature of the work, but it is a short vendor-produced interview whose substance largely repeats the manifesto coverage in resource 230 and the stakes-based review in resource 245.',
    },
    254: {
      tier: 'context',
      reason:
        'Adds a token-cost argument for moving agent instructions into deterministic checks and a concrete test for when to automate an agent loop, but much of the technical content repeats resource 234, the hosts promote their employer’s products throughout, and about half of the 90-minute livestream is general mindset discussion.',
    },
    253: {
      tier: 'context',
      reason:
        'A first look at the shared human-agent workspace the Pi Durable talks pointed toward, with plugins, inspectable session state, and per-item access controls; it is an early product introduction from a prepared instance that explains few mechanisms and does not address the browser-security question those talks raised.',
    },
    252: {
      tier: 'context',
      reason:
        'Shows one mechanism worth knowing, an agent calling a block’s method for structured data instead of reading the terminal screen, but only once and briefly, in an experimental preview-only product whose SDK is not yet public.',
    },
    251: {
      tier: 'useful',
      reason:
        'Pairs the Claude Code and Claude platform leads on a current workflow in which automated review replaces line-by-line reading, with a concrete history of which harness tools stayed and which were removed and a real difference over where multi-agent gains come from; nearly every figure is an unmeasured first-party claim, and long stretches are general or personal tangents.',
    },
    247: {
      tier: 'context',
      reason:
        'States a clear case that CLIs, editable config files, and detailed error messages make an environment agent-friendly, and gives DHH’s own token costs and his explanation of 16-hour days; much of it is Omarchy promotion and forecasts, and resource 204 covers Omarchy and his agent workflow in more depth.',
    },
    246: {
      tier: 'context',
      reason:
        'Adds the "please do investigate" framing for goal-level prompting, one concrete speedup prompt, and DHH’s account of 16-hour agent days, but these are short anecdotes inside a long conversation that is mostly history and opinion, and resource 233 covers ambitious prompting more directly.',
    },
    245: {
      tier: 'useful',
      reason:
        'Gives a practitioner’s explicit rule for which agent code can go unread, the errors his reviews of a low-level library still catch, and an orchestrator setup that keeps every commit reviewable; the workflow and results are his own unmeasured account, and the second half is a terminal-internals explainer tied to his product.',
    },
    242: {
      tier: 'context',
      reason:
        'A short list of review aids for pull requests that cannot be split, including a generated test map and an audio summary; it is a Google product demo on one pull request with no evidence of what each step catches, and other catalog resources cover walkthrough and visual-QA review in more depth.',
    },
    241: {
      tier: 'useful',
      reason:
        'Gives specific Claude Code setup changes with the reason for each, such as deny rules checked before the auto mode classifier, a sandbox for what allowed commands can reach, and hook exit code 2; it is a first-party product walkthrough whose study and change-count figures come without methods.',
    },
    240: {
      tier: 'useful',
      reason:
        'Walks one change through explicit planning, deterministic local, and pull request review gates with reusable plan templates; a Qodo vendor workshop on a demo app, where a model chooses which rules apply at review time and the only outcome evidence is anecdotal.',
    },
    239: {
      tier: 'useful',
      reason:
        'The only catalog source that puts survey numbers behind prompting past stopping time, pressure to produce, and decision fatigue from parallel agents; the survey is self-selected and uncontrolled, recruitment is undescribed, some figures lack totals, and the remedies are personal habits.',
    },
    238: {
      tier: 'context',
      reason:
        "A conference-length version of Dodds's agent delivery loop with a runnable repository audit and an explained pull request template; most mechanisms repeat his longer demonstration, and the results are a solo developer's own report.",
    },
    237: {
      tier: 'context',
      reason:
        "Briefly shows a practitioner's plan-then-handoff routine and his choice of model by type of work, but most of the video is a personal stack tour and a first-party Rex demo, and his Pragmatic Engineer interview covers his agent workflow in more depth.",
    },
    236: {
      tier: 'context',
      reason:
        "Shows a vendor's orchestrator, shared-folder, and automation design for long-running multi-agent work, with transferable notes on review walkthroughs, lint rules drawn from review comments, and sandboxes versus worktrees; the product runs only in Factory and its results are first-party claims without benchmarks.",
    },
    235: {
      tier: 'useful',
      reason:
        'Gives a concrete, reusable pattern for data agents: ground them in the existing warehouse and dbt models, keep a Markdown map of the database inside the database, and combine vector search with structured filters in one query; it is a vendor talk, and its company examples and quality claims are unmeasured.',
    },
    234: {
      tier: 'useful',
      reason:
        'Gives concrete, transferable examples of turning recurring agent mistakes into framework constraints, lint rules, and verification artifacts; velocity, revert-rate, and performance figures are team-reported, and the close promotes Grok Bot.',
    },
    233: {
      tier: 'context',
      reason:
        'Gives a concrete, testable recipe for having agents find implicit state machines and model them in TLA+, and argues for strict linting over abstractions; that material is a minority of a long founder podcast, and bug counts and rewrite timelines are unmeasured claims.',
    },
    232: {
      tier: 'useful',
      reason:
        'Adds personal usage data on longer agent runs against flat human attention, plus a concrete end-of-session summary step; the data is informal and from one person, and much of the review argument repeats his earlier talks.',
    },
    230: {
      tier: 'useful',
      reason:
        'A compact checklist pairing automatic work intake with automated checks, and planning by the expected cost of rework; the benchmark and study figures are quoted without methods by a speaker with a stake in Factory and the benchmark.',
    },
    229: {
      tier: 'context',
      reason:
        "A first-hand account of the failure modes of a large private agent factory, including user overload, token cost, and growing agent notes; it is one person's anecdotes at an unusual spend level, without measured results.",
    },
    226: {
      tier: 'useful',
      reason:
        'Shows how tests the agents could not alter, differential runs, and fuzzing let one engineer trust a multi-million-line agent-written compiler, with candid accounts of discarded versions; results are first-party benchmarks without published methods.',
    },
    225: {
      tier: 'context',
      reason:
        "Adds the spin-off hiring constraint and a build-instead-of-SaaS argument to Amp's small-team account, but largely repeats How Amp Builds Amp; revenue, profitability, and efficiency claims are first-party and unsupported by figures.",
    },
    221: {
      tier: 'context',
      reason:
        "Adds a backend vendor's view of agent-driven database demand and the case for schema files agents can read, but that material is a small, first-party part of a long, sponsor-disclosed company interview.",
    },
    219: {
      tier: 'context',
      reason:
        'Connects agent orchestration, experimentation, evaluation costs, and approval fatigue in an interview; uploader claims about Opus 5.5 and graph memory are unsupported by the captured captions, and reported gains are not independently validated.',
    },
    218: {
      tier: 'useful',
      reason:
        'Explains how existing execution, collaboration, and deployment infrastructure supported Replit agents, and connects enterprise controls to adoption; customer outcomes and the self-driving company vision remain first-party claims.',
    },
    217: {
      tier: 'useful',
      reason:
        'Explains why agent review loops need stopping rules and feedback triage, and why recurring mistakes should first be addressed in code or static checks; combines commentary on Anthropic with unvalidated T3 Code experience.',
    },
    216: {
      tier: 'useful',
      reason:
        'Connects hidden tool-call failures to trace scoring and reviewable skill fixes, with concrete environment and configuration examples; score trends and improvements are vendor-reported rather than independently validated.',
    },
    215: {
      tier: 'useful',
      reason:
        'Demonstrates screenshot-based UI iteration with multiple reviewers and comparison apps, while exposing score drift and target bias; the first-party experiment does not establish usability gains or reliable stopping criteria.',
    },
    214: {
      tier: 'useful',
      reason:
        "Explains specific harness mechanisms such as who owns the plan, how a turn ends, context offloading, and simple per-user memory, and why Arize changed them; every result is the vendor's own unmeasured report about its product.",
    },
    213: {
      tier: 'context',
      reason:
        "States the verification-first case for reviewing agent evidence rather than code, but gives only a brief first-party outline of Anthropic's workflow in a vendor-hosted conversation without defect or review-rate data.",
    },
    212: {
      tier: 'useful',
      reason:
        'A concrete design for review with less human involvement: scripts check facts, an agent judges repository risks, protected decisions stay with people, and errors are tracked in both directions; results are self-reported for one team without baselines.',
    },
    211: {
      tier: 'context',
      reason:
        "Names the context lost when agent work is handed off and shows one product's shared-thread answer, but it is a maker's demo of a private-beta tool with no measured outcomes.",
    },
    210: {
      tier: 'context',
      reason:
        'Offers concrete product-ownership habits such as a daily friction log and stand-up demos, but they are general product practice and its claims about AI are opinion without agent-specific examples.',
    },
    208: {
      tier: 'context',
      reason:
        'Gives concrete reasons and options for taking on fewer dependencies and updating them deliberately; its counts are informal comparisons and its only agent material is one model-assisted port.',
    },
    207: {
      tier: 'context',
      reason:
        'States clearly why product judgment outlasts any particular agent technique, but rests on metaphor and anecdote rather than demonstrated practice or evidence.',
    },
    206: {
      tier: 'useful',
      reason:
        "Gives concrete rules for when to use sub-agents, how to triage cross-model reviews, and which loop cases to run unattended; it is also a long demo of the speaker's own product, and its figures are self-reported.",
    },
    205: {
      tier: 'context',
      reason:
        'Frames agent skills, CI/CD, and developer machines as supply-chain entry points, but the agent-specific content is brief and its malicious-skill percentages are vendor analysis without a described method.',
    },
    204: {
      tier: 'context',
      reason:
        "Adds Omarchy's funded security-response plan and the one-person-team argument to themes DHH's other interviews cover more directly; workflow timings are anecdotes and much of the conversation is outside coding-agent practice.",
    },
    203: {
      tier: 'useful',
      reason:
        'Turns "does code quality still matter" into a reusable framework of failure consequences, replacement cost, dependencies, and maintenance cost, with ways to make rigor cheaper; argued from experience without data.',
    },
    202: {
      tier: 'context',
      reason:
        'Shows a code-linked guide with an in-browser tutor agent as a way to understand agent-written code, but it is one short family-project demo with no measured outcomes.',
    },
    201: {
      tier: 'useful',
      reason:
        'The most complete step-by-step walkthrough of agent evals in the catalog, from trace review to judges checked against human labels; it is a vendor-hosted introductory workshop and its demo scores are illustrative.',
    },
    200: {
      tier: 'context',
      reason:
        'An unedited look at running several Amp threads through proof, release, and rollout monitoring; a vendor demo whose practices resource 174 covers in more structured form.',
    },
    198: {
      tier: 'useful',
      reason:
        'Adds concrete harness mechanics such as mods, forked agents that reuse the prompt cache, effort chosen by verification need, and decision notes; much of it is first-party roadmap and the incident account is secondhand.',
    },
    197: {
      tier: 'context',
      reason:
        'A clear walkthrough of committed setup, resume, and services files that make a repository start ready for cloud agents; vendor tutorial on one small app with estimated rather than measured savings.',
    },
    196: {
      tier: 'context',
      reason:
        'A compact demonstration of testing repository instructions with fresh agents and trace checks, limited to one instruction and three passing trials.',
    },
    195: {
      tier: 'useful',
      reason:
        "Shows one developer's full agent delivery loop from issue to deploy and the mechanisms he relies on instead of reading code; the evidence is his own report, without defect or incident data.",
    },
    194: {
      tier: 'useful',
      reason:
        'Connects reproducible agent environments with patched tools, infrastructure tests, and property-based checks; claims about eliminating review and making privileged agents safe are not established by the talk.',
    },
    193: {
      tier: 'useful',
      reason:
        'Connects plugin packaging and data context with enterprise deployment, evaluation, permission boundaries, and auditable write-back; the finance workflow is a first-party workshop rather than validated production guidance.',
    },
    192: {
      tier: 'useful',
      reason:
        'Connects threat models to agent-written tests, deterministic hooks, separate critique, and reviewed skill updates; the demonstrated development loop is first-party practice rather than measured reliability evidence.',
    },
    189: {
      tier: 'useful',
      reason:
        'Connects shadow-traffic verification of an agent-assisted API port with model-release evals and separation of harness, execution, and credentials; performance and security outcomes remain first-party claims.',
    },
    190: {
      tier: 'useful',
      reason:
        'Connects incident-based evaluations with context retrieval, executable testing, and inference costs when building a review agent; model-diversity and performance claims are vendor-reported rather than independently validated.',
    },
    188: {
      tier: 'useful',
      reason:
        'Connects a lightweight harness with distributed execution, long-lived inference requests, workload variation, and agent-readable observability; migration details and outcomes are first-party reports, not a provider comparison.',
    },
    187: {
      tier: 'useful',
      reason:
        'Demonstrates a project-specific verification loop with readiness checks, user journeys, evidence, and cleanup; the sponsored walkthrough includes human intervention and does not establish comparative productivity or reliability.',
    },
    186: {
      tier: 'useful',
      reason:
        'Connects customer-derived technical constraints with executable architecture and testing checks for agents; the reduced-code-reading workflow is practitioner experience, not independently validated review guidance.',
    },
    184: {
      tier: 'useful',
      reason:
        'Explains task-level crash recovery and unsafe retry boundaries, then separates multiplayer plumbing from plugin trust; the experimental design is described by its creators rather than independently validated.',
    },
    185: {
      tier: 'context',
      reason:
        'Offers a dated view of software and AI news, including model comparisons and developer-industry changes; short explanations, satire, and reported claims make it background reading rather than a validated engineering guide.',
    },
    182: {
      tier: 'useful',
      reason:
        'Connects engineering fundamentals and customer context to product decisions, with stage-dependent planning advice; labor-market and learning claims remain attributed rather than independently verified.',
    },
    180: {
      tier: 'useful',
      reason:
        'Connects cloud-agent execution with staged migrations, scoped credentials, and customizable internal apps; the CI and code-review arguments remain first-party opinions without comparative reliability data.',
    },
    181: {
      tier: 'useful',
      reason:
        'Adds a concrete account of a spec-centered workflow that failed for Pocock and browser access improving agent feedback, alongside shared domain language; outcomes are practitioner-reported, not comparative evidence.',
    },
    178: {
      tier: 'useful',
      reason:
        'Connects verification, rollout monitoring, support integrations, and shared agent threads to team organization; the no-review policy remains a first-party position without comparative safety data.',
    },
    176: {
      tier: 'useful',
      reason:
        'Connects agent iteration, output scrutiny, and clarification boundaries with concrete internal engineering examples, while preserving their first-party anecdotal status.',
    },
    174: {
      tier: 'useful',
      reason:
        'Demonstrates asynchronous work and end-to-end review evidence across delivery, based on Amp-team experience rather than controlled outcomes.',
    },
    173: {
      tier: 'useful',
      reason:
        'Connects persistent agents, orchestration, and device permissions through a first-party interview, not a validated operating guide.',
    },
    172: {
      tier: 'useful',
      reason:
        'Adds practical steering and progress-update advice while distinguishing reduced idle time from sustained creative involvement.',
    },
    170: {
      tier: 'useful',
      reason:
        'Contrasts practitioner positions on risk-based review, architectural learning, and engineering ownership without claiming measured team outcomes.',
    },
    169: {
      tier: 'useful',
      reason:
        'Explains review harnesses and explicit merge criteria while retaining human judgment; cited study and vendor results remain speaker-reported.',
    },
    168: {
      tier: 'context',
      reason:
        'Surveys parallel agents and review pressure through industry reporting and forecasts rather than a focused implementation workflow.',
    },
    167: {
      tier: 'useful',
      reason:
        'Explains durable task state and external-action retry boundaries in a first-party design discussion, not an independent reliability test.',
    },
    166: {
      tier: 'context',
      reason:
        'Offers a psychological hypothesis about code attachment and shared ownership, not demonstrated changes in team behavior.',
    },
    165: {
      tier: 'useful',
      reason:
        'Connects design investigation, small prototypes, iterative steering, and screenshot checks through a practitioner CAD workflow.',
    },
    164: {
      tier: 'useful',
      reason:
        'Places verification and engineering judgment within a broad agent-capability survey; demonstrations and incident reports are not independent evaluations.',
    },
    163: {
      tier: 'useful',
      reason:
        'Combines behavioral tests, separate standards review, and risk-based human review as practitioner advice, with a known early transcript gap.',
    },
    162: {
      tier: 'essential',
      reason:
        'Provides a durable framework for alternating delivery, refactoring, and learning while measuring outcomes rather than generated code volume.',
    },
    161: {
      tier: 'useful',
      reason:
        'Offers a concrete simplification of agent orchestration while retaining executable checks and human sign-off; review-replacement claims remain hypotheses.',
    },
    160: {
      tier: 'useful',
      reason:
        'Connects lifecycle automation, human checkpoints, and feedback-driven skills through a proposed software-factory model, not measured reliability gains.',
    },
    157: {
      tier: 'useful',
      reason:
        'Adds concrete native-app and agent-facing CLI examples to architecture trade-offs, with efficiency claims limited to the speaker’s account.',
    },
    156: {
      tier: 'context',
      reason:
        'Adds a product-judgment argument about copying and design experience rather than validated competitive or market findings.',
    },
    154: {
      tier: 'useful',
      reason:
        'Explains why maintaining software requires shared understanding and design rationale; AI implications are arguments based on written companion sources.',
    },
    148: {
      tier: 'useful',
      reason:
        'Connects testable specifications, incident learning, enforceable policies, and shared context in a practitioner interview with first-party product claims.',
    },
    147: {
      tier: 'useful',
      reason:
        'Provides an adoption-metric failure example and customer-feedback practices while keeping Shopify outcomes explicitly speaker-reported.',
    },
    145: {
      tier: 'useful',
      reason:
        'Shows how failed tasks become personal evaluations and product principles support critique rather than automatic approval.',
    },
    144: {
      tier: 'useful',
      reason:
        'Connects shared agents and decision preparation to human responsibility and the cost of unreviewed output, through a first-party adoption account.',
    },
    143: {
      tier: 'context',
      reason:
        'Adds a validation failure anecdote and permission trade-offs within a broader weekly product roundup, not a durable setup guide.',
    },
    142: {
      tier: 'useful',
      reason:
        'Explains focused revision loops, reusable TDD skills, and human-readable behavior checks as practitioner techniques rather than benchmarked improvements.',
    },
    141: {
      tier: 'useful',
      reason:
        'Describes concurrent task prioritization and video approval before merging; outcomes are self-reported and the speaker discloses vendor credits.',
    },
    140: {
      tier: 'useful',
      reason:
        'Compares three implementations of one review task to explain runtime responsibilities, while leaving evaluation ownership with developers.',
    },
    138: {
      tier: 'useful',
      reason:
        'Traces a concrete move from prompt chains to sandbox tools and reusable query skills, with evaluation gains limited to the presenter’s account.',
    },
    152: {
      tier: 'useful',
      reason:
        'Connects coding-tool adoption, model economics, and agent-review UX while keeping company claims and financial examples explicitly first-party.',
    },
    153: {
      tier: 'useful',
      reason:
        'Explains model steering, prompting, computer use, and interpretability through a dated Anthropic leadership interview.',
    },
    14: {
      tier: 'essential',
      reason:
        'Connects executable proof, test-driven development, realistic checks, and sandboxing to accountable agent use.',
    },
    38: {
      tier: 'essential',
      reason:
        'Shows concrete investigation and context-routing patterns rather than generic prompt formulas.',
    },
    17: {
      tier: 'essential',
      reason:
        'Separates mechanical checks from consequential decisions that still require human judgment.',
    },
    35: {
      tier: 'essential',
      reason:
        'Connects measurement, property-based testing and fault-injection workloads, bounded agent loops, building product agents and testing them with evals, risk-based and agent-run review with automated approval and shadow-traffic verification, developer-platform feedback, spec-based verification and resilience, and engineering leadership; company and vendor reports are not controlled findings.',
    },
    74: {
      tier: 'essential',
      reason:
        'Connects shared multi-repository setup and repository-aware skills with deliberate planning, review, and engineering workflows, including one end-to-end feature build; demonstrations are practitioner evidence, not controlled comparisons.',
    },
    77: {
      tier: 'essential',
      reason:
        'Explains dependencies, resumability, secrets, and control boundaries for task-ready background-agent environments.',
    },
    72: {
      tier: 'essential',
      reason:
        'Demonstrates behavior-first browser verification for web workflows, without establishing comparative testing effectiveness.',
    },
    54: {
      tier: 'essential',
      reason:
        'Connects team ownership and review responsibilities to autonomy scaled by risk.',
    },
    135: {
      tier: 'essential',
      reason:
        'Shows how typed specifications, call-path investigation, and small local reviews support production changes.',
    },
    124: {
      tier: 'essential',
      reason:
        'Describes maintained-framework experience with release chores, meaningful test design, and agent-built fuzzing harnesses, not comparative effectiveness evidence.',
    },
    34: {
      tier: 'essential',
      reason:
        'Brings together recovery, bounded planning, evaluation, and human agency in production agent systems.',
    },
    43: {
      tier: 'essential',
      reason:
        'Explains skill triggers and progressive loading, with evaluation that compares work with and without a skill.',
    },
    1: {
      tier: 'useful',
      reason:
        'Traces early harness and context-design decisions; product behavior belongs to the period recorded.',
    },
    5: {
      tier: 'useful',
      reason:
        'Explains clear briefs and feedback loops, while its product-specific details are historical.',
    },
    9: {
      tier: 'useful',
      reason:
        'Shows a maintenance workflow that keeps architectural control with the developer.',
    },
    12: {
      tier: 'useful',
      reason:
        'Explains why an observable, minimal harness can help developers understand and direct agent behavior.',
    },
    13: {
      tier: 'useful',
      reason:
        'Adds concrete review-artifact and context-tree practices beyond an introduction to Pi.',
    },
    18: {
      tier: 'useful',
      reason:
        'Explores team alignment through a collaboration prototype, not demonstrated team outcomes.',
    },
    20: {
      tier: 'useful',
      reason:
        'Provides remote-agent operating and team-coordination practices, with self-reported outcomes and product-launch context.',
    },
    21: {
      tier: 'useful',
      reason:
        'Connects evolving agent workflows with bounded automation, optimization constraints, and operational access; project outcomes and model preferences remain practitioner accounts rather than controlled comparisons.',
    },
    22: {
      tier: 'useful',
      reason:
        'Provides a guided route through supervision, testing, and evaluation of AI-assisted coding.',
    },
    24: {
      tier: 'useful',
      reason:
        'Connects architecture decisions and agent use to understanding customer needs.',
    },
    26: {
      tier: 'useful',
      reason:
        'Organizes engineering talks around practical questions; some also appear as standalone resources.',
    },
    28: {
      tier: 'useful',
      reason:
        'Explains how to discover unknowns and bound ambitious work before delegating it.',
    },
    29: {
      tier: 'useful',
      reason:
        'Uses prompt ablation to test what matters; the reported reduction is not a universal target.',
    },
    31: {
      tier: 'useful',
      reason:
        "Collects practitioner interviews on harness design, supplying useful context, isolating parallel agents, automating bug triage, and when automation can replace review; claims and forecasts remain the guests' accounts.",
    },
    32: {
      tier: 'useful',
      reason:
        'Offers selected orchestration, verification, and security discussions, including first-party vendor claims, with some overlap across collections.',
    },
    33: {
      tier: 'useful',
      reason:
        'Extends evaluation beyond code by separating verifiable attributes from contextual human preferences.',
    },
    36: {
      tier: 'useful',
      reason:
        'Explains persistent goals and stopping conditions for keeping agent work bounded.',
    },
    37: {
      tier: 'useful',
      reason:
        'Provides a preliminary responder account of shared-service failures, not a complete independent postmortem.',
    },
    40: {
      tier: 'useful',
      reason:
        'Connects shared plans to team decisions when faster implementation strains coordination.',
    },
    42: {
      tier: 'useful',
      reason:
        'Explores durable sessions and separating interaction from execution in agent interfaces.',
    },
    44: {
      tier: 'useful',
      reason:
        'Shows why domain knowledge and clear briefs matter more than chasing every new tool.',
    },
    45: {
      tier: 'useful',
      reason:
        'Examines attention limits and when selective parallel work is worth its coordination cost.',
    },
    46: {
      tier: 'useful',
      reason:
        'Reflects on review burden and the value of constraining agent execution.',
    },
    47: {
      tier: 'useful',
      reason:
        'Connects programming judgment to testability, reversibility, and control of scope.',
    },
    48: {
      tier: 'useful',
      reason:
        'Demonstrates auditing and adapting borrowed skills to the work a repository actually needs.',
    },
    53: {
      tier: 'useful',
      reason:
        'Explains Pi internals at source level while keeping demonstration claims qualified.',
    },
    56: {
      tier: 'useful',
      reason:
        'Explains how preserving corrections and their rationale can improve later engineering work.',
    },
    69: {
      tier: 'useful',
      reason:
        'Explores bounded recurring repository automation; preview behavior is not a stable product contract.',
    },
    70: {
      tier: 'useful',
      reason:
        'Adds product-scope and maintainability perspectives to decisions about agent-assisted implementation.',
    },
    71: {
      tier: 'useful',
      reason:
        'Connects deterministic transformations and typed feedback to reliable changes in large codebases.',
    },
    75: {
      tier: 'useful',
      reason:
        'Emphasizes explicit success criteria and conceptual integrity as implementation becomes easier.',
    },
    76: {
      tier: 'useful',
      reason:
        'Contrasts agent difficulties in mature architectures with work on new projects.',
    },
    79: {
      tier: 'useful',
      reason:
        'Describes enterprise agent-development building blocks; rollout results remain first-party reports.',
    },
    82: {
      tier: 'useful',
      reason:
        'Offers documentation, indexing, and checkpoint practices, with historical CLI and pricing details.',
    },
    85: {
      tier: 'useful',
      reason:
        'Connects stable data and API design with review scaled to the consequences of a change.',
    },
    92: {
      tier: 'useful',
      reason:
        'Explains lazy context loading and the different roles of tools, skills, and hooks.',
    },
    109: {
      tier: 'useful',
      reason:
        'Explains scoped database reads and schema semantics; deployment isolation still needs validation.',
    },
    110: {
      tier: 'useful',
      reason:
        'Adds a secondary incident narrative and scope corrections to the preliminary responder account.',
    },
    112: {
      tier: 'useful',
      reason:
        'Connects customer discovery with domain-specific evaluation before investing in implementation.',
    },
    113: {
      tier: 'useful',
      reason:
        'Shows narrow migration and review evidence in a legacy-codebase demonstration that remains unfinished.',
    },
    114: {
      tier: 'useful',
      reason:
        'Explores invariants and risk-based automation, not a blanket recommendation to stop reviewing code.',
    },
    115: {
      tier: 'useful',
      reason:
        'Demonstrates interaction-design questions for agentic interfaces; most relevant to UI builders.',
    },
    117: {
      tier: 'useful',
      reason:
        'Explains isolated work and serialized shipping; its root-access defaults are not a general recommendation.',
    },
    118: {
      tier: 'useful',
      reason:
        'Uses contrasting harness architectures and negative results to explain design trade-offs.',
    },
    126: {
      tier: 'useful',
      reason:
        'Shows concrete evaluation failures and separates appropriate skill triggering from the quality of the writing it produces.',
    },
    132: {
      tier: 'useful',
      reason:
        'Offers a practitioner critique of autonomy and readability; the examples are anecdotal.',
    },
    2: {
      tier: 'context',
      reason:
        'Records historical product strategy and architectural positions rather than a current workflow guide.',
    },
    3: {
      tier: 'context',
      reason:
        'Mixes news and live experiments; selected practical episodes offer more focused value than the whole series.',
    },
    6: {
      tier: 'context',
      reason:
        'Retains a useful review-interface perspective, but its product framing is historical and the headline is unmeasured.',
    },
    7: {
      tier: 'context',
      reason:
        'Provides an ecosystem perspective with few concrete coding-agent practices.',
    },
    8: {
      tier: 'context',
      reason:
        'Records historical experiments and live-demo failures rather than a consistent starting workflow.',
    },
    10: {
      tier: 'context',
      reason:
        'Adds Pi design and origin context, overlapping the more focused introduction, workflow, and internals resources.',
    },
    27: {
      tier: 'context',
      reason:
        'Offers a broad AI outlook; other resources explain the engineering practices more directly.',
    },
    39: {
      tier: 'context',
      reason:
        'Examines programming culture and the value of design rather than demonstrating an agent workflow.',
    },
    51: {
      tier: 'context',
      reason:
        'Provides a Pi profile and origin story with less additional technical depth than the workflow and internals guides.',
    },
    55: {
      tier: 'context',
      reason:
        'Proposes organizational feedback loops, but leaves consent and autonomous-deployment controls unresolved.',
    },
    73: {
      tier: 'context',
      reason:
        'Offers adoption advice and economic forecasts; the headline inference cost excludes the software lifecycle.',
    },
    78: {
      tier: 'context',
      reason:
        'Illustrates specification-driven work in a prepared demo, without a comparative test of its superiority.',
    },
    86: {
      tier: 'context',
      reason:
        'Introduces a narrow portable-knowledge format proposal; the summary corrects a narration inconsistency.',
    },
    94: {
      tier: 'context',
      reason:
        'Connects factory verification and architecture with demonstrations of durable agent runs, collaboration, memory, and MCP; workflow outcomes remain practitioner or vendor accounts, not independent evaluations.',
    },
    96: {
      tier: 'context',
      reason:
        'Presents a vendor proposal for changing code review, not evidence that review can safely be removed.',
    },
    107: {
      tier: 'context',
      reason:
        'Adds a substantial values and learning counterpoint to adoption narratives, not a workflow evaluation.',
    },
    108: {
      tier: 'context',
      reason:
        'Combines a useful evaluation proposal with model-launch commentary, anecdotes, and architecture speculation.',
    },
    111: {
      tier: 'context',
      reason:
        'Provides a career and adoption perspective with limited coding-specific instruction and unnamed study references.',
    },
    121: {
      tier: 'context',
      reason:
        'Places useful-work evaluation within a much broader debate about AGI and persistent model state.',
    },
    133: {
      tier: 'context',
      reason:
        'Offers a software-maintenance perspective rather than firsthand coding-agent workflow experience.',
    },
    4: {
      tier: 'context',
      reason:
        'Provides historical series context, with limited detail and little additional durable guidance in its current presentation.',
    },
    116: {
      tier: 'context',
      reason:
        'Repeats brief-writing advice in secondary commentary; the summary challenges an unsupported model-specific verification claim.',
    },
  },
  startHere: {
    title: 'Start here',
    description:
      'A summary-first route through verification, context, human judgment, software maintenance, and measuring adoption impact.',
    entries: [
      {
        resourceId: 14,
        summarySlug:
          'coding-with-agents/simon-willison-engineering-practices-that-make-coding-agents-work',
        audience: 'Developers establishing a verification workflow',
      },
      {
        resourceId: 38,
        summarySlug:
          'coding-with-agents/think-harder-how-i-prompt-thorsten-ball',
        audience: 'Developers investigating unfamiliar code',
      },
      {
        resourceId: 17,
        summarySlug:
          'coding-with-agents/the-friction-is-your-judgment-armin-ronacher-cristina-poncela-cubeiro',
        audience: 'Reviewers deciding where human judgment matters',
      },
      {
        resourceId: 124,
        summarySlug:
          'coding-with-agents/building-ambitious-software-jonathan-kelley-dioxus-labs-cognition',
        audience: 'Maintainers designing tests and sustaining releases',
      },
      {
        resourceId: 35,
        summarySlug:
          'coding-with-agents/measuring-the-impact-of-ai-on-software-engineering-laura-tacho',
        audience:
          'Tech leads evaluating adoption through baselines, impact, and cost',
      },
    ],
  },
} satisfies CatalogCuration;

export const cloudCuration = {
  assessmentsByResourceId: {
    97: {
      tier: 'essential',
      reason:
        'Provides a broad workload-review framework connecting architecture, security, reliability, operations, and cost.',
    },
    98: {
      tier: 'essential',
      reason:
        'Explains organization-wide controls and their implementation; adapt its large-team operating assumptions to your environment.',
    },
    100: {
      tier: 'essential',
      reason:
        'Explains practical keyless workload admission, narrow IAM grants, and the distinction between workload identity and user authorization.',
    },
    101: {
      tier: 'essential',
      reason:
        'Complements federation setup with trust hardening, credential-lifetime threats, and audit controls.',
    },
    63: {
      tier: 'essential',
      reason:
        'Across the Engineering for Reliability collection, episodes connect SLOs, error budgets, logs, and observability costs; historical console steps need current documentation.',
    },
    61: {
      tier: 'essential',
      reason:
        'Across the Pub/Sub Best Practices collection, episodes explain acknowledgement, flow control, redelivery, and recovery trade-offs; feature limits reflect the recorded series.',
    },
    59: {
      tier: 'essential',
      reason:
        'The wider Serverless Expeditions collection uses concrete examples to explain compensation, safe releases, runtime choice, and data-system decisions.',
    },
    99: {
      tier: 'useful',
      reason:
        'Provides substantive networking and troubleshooting labs for a specialist learning path, not certification by completion alone.',
    },
    68: {
      tier: 'useful',
      reason:
        'Explains real case constraints and migration boundaries; reported results are specific to the participating systems.',
    },
    60: {
      tier: 'useful',
      reason:
        'Builds a coherent introductory model of message delivery and replay before the more focused best-practices series.',
    },
    67: {
      tier: 'useful',
      reason:
        'Explains cost ownership, alerts, and commitment trade-offs; pricing and product-specific details are historical.',
    },
    57: {
      tier: 'useful',
      reason:
        'Introduces shared responsibility, workload identity, and audit readiness through historical GCP examples.',
    },
    62: {
      tier: 'context',
      reason:
        'Offers a broad service-orientation route; its historical service comparisons are not a current deployment guide.',
    },
    64: {
      tier: 'context',
      reason:
        'Collects older quickstarts with useful individual tasks, but less continuity than a structured introduction.',
    },
    65: {
      tier: 'context',
      reason:
        'Illustrates domain boundaries and data flows through proposed architectures and demos rather than measured production outcomes.',
    },
    66: {
      tier: 'context',
      reason:
        'Serves as a short service glossary, with less depth than the fuller introductory resources.',
    },
    58: {
      tier: 'context',
      reason:
        'Preserves investigation examples from 2019; provider configuration and console steps are historical.',
    },
  },
  startHere: {
    title: 'Start here',
    description:
      'Selected Google Cloud practices for architecture review, workflow failure, reliability targets, deployment identity, and messaging.',
    entries: [
      {
        resourceId: 97,
        summarySlug: 'google-cloud/google-cloud-well-architected-framework',
        audience: 'Teams reviewing a cloud workload',
      },
      {
        resourceId: 59,
        summarySlug:
          'google-cloud/google-cloud-serverless-expeditions/workflows-retries-and-saga',
        audience: 'Developers coordinating services through failures',
      },
      {
        resourceId: 63,
        summarySlug:
          'google-cloud/google-cloud-engineering-for-reliability/getting-started-with-slos',
        audience: 'Teams defining user-facing reliability targets',
      },
      {
        resourceId: 100,
        summarySlug:
          'google-cloud/configure-workload-identity-federation-with-deployment-pipelines',
        audience: 'Platform engineers configuring keyless deployment access',
      },
      {
        resourceId: 61,
        summarySlug:
          'google-cloud/google-cloud-pubsub-best-practices/pubsub-best-practices-subscribing',
        audience: 'Developers implementing Pub/Sub consumers',
      },
    ],
  },
} satisfies CatalogCuration;

export const securityCuration = {
  assessmentsByResourceId: {
    259: {
      tier: 'context',
      reason:
        'A frontier lab’s own account of restricted access to a defensive cyber model, rescanning with each new model, and why formal verification depends on complete specifications; all capability and testing figures are unverified Google claims, and the recommendations promote Google, Wiz, and Mandiant products.',
    },
    228: {
      tier: 'useful',
      reason:
        'A policy and organizational view of AI-accelerated offense: patch-induced outages, unpatchable infrastructure, and the gap between well-funded and under-funded defenders; anecdote-driven, with no data or technical controls.',
    },
    205: {
      tier: 'useful',
      reason:
        'Separates malware, known CVEs, zero-days, and CI/CD or workstation side doors, and pairs them with baseline controls such as cooldowns, signed provenance, and faster remediation; the exploit-timing statistic is an unchecked slide citation and the solutions half is a product pitch.',
    },
    194: {
      tier: 'useful',
      reason:
        'Explains a dependency-patching workflow that propagates local fixes through shared build definitions, with explicit production-access warnings; response-time benefits remain practitioner anecdotes.',
    },
    192: {
      tier: 'useful',
      reason:
        'Explains context-aware vulnerability triage and distinguishes fast development checks from deeper exploit verification; reported Mantis results are not an independent detection benchmark.',
    },
    102: {
      tier: 'essential',
      reason:
        'Defines OAuth security practices for redirects, PKCE, tokens, and replay defenses.',
    },
    104: {
      tier: 'essential',
      reason:
        'Broadens API review beyond login into authorization and abuse; it is a risk taxonomy, not an implementation standard.',
    },
    101: {
      tier: 'essential',
      reason:
        'Explains workload trust boundaries, credential threats, and audit controls for Google Cloud federation.',
    },
    100: {
      tier: 'essential',
      reason:
        'Provides a practical federation implementation route that separates workload admission from application-user authorization.',
    },
    103: {
      tier: 'essential',
      reason:
        'Defines identity and ID Token validation; pair its historical flow descriptions with modern OAuth security guidance.',
    },
    98: {
      tier: 'essential',
      reason:
        'Connects preventive and detective controls for platform owners, with operating assumptions that need local adaptation.',
    },
    105: {
      tier: 'useful',
      reason:
        'Provides a specialist normative reference for public-key credential ceremonies; check standards status when implementing.',
    },
    57: {
      tier: 'useful',
      reason:
        'Across the Security Basics collection, historical GCP examples explain identity and audit evidence; collecting logs is not the same as detecting threats.',
    },
    37: {
      tier: 'useful',
      reason:
        'Explains shared-service containment failures and chained infrastructure weaknesses in a preliminary responder account, not an independent completed postmortem.',
    },
    106: {
      tier: 'useful',
      reason:
        'Explains framework-specific configuration and revocation trade-offs; mutable implementation documentation does not replace standards.',
    },
    177: {
      tier: 'useful',
      reason:
        'Connects session revocation, JWT storage, OAuth delegation, and OIDC login through concrete architecture choices; an introduction rather than a protocol implementation reference.',
    },
    58: {
      tier: 'context',
      reason:
        'Shows historical security investigations and provider walkthroughs, not a current detection-engineering guide.',
    },
  },
  startHere: {
    title: 'Start here',
    description:
      'Begin with API authorization and OAuth, then explore audit evidence, incident containment, and workload trust. This is not a comprehensive security curriculum.',
    entries: [
      {
        resourceId: 104,
        summarySlug: 'security/owasp-api-security-top-10-2023',
        audience: 'API teams reviewing authorization and abuse risks',
      },
      {
        resourceId: 102,
        summarySlug: 'security/rfc-9700-oauth-2-security-bcp',
        audience: 'Engineers securing OAuth deployments',
      },
      {
        resourceId: 57,
        summarySlug:
          'google-cloud/google-cloud-security-basics/how-to-use-cloud-audit-logging',
        audience:
          'Cloud teams preparing investigation evidence before an incident',
      },
      {
        resourceId: 37,
        summarySlug:
          'coding-with-agents/black-hat-usa-2026-the-breaking-news-the-openai-hugging-face-incident',
        audience:
          'Security teams reviewing containment and shared-service boundaries',
      },
      {
        resourceId: 101,
        summarySlug: 'google-cloud/workload-identity-federation-best-practices',
        audience: 'Security reviewers hardening workload trust',
      },
    ],
  },
} satisfies CatalogCuration;

export const aiCuration = {
  assessmentsByResourceId: {
    258: {
      tier: 'useful',
      reason:
        'Pairs a journalist’s firsthand account of platform-enabled attacks and impunity with Harari’s argument that truth, unlike engagement, has no easy training signal; Ressa’s statistics are uncited, speakers are inferred from unlabeled captions, and Harari’s trust-migration and political-choice points repeat other talks.',
    },
    257: {
      tier: 'context',
      reason:
        'Adds Harari’s trust paradox and collective-dementia framing, plus an unusual discussion of AI as a meditation teacher; much of the hour is meditation practice, his claims about AI leaders’ motives are speculative, and his agent, chicken, and Zhuangzi arguments repeat other talks.',
    },
    250: {
      tier: 'useful',
      reason:
        'A leading mathematician’s firsthand account of where AI helps and fails in research, separating AI’s breadth from human depth and placing the bottleneck in understanding results, with candid limits on undisclosed cost and success rates; it is an edited monologue that rests on one benchmark and his own experience.',
    },
    249: {
      tier: 'useful',
      reason:
        'A clear first-party explanation from DeepMind’s chair of why AI advances fastest in verifiable domains, where experimental science still needs labs, and what he thinks AGI still lacks; DeepMind and Isomorphic claims are unverified, and the safety discussion stays general.',
    },
    248: {
      tier: 'context',
      reason:
        'Updates Gates’s risk case with distinct arguments that relying on AI for defense makes an off switch unrealistic and that company restraint cannot work without governments and China; its misuse, open-model, and jobs arguments largely repeat his Ezra Klein interview, and its timelines are confident, unquantified forecasts.',
    },
    244: {
      tier: 'useful',
      reason:
        "A compact first-party account from Anthropic's research lead of capability trends, AI-accelerated research, and alignment training, with an academic systems counterpoint on efficiency; Anthropic figures are unverified and the general-audience Q&A stays brief.",
    },
    243: {
      tier: 'useful',
      reason:
        'The only Harari conversation here that engages a consciousness scientist on how AI consciousness might be tested and why incentives to fake it complicate testing; its relationship, finance, and personhood arguments largely repeat his other interviews.',
    },
    231: {
      tier: 'context',
      reason:
        "Offers a practitioner's view of AI writing tells and of recording how work was made, extended to visual habits in AI-generated design; the evidence is mainly first-party product material and an unmeasured side-project detector.",
    },
    228: {
      tier: 'context',
      reason:
        "Shows AI's security and trust consequences, from automated attacks to deepfake fraud and a lower-trust internet, from a journalist's and investor's perspective rather than a technical one.",
    },
    227: {
      tier: 'useful',
      reason:
        "A short, accessible statement of Hinton's current risk priorities with distinctive proposals, such as group-level rewards for agents and paying authors for training data; all of it is opinion and forecast.",
    },
    224: {
      tier: 'context',
      reason:
        "A dated snapshot of how AI-financing worries moved markets in one month; its durable financing analysis is thinner than the same channel's debt and Anthropic explainers.",
    },
    223: {
      tier: 'useful',
      reason:
        'Maps where two informed forecasters disagree on takeoff odds, pausing, and alignment evidence, with explicit probabilities and reasons; long, speculative, and without speaker labels in the captions.',
    },
    222: {
      tier: 'useful',
      reason:
        'A rare inside account of how frontier labs buy human data and RL environments, from pilots and handling-time pricing to exclusivity trade-offs; a short, sponsored vendor interview with unverified figures.',
    },
    220: {
      tier: 'useful',
      reason:
        'Explains convertible remeasurement and connects recurring model investment to compute financing and customer concentration; complements the prospectus critique with an explicitly invested, optimistic perspective.',
    },
    209: {
      tier: 'useful',
      reason:
        "Sutton's own technical account of how OaK's subproblems, options, models, and planning fit together; presented as an unpolished research vision whose central components remain unsolved.",
    },
    199: {
      tier: 'context',
      reason:
        'Briefly argues that internalized knowledge is needed to catch AI errors, but relies on loose brain-model analogies and an unsupported claim about falling IQ.',
    },
    191: {
      tier: 'useful',
      reason:
        'Connects AI-provider growth to shareholder control, non-cash expenses, dilution, and future compute payments; the prospectus analysis is attributed commentary rather than an independently verified valuation.',
    },
    183: {
      tier: 'useful',
      reason:
        "Connects AI accountability and intimate persuasion to smaller countries' policy choices and infrastructure dependence; forecasts and proposed safeguards remain Harari's arguments, not validated outcomes.",
    },
    179: {
      tier: 'useful',
      reason:
        'Connects reported enterprise returns to physical infrastructure constraints and investment risks, adding a capital allocator perspective; selected company results do not establish aggregate returns.',
    },
    176: {
      tier: 'useful',
      reason:
        'Explains writing feedback and model-assisted research workflows, and distinguishes long reasoning from many tool turns; internal results remain vendor reports.',
    },
    175: {
      tier: 'context',
      reason:
        'Offers an early practitioner perspective on document quality versus coding performance; benchmark criticism is unverified and token-limit claims need the linked documentation caveat.',
    },
    173: {
      tier: 'context',
      reason:
        'Records OpenAI’s direction for persistent assistants and plugin economics, with company forecasts rather than independent market or safety evidence.',
    },
    171: {
      tier: 'useful',
      reason:
        'Connects misuse, displacement, oversight, and access to benefits through attributed risk assessments and policy proposals, not established forecasts.',
    },
    164: {
      tier: 'useful',
      reason:
        'Provides a dated survey of agents, local models, costs, and security concerns while distinguishing personal observations from attributed incident reports.',
    },
    159: {
      tier: 'useful',
      reason:
        'Separates cheaper tool creation from workflow discovery, organizational responsibility, and strategy through analysis rather than measured enterprise outcomes.',
    },
    158: {
      tier: 'context',
      reason:
        'Adds a political and economic viewpoint on AI progress and stagnation, with broad forecasts and first-party adoption anecdotes.',
    },
    146: {
      tier: 'useful',
      reason:
        'Distinguishes operating a browser from predictive validity and commercial outcomes in shopper-agent evaluation; product benefits remain participant accounts.',
    },
    137: {
      tier: 'context',
      reason:
        'Offers a research leader’s perspective on creativity, education, and distributing AI benefits, not independently established outcomes.',
    },
    152: {
      tier: 'useful',
      reason:
        'Separates model-generation economics, adoption friction, and agent-review UX while keeping company claims and financial examples explicitly first-party.',
    },
    151: {
      tier: 'useful',
      reason:
        'Organizes five risk mechanisms and proposed responses while separating laboratory evidence, reported incidents, forecasts, and unresolved limitations.',
    },
    150: {
      tier: 'useful',
      reason:
        'Explains how intelligence interacts with experimental, institutional, and deployment bottlenecks within a conditional future scenario.',
    },
    153: {
      tier: 'useful',
      reason:
        'Connects scaling, model steering, safety policy, and interpretability while remaining a first-party and historically dated account.',
    },
    23: {
      tier: 'essential',
      reason:
        'Offers a broad conceptual route through representations and evaluation, framed as a research notebook with speculative material.',
    },
    33: {
      tier: 'essential',
      reason:
        'Explains how to separate verifiable attributes from human preferences and preserve meaningful disagreement in evaluation.',
    },
    49: {
      tier: 'essential',
      reason:
        'Explains continual-learning mechanisms and limitations as a research proposal, not a demonstrated frontier-model replacement.',
    },
    127: {
      tier: 'essential',
      reason:
        'Distinguishes commitments, leases, funding, and guarantees in dated financial analysis rather than treating them all as ordinary debt.',
    },
    110: {
      tier: 'useful',
      reason:
        'Reconstructs a concrete agent failure sequence with scope corrections; it remains secondary analysis, not a new investigation.',
    },
    121: {
      tier: 'useful',
      reason:
        'Separates task reliability and useful-work evaluation from AGI labels, alongside speculative persistent-state discussion.',
    },
    107: {
      tier: 'useful',
      reason:
        'Offers a substantive argument about accessibility, research goals, ownership, and the choice to adopt AI.',
    },
    55: {
      tier: 'useful',
      reason:
        'Explains an organizational feedback-loop thesis while leaving consent, autonomous deployment, and productivity claims unresolved.',
    },
    129: {
      tier: 'useful',
      reason:
        'Develops a focused argument about AI and language-based institutions; its broader consequences are philosophical forecasts.',
    },
    128: {
      tier: 'useful',
      reason:
        'Adds legal-personhood and infrastructure-dependence questions to the discussion of AI governance.',
    },
    111: {
      tier: 'useful',
      reason:
        'Offers a task-versus-job distinction and builder perspective, with study references and forecasts not independently established here.',
    },
    134: {
      tier: 'useful',
      reason:
        'Presents a distinct risk-policy position; parameter limits and other proposed safeguards are not validated safety controls.',
    },
    108: {
      tier: 'context',
      reason:
        'Combines useful-work evaluation with model anecdotes and speculation, overlapping the fuller ZiP 5 discussion.',
    },
    52: {
      tier: 'context',
      reason:
        "Provides a company leader's adoption and research perspective rather than independent evidence of product or safety outcomes.",
    },
    119: {
      tier: 'context',
      reason:
        "Records OpenAI's product direction and company safety account, not a durable roadmap guarantee or independent evaluation.",
    },
    73: {
      tier: 'context',
      reason:
        'Explores adoption and company forecasts; its headline inference cost does not account for the full software lifecycle.',
    },
    123: {
      tier: 'context',
      reason:
        'Discusses research and learning implications through a secondhand mathematical result, not an independent assessment of the proof.',
    },
    131: {
      tier: 'context',
      reason:
        'Adds information-trust context while overlapping other Harari discussions and including non-AI political material.',
    },
    130: {
      tier: 'context',
      reason:
        'Includes distinct AI accountability counterarguments, but much of the full interview concerns politics and history.',
    },
    120: {
      tier: 'context',
      reason:
        'Focuses mainly on general founder advice, with limited additional AI insight beyond the adoption and economics resources.',
    },
  },
  startHere: {
    title: 'Selected perspectives',
    description:
      'Four viewpoints on AI economics, evaluation, learning, and institutions. These analyses, research proposals, and arguments are not a complete fundamentals curriculum.',
    entries: [
      {
        resourceId: 127,
        summarySlug: 'coding-with-agents/ais-hidden-debt-problem-explained',
        audience: 'Readers examining AI infrastructure obligations',
      },
      {
        resourceId: 33,
        summarySlug:
          'coding-with-agents/ending-ai-slop-thais-castello-branco-taste-labs',
        audience: 'Teams evaluating subjective output',
      },
      {
        resourceId: 49,
        summarySlug:
          'coding-with-agents/why-ai-models-stop-learning-rich-sutton-khurram-javed',
        audience: 'Readers exploring continual-learning proposals',
      },
      {
        resourceId: 129,
        summarySlug:
          'ai/yuval-noah-harari/ai-has-hacked-the-code-of-human-civilization',
        audience: 'Readers considering AI and institutional power',
      },
    ],
  },
} satisfies CatalogCuration;

export const productCuration = {
  assessmentsByResourceId: {
    139: {
      tier: 'useful',
      reason:
        'Collects distinct perspectives on product judgment, expertise, and execution; selected conversations offer attributed experience, not validated management prescriptions.',
    },
  },
} satisfies CatalogCuration;
