---
title: A testing engine AI agents could actually drive
label: Field note 03 / Testing
date: 2026-10-22
context: End-to-end testing
summary: The first engine stood the whole stack up in Docker on one machine, seeded a database, and let an agent prove its own change instead of asking a person to trust it.
standfirst: AI was writing more code than anyone could review by reading it. The first answer was a way to make a change prove itself, locally, before a person looked.
---

## The problem

I did not trust the code. Not because the agents wrote it badly, but because there was so much of it, arriving so fast, that review could not keep up. A diff tells you what changed. It does not tell you whether the thing still works, and at that volume nobody can hold the whole system in their head.

That is a verification problem, and reading more carefully does not solve it. It gets solved by making the change produce evidence: stand the system up, run the real flows against the change, and let the result be something a person can check in a minute.

So the first version was local. Docker brought up the servers, the agent seeded the database, and the agent ran the flows itself.

## What I shipped

One CLI that stands up the warehouse backend, the order system, the web apps and a handheld scanner app in Docker, writes the environment and seed files a run needs, then runs real workflows against them and writes a result file per run, with a machine-readable result and a JUnit report beside it.

The agent does the part that used to need a person: bring the stack up, seed what the tests need, run the suites that cover the change, read the outcome.

The suites are case files. Each case sets up its own rows, drives the real API or the real UI, asserts, and cleans up what it created. A run records what passed, what failed, how long it took, and which branch of each app it was pointed at.

:::cards
One command, no folklore :: Setup is not a checklist in someone's head. It is a command that ends with a smoke test passing, and if it fails, it says which piece is wrong.
Seed once, assert against yourself :: Every case creates what it needs and deletes what it created. A suite that depends on yesterday's data is a suite that fails for reasons that have nothing to do with your change.
Evidence over impression :: A run writes a result file, not a feeling. The file names the branch and commit it ran, so a green tick can be traced to an actual build.
Isolation by default :: Runs use their own stacks and their own prefixes, so two people, or two agents, do not collide. A cleanup can only remove what the run made.
Agent contract in the repo :: The rules for adding a case are written down and lintable: bootstrap line, how a case ends, exit codes, cleanup registration. The agent can check itself before a human looks.
:::

## What changed

A feature branch stopped being a hope. Before anyone reviewed a change, the flows that cover it had run against that branch, and the run carried the branches it used. Reading a pull request became checking evidence instead of guessing at consequences.

The engine also answered the volume problem. Adding coverage stopped being a project, because a case is a small file with a clear contract and an agent can add one in the same pull request as the feature it covers.

It had a hard ceiling, though. Every run needed the whole stack on one machine, and one machine can run only so many of them at once.
