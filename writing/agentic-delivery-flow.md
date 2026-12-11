---
title: The first feature shipped by a product manager
label: Field note 02 / Delivery
date: 2026-09-30
context: Agentic delivery
summary: The first delivery flow where a product manager takes a feature from request to shipped, with the engineering steps in between automated.
standfirst: If agents can write the code, the interesting question stops being how fast they type and becomes who can start the work.
---

## The problem

The bottleneck had moved. Writing a feature was no longer the slow part. Waiting for someone to pick it up, stand up an environment, wire the pieces and cut a release was.

A product manager could describe the change precisely and still wait days for a branch to exist.

## What I shipped

The first flow where a product manager takes a feature from request to shipped, with the engineering steps in between automated.

The request becomes a scoped change. The change gets a branch, the stack comes up against it, the tests run, and the evidence comes back attached to a pull request a person can read. What the product manager does is decide what good looks like and check the result. What they do not do is run a sequence of commands to find out whether the idea works.

:::cards
The request is the spec :: A written request with examples is enough to start, because the first output is a change that can be read and argued with, not an estimate.
Same gates as everyone :: The flow does not get a shortcut. Tests, review and the same approval rules apply, so speed does not come from skipping the parts that make a change safe.
A person still owns the decision :: The point is to remove the wiring, not the judgement. The product manager decides whether the result is right, and an engineer can still stop it.
:::

## What changed

The gap between "we should try this" and "here is a branch that tries it" collapsed to hours. That changed the kind of change people were willing to attempt, which is a bigger effect than the time saved.

## What I would do differently

Measure the flow from the first week. Cycle time per feature and how many product managers actually used it are the two numbers that decide whether a delivery flow is real or a demo, and I did not have either of them when it shipped.

I would also write down what the flow refuses to do. The automated steps are the visible part. The boundaries, where a person must look before the machine proceeds, are the part that keeps a fast flow trustworthy.
