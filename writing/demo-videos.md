---
title: The tests started filming the product
label: Field note 04 / Video automation
date: 2026-11-12
context: Automated video, local text to speech
summary: The engine's scripted demos became narrated training videos: record the flow, cut the dead time, time the voiceover to each click, ship a captioned MP4.
standfirst: We already had scripted demo flows. Turning them into training videos was the difference between a demo that proves something and a demo someone can learn from.
---

## The problem

Every feature needed a walkthrough. Someone recorded a screen, fumbled the pacing, forgot to mention the thing that matters, and then the video was stale a month later because the UI moved.

The team already had the flows. A demo card drives a feature the way a person would: open the page, fill the field, click the thing. If the flow is the script, the video is just the output.

## What I shipped

A command that films a demo card and produces a finished MP4.

It drives the card with a real browser and records it. Then it edits: loading screens, blank frames and static idle waits are removed, explicit waits the card declared are fast-forwarded instead of left as dead air, and the remaining footage is joined with short crossfades.

Narration is written next to the card, one line per action, so the explanation lives with the flow instead of in a script someone has to find. The voice is synthesised locally, timed to each click and each typing burst. The renderer adds a cursor that glides rather than teleports, a spotlight on the element a line is describing, click sounds, a music bed, captions, an accessibility subtitle file, chapter markers, and a title and summary card.

:::cards
The flow is the source of truth :: No separate script, no separate recording session. If the flow still passes, the video can be re-rendered. If it fails, the video is wrong and you know before anyone watches it.
Narration beside the case :: The words live in the repo next to the steps they describe, so a product change and its explanation move in the same pull request.
Cut the waiting, keep the proof :: A demo video used to be ten minutes of a person waiting for a page. The interesting part is the action and the result.
Re-voice without touching the stack :: A saved recording can be rendered again with new narration, which is what makes a fix to one sentence cheap.
:::

## What changed

The video stopped being a deliverable someone had to schedule. A feature's walkthrough is written once, rendered on demand, and it looks the same every time.

The audience changed too. This is training content, not release evidence: operations teams and product managers learn a new feature from a two minute video instead of a live walkthrough, and the person who built it does not have to be in the room.

## What I would do differently

I would treat narration as a reviewable artifact from the first day. The engineering around the video was the easy part. The sentence that explains why a step matters is the part that takes a human, and it deserves the same review as the code it describes.

I would also record the intent behind each cut, not just the cut. When a render looks wrong three months later, the useful question is why that footage was removed, and that answer lived in a commit message instead of in the card.
