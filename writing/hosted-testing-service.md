---
title: Testing became a service the agents call
label: Field note 05 / Agent tooling
date: 2026-12-11
context: Hosted platform, MCP, automated review
summary: The testing engine grew into a hosted service agents call over MCP, with self-correcting runs, coverage maps, and merges gated on a passing run.
standfirst: Running the whole stack on a laptop set the ceiling, and a person judging every run set the pace. Moving the engine into the cloud lifted both.
---

## The problem

The engine ran on a laptop. Every app, the database, the browser, the seeded data: the whole stack on your own machine, and a full run took that machine out of commission for as long as it ran. It wanted a fast laptop, a warm stack and a quiet hour. Two people could not run at once, and a coding agent could not run at all unless someone lent it a machine.

That was the ceiling. The tests were fine. Where they ran was the problem.

The second half was the approval. Every change needed a person to run the flows, read the result, judge it, and approve the pull request. That person was usually me, and the queue grew with the codebase.

## What I shipped

The engine now runs as a service with an MCP endpoint in front of it. A run gets its own machine in the cloud, so nothing lands on a developer laptop.

An agent sizes the change, asks for the suites it covers, and starts a run. While it runs the agent can follow it, and afterwards it can read the logs, watch the recorded video, and compare the outcome against the main branch.

That closes the loop the agent was missing. It reads why a case failed, decides whether the test, the product or the harness is at fault, fixes the thing it owns, and runs again.

:::cards
The run is a record, not a session :: Every run keeps its state, its result and its video, so a failed run can be read later by someone who was not there. Gating a merge needs evidence that survives the tab being closed.
Failures get a verdict :: A failure is not a red X, it is a classification: a product bug, a test that disagrees with the product, a harness problem, or something already failing on main. An agent that cannot classify cannot self-correct.
Coverage lives next to the code :: Each app has a map from code areas to the suites that cover them, so a branch asks which tests it needs instead of guessing. Maps are reviewed like code.
Merge is gated on the run :: An automated reviewer grades a pull request against written rules and hard gates: are the right tests in place and passing, and are trusted files untouched? It approves what passes and says in plain words why it held anything else.
:::

## The part that was not obvious

Gating merges on a machine is a trust problem before it is a technical one. Two things made it workable.

The rules are written down, in the repository, where anyone can read them and argue with them. A reviewer that cannot be quoted is a black box, and a black box gets bypassed the first busy week.

And the reviewer cannot approve its own machinery. Changes to the pipeline configuration, to ownership, or to the rules themselves always go to a person. That single carve-out did more for the design than any amount of tuning.

## What changed

Pair a test change and a product change, and the pair merges on its own once both sides pass. The engineer does not sit in the middle waiting for two checks, and the change still carries evidence.

The machine stopped being the constraint. A run no longer depends on whose laptop is free or how much memory it has, and several runs go at once because each one gets its own.

The teams also stopped treating a preview environment as the place where truth is discovered. The suite runs before the PR needs a human, so a preview is for looking at, not for finding out.

## What I would do differently

I would build the reviewer's explain path first. The first version could hold a change correctly and still cost the author a ten minute conversation to understand why. Approval is half the job. A plain sentence about what is missing is the other half, and it is the half that decides whether people trust the gate.

I would also instrument the queue from the start: how long a branch waits between push and merge, and how often a person is the one who closes it. Those two numbers are the whole argument for the next release, and they are much easier to collect before the thing is popular.
