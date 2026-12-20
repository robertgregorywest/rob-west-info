---
name: grow-article
description: Draft a robwest.info article with Rob block by block from its brief, in his voice, then hand it to Kontent.
disable-model-invocation: true
---

# Grow Article

This is **exploit**: commit to the structure and mine the **pile** (the brief, research and Rob's notes) to grow the article one **block** at a time. Rob approves or rewrites every block, so the voice comes from him, and his rewrites teach `rob-west-voice` what it missed.

The working copy is `writing/articles/<slug>/draft.md` (see the README in `writing/`).

## Steps

1. **Read the pile.** `writing/` is Rob's private writing repo (`robertgregorywest/rob-west-writing`). Clone it there if it's missing; otherwise `git pull`. Read the article's `brief.md`, `research.md`, its series file and any notes Rob passes, in full. Invoke `rob-west-voice` and calibrate as it directs, then read [article-form.md](../rob-west-article/article-form.md) and the [writing smells](../review-article/smells.md). If `draft.md` exists, resume from it: rebuild the grounded list from its blocks and continue after the last one. Done when you can state the thesis, mechanism and strongest objection from the pile.

   With no brief, say that `shape-article` is the usual route. If Rob wants to go on, his notes are the pile, and in step 3 the openings may each imply a different thesis. Write the chosen thesis into a new `brief.md` with status `drafting`.

2. **Settle the reader.** A concept is **grounded** when the reader can lean on it: they walked in knowing it (a **prerequisite**), or an earlier block introduced it. The unit is the idea, not the word; where the idea has a name, grounding it lands the idea and the name together. A block may lean only on grounded concepts, and every block grounds what it introduces. Keep the grounded list for the rest of the session.

   `shape-article` records the reader and prerequisites under **Shape** in the brief. When the brief has none, agree them with Rob now, recommending an answer, and record them there. Demand too much and you shut readers out; ground too much inside and the opening drowns in definitions. Done when the brief records a reader and prerequisites Rob has agreed.

3. **Choose the opening.** Draft 2–3 candidate openings in Rob's voice from pile material, each a different trigger or way in to the brief's thesis. Show them all and have Rob pick one, combine them or write his own. If the chosen opening shifts the thesis, update **Believed** and log a dated decision. Done when Rob has chosen and the opening is in `draft.md`.

4. **Grow the article.** Repeat until Rob says the article is done:

   1. **Find the next move.** Given what's on the page, what does the reader need to hear next? A brief whose **Shape** sets out the movement is the route map: follow it, and name any departure. When the next move needs an ungrounded concept, grounding it is the next move.
   2. **Propose the block.** State its job in one sentence, its form (see [Form](#form)), the concepts it leans on and grounds, and the pile material it uses. Then give the block, checked against the `rob-west-voice` guardrails. Rob may write any block himself instead.
   3. **Grill it.** Ask the one or two questions from [Grilling](#grilling) that bite hardest on this block, each with your recommended answer; ask none when nothing bites. Refuse weak transitions. Cut a block that does nothing the previous one didn't.
   4. **Name gaps.** When the pile lacks something the block needs (an example, an experience, a source), say so and ask Rob: "This needs an example and the pile has none. Give me one or we cut the section." Record his experience under **Known**, in his words, with the date. For a new claim, read the source itself, hold it to the Evidence rules in `rob-west-voice`, and add it to `research.md`.
   5. **Write it.** Append the agreed block to `draft.md`. Re-read the file before every write, because Rob may edit between turns, and edit a revised block in place, leaving the rest alone.
   6. **Log rewrites.** When the agreed block differs from your proposal, add both to `rewrites.md` beside the draft, with a line on what Rob changed.

   After each section's last block, and before the session ends, commit and push the writing repo ("Grow <title>: <section>").

5. **Read it whole.** Read `draft.md` end to end for the smells a block-by-block view hides: sprawl, restated thesis, unused framework, recap ending, an ending the argument hasn't earned. Propose each fix to Rob and make only those he agrees. Done when every proposal is settled.

6. **Learn from the rewrites.** Read `rewrites.md` for patterns that recur across rewrites: phrasing Rob replaces, hedges he cuts, moves he adds. Propose each pattern as a rule for `rob-west-voice` or an entry in `smells.md`, with its case, and edit those files only with Rob's approval. They live in `rob-west-info`, so leave the changes there for Rob to commit. Done when each pattern is accepted or dropped.

7. **Finish.** Turn `draft.md` into the Kontent article and follow [finish.md](../rob-west-article/finish.md).

## Grilling

Turn each [writing smell](../review-article/smells.md) that could apply to the block into a question for Rob, so problems get caught as each block lands, before `review-article` runs. These questions about the block itself come on top of the smells:

- What does this block do for the reader that the previous one didn't? If we cut it, what breaks?
- The opening promised X and we've drifted to Y: re-thread it, or change the opening?
- This sentence is doing two jobs: split it or pick one.

## Form

Argue each form choice out loud with Rob, against [article-form.md](../rob-west-article/article-form.md). Two choices it leaves open:

- **Quote or paraphrase.** Quote when the original wording is the point; paraphrase when only the idea matters, with credit.
- **Code block or inline.** Multi-line or illustrative code is a block; a single identifier stays inline.

In `draft.md`, write headings as `##`, quotations as `> quoted text (source)` and code as fenced blocks with a language. Step 7 turns these into Kontent HTML and components.
