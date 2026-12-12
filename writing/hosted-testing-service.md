---
title: Testing became a service the agents call
label: Field note 05 / Agent tooling
date: 2026-12-11
context: Hosted platform, MCP, automated review
summary: The local engine hit the limit of one laptop, so runs moved to the cloud with a throwaway environment each. The agent starts the run, reads the outcome, fixes what it owns, and merges on evidence.
standfirst: The engine worked, and then it hit the ceiling of one machine. Moving runs into the cloud removed the ceiling, and made the whole loop something an agent could own.
---

## The problem

The local engine proved that a change could produce evidence. It also proved how much one computer can do.

Every run needed the whole stack: several apps, a database, a browser, seeded data. It wanted a fast laptop, a warm stack and a quiet hour, and a full run took that machine out of commission while it worked. Two people could not run at once. A coding agent could not run at all unless somebody lent it a machine, and the number of parallel runs was capped by the specs of whichever laptop was free.

The second half was the approval. Every change still needed a person to run the flows, read the result, judge it and approve the pull request. That person was usually me, and the queue grew with the codebase.

## What I shipped

The engine became a service with an MCP endpoint in front of it, and the runs moved into the cloud. Every run gets a throwaway environment of its own, so nothing lands on a developer laptop and nothing is left behind afterwards.

An agent sizes the change, asks for the suites it covers, and starts a run. The run records its outcome, and the record is the point: logs, the video, the result per case, and a comparison against the main branch. The agent reads why a case failed, decides whether the test, the product or the harness is at fault, fixes the thing it owns, and runs again. Several runs go at once because each one has its own machine.

Then the pull request hooks in. A check on the change starts a run against the pull request head and posts the result back, so the branch carries its own proof instead of pointing at a run somebody has to go and find.

The last piece is approval. An automated reviewer grades the pull request against written rules and hard gates, approves what passes, and explains in plain words why it held anything else. Pair a test change and a product change, and the pair merges on its own once both sides pass.

:::cards
The run is a record, not a session :: Every run keeps its state, its result and its video, so a failed run can be read later by someone who was not there. Gating a merge needs evidence that survives the tab being closed.
Throwaway by default :: A run builds what it needs and disappears, so an abandoned run costs nothing and a broken run cannot poison the next one.
Failures get a verdict :: A failure is not a red X, it is a classification: a product bug, a test that disagrees with the product, a harness problem, or something already failing on main. An agent that cannot classify cannot self-correct.
The pull request carries its own proof :: The check runs on the pull request head and reports back to the change, so nobody has to trust a result that lives on someone else's screen.
Merge is gated on the run :: Approval comes from the run plus the written rules, not from a person being free. What passes merges, and what does not comes back with a reason.
:::

## The part that was not obvious

Gating merges on a machine is a trust problem before it is a technical one. Two things made it workable.

The rules are written down, in the repository, where anyone can read them and argue with them. A reviewer that cannot be quoted is a black box, and a black box gets bypassed the first busy week.

And the reviewer cannot approve its own machinery. Changes to the pipeline configuration, to ownership, or to the rules themselves always go to a person. That single carve-out did more for the design than any amount of tuning.

## What changed

Developers got faster in the boring way: less waiting. A branch proves itself before anyone reads it, review is about the decision instead of the mechanics, and a paired change merges once both sides pass rather than waiting on two separate checks.

The machine stopped being the constraint. A run no longer depends on whose laptop is free or how much memory it has, and the number of runs in flight is a limit someone chooses, not a property of hardware.
