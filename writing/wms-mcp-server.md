---
title: The MCP server that let agents read the warehouse
label: Field note 01 / Agent tooling
date: 2026-09-17
context: Model Context Protocol
summary: First read-only MCP server over live warehouse data, the four decisions that made it safe to hand to a coding agent, and what changed once a lookup stopped being a question for a person.
standfirst: Our agents could write code faster than anyone could answer questions about the warehouse. So I gave them a read-only way to ask the warehouse themselves.
---

## The problem

By the middle of 2026 a large share of our code was written by agents. Warehouse backend, order system, web frontends, integrations, billing. The code was fine. The questions around it were the bottleneck.

Every real task needed a fact that lived in the operations system: does this site hold that item, how far along is that shipment, what does the system say the current state is. The agent could read the repository, not the system of record. So it either guessed, or it stopped and asked a person. Usually me. That is not a writing problem. That is a lookup problem wearing a writing problem's coat.

The Model Context Protocol already solved the shape of the answer: expose tools, let the agent call them. The work was in which facts to expose, and how to expose them without handing a coding agent the keys to production.

## What I shipped

A read-only MCP server over live operational data. An agent signs in, and then it can:

- Look up warehouse and stock information, the same records the operations team uses.
- Look up product and item reference data.
- Follow shipment progress and what work is still outstanding.
- Search the team's own documentation.

That is the whole surface: reads, over data people already use, shaped as tools an agent can call in the middle of a task. It shipped as self-serve setup for both Claude Desktop and Claude Code, with a staging server next to production, so the first person to try it did not need me in the room.

## The four decisions that mattered

The tool list is the easy part. Everything I would defend in a review sat underneath it.

:::cards
Read-only by construction :: The server has no write path to give away. Not a permission flag anyone can flip, not a mode someone can widen later. A read-only boundary you can argue about is weaker than one that does not exist.
Sign in with what you already have :: OAuth through our existing identity provider, so access follows the person, not the token. Nobody provisions a separate account for the agent, and nobody shares a service credential with a laptop.
Scope by what you can already see :: A person reached only the sites their existing account already covered. This one line did more for trust than any amount of documentation, because it made the obvious objection ("does this leak another site's data?") answerable in a sentence.
Setup is documentation :: Two copyable commands, one per client, and a staging endpoint to break first. The install spread because trying it cost a person two minutes, not a meeting with me.
:::

## What changed

The quiet change is the one that matters. A question about the warehouse stopped being a conversation and became a tool call in the middle of work that was already happening. The agent reads the data, writes the code, and checks its own assumption before the pull request exists.

The second change is that the same server became the pattern. When another team needed the same thing, it was a second domain on the same server, with its own documentation, not a new project with its own auth story.

> The value was never the protocol. It was that a person stopped being the API between an agent and a database.

## What I would do differently

Instrument adoption from day one. I can tell you what the server exposes. I could not tell you, in the first weeks, how many people had connected or which questions it saved, because I shipped the tool and not the counting. That is the figure that would have told me which tool to build next.

I would also write the read-only boundary down as a rule, in the repo, before the first tool landed. It held. It held because everyone agreed with it, which is not the same as it being enforced.
