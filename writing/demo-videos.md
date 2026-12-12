---
title: The tests started filming the product
label: Field note 04 / Video automation
date: 2026-11-12
context: Automated video, local text to speech
summary: Backend outcomes are easy for an agent to confirm. A frontend outcome is a picture, so the engine started recording every browser flow and turning it into a video a person can actually review.
standfirst: A passing assertion proves a button exists. It does not prove the screen makes sense. Recording the run was how frontend changes became something a person could check without redoing the work.
---

## The problem

A backend outcome is easy to verify. The call returns a status, a row appears, the ledger agrees, and an agent can check all of it without a human.

A frontend outcome is a picture. The assertion can pass while the layout is broken, the empty state is wrong, the modal covers the button, or the animation makes the flow unreadable. None of that shows up in a log line, and none of it is visible in a diff.

So a UI change could be fully "verified" and still be something nobody had seen. The agent had done the work; the evidence did not travel.

## What I shipped

Recording became part of the run. A browser flow is driven and filmed, and the footage is turned into a finished MP4 for that run.

The renderer does the work a person used to do in an editor: loading screens, blank frames and static idle waits are removed, declared waits are fast-forwarded instead of left as dead air, and the remaining footage is joined with short crossfades. Narration is written next to the flow, one line per action, synthesised locally and timed to each click and typing burst. On top of that: a cursor that glides rather than teleports, a spotlight on the element being described, click sounds, a music bed, captions, an accessibility subtitle file, chapter markers, and a title card.

:::cards
The flow is the source of truth :: No separate script, no separate recording session. If the flow still passes, the video can be rendered again. If it fails, the recording shows where.
The outcome travels with the evidence :: A reviewer watches the change instead of rebuilding it locally. The same file serves a pull request and a product demo.
Cut the waiting, keep the proof :: A screen recording used to be a person waiting for a page. The interesting part is the action and what the screen does afterwards.
Narration beside the flow :: The words live in the repo next to the steps they describe, so a product change and its explanation move in the same pull request.
:::

## What changed

Frontend verification stopped being a promise. A UI change arrives with a video of the flow it affects, so a reviewer sees what the agent built, including the parts no assertion covers.

The second effect was free. The same recording is a demo: operations teams and product managers learn a new feature from a short video instead of a live walkthrough, and nobody has to schedule a session to produce it.
