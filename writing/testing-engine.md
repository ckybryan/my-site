---
title: A testing engine AI agents could actually drive
label: Field note 03 / Testing
date: 2026-10-22
context: End-to-end testing
summary: One CLI that brings the whole stack up on seeded data, runs real workflows and writes evidence per run, with a repo shaped so an agent can add a test without breaking the contract.
standfirst: Agents were writing features faster than anyone could prove they worked. So the testing engine became a repo an agent could operate on its own.
---

## The problem

Our end-to-end tests were scripts with folklore around them. You needed the right environment, the right seed data, the right order of commands, and a person who had done it before. That worked when a person ran them. It stopped working when the code was written by something that had never seen the setup.

An agent that cannot stand up the system cannot test the system. It will also invent a reason the failure is not its fault.

## What I shipped

One CLI for the team. It stands up the warehouse backend, the order system, the web apps and a handheld scanner app, writes the environment and seed files a run needs, then runs real workflows against them and writes a result file per run, with a machine-readable result and a JUnit report beside it.

The suites are case files. Each case sets up its own rows, drives the real API or the real UI, asserts, and cleans up what it created. A run records what passed, what failed, how long it took, and which branch of each app it was pointed at.

The repo also carries the workflow as skills: set up a clone, add a case, add a suite, run against a branch, triage a failure, turn a suite into a demo card. That is the part that made it usable by an agent. Docs describe the system. A skill tells the agent what to do next, in order, with the checks that prove it worked.

:::cards
One command, no folklore :: Setup is not a checklist in someone's head. It is a command that ends with a smoke test passing, and if it fails, it says which piece is wrong.
Seed once, assert against yourself :: Every case creates what it needs and deletes what it created. A suite that depends on yesterday's data is a suite that fails for reasons that have nothing to do with your change.
Evidence over impression :: A run writes a result file, not a feeling. The file names the branch and commit it ran, so a green tick can be traced to an actual build.
Isolation by default :: Runs use their own stacks and their own prefixes, so two people, or two agents, do not collide. A cleanup can only remove what the run made.
Agent contract in the repo :: The rules for adding a case are written down and lintable: bootstrap line, how a case ends, exit codes, cleanup registration. The agent can check itself before a human looks.
:::

## What changed

A feature branch stops being a hope. Before a pull request is reviewed, the flows that cover the change have run against that branch, and the run carries the branches it used.

The second effect is subtler. Once the suite was cheap to run, adding coverage stopped being a project. A case is a small file with a clear contract, so an agent can add one in the same pull request as the feature it covers.

## What I would do differently

I would make the failure classification part of the first version, not the second. The engine could tell you a case failed. It could not tell you whether the product, the test or the harness was at fault, so every red run still needed a person to read it. Classification is what turns a test result into something an agent can act on.

I would also resist treating "the suite is green" as the goal. The goal is a suite that would go red if the product broke. That distinction is invisible in a pass count and very visible in a review, which is why the rules about weakening assertions ended up mattering more than the number of cases.
