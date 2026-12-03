---
title: "Parallel Browser Automation with Isolated Browser Forks"
resourceId: 235
date: "2026-11-05"
---

Cloudbrowser's guide explains how to give each automation worker a copy of a prepared Chrome profile. It uses its own browser service to illustrate a more general problem. Separate browsers can still send writes to the same account on a website.

### Main takeaways

- **Give workers separate browsers and assignments.** Two CDP clients attached to one Chrome instance share its tabs and profile. The guide recommends assigning one browser and a distinct slice of input records to each worker. For form submissions, compare the results with the destination's confirmation IDs.
- **Prepare the profile before copying it.** Cloudbrowser requires the source browser to be paused before a fork. Pausing closes Chrome so it can flush saved profile data. The vendor reports checking cookie and local storage inheritance and later writes to each profile. Each worker should expect to reopen a page and check where the workflow left off.
- **Account permissions still apply after a fork.** Workers that inherit the same login may be able to edit the same remote records. Coordinate those writes or use separately authorized accounts when appropriate. Cloudbrowser requires a new connection grant for each fork, and the inherited website login still needs to be treated as sensitive.

The inheritance checks describe the vendor's paused-fork path. Shared-account behavior depends on the target service and the permissions it grants.

Full article · [Parallel Browser Automation with Isolated Browser Forks](https://cloudbrowser.tv/blog/parallel-browsers).
