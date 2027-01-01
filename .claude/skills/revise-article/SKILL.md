---
name: revise-article
description: Revise a published robwest.info article with Rob, from his first doubt about it to the live page checked and the brief brought up to date.
disable-model-invocation: true
---

# Revise Article

The article is live, so every change is a change to something readers already have. Rob's doubt starts the revision, and publishing it is his decision, made in Kontent.

If Rob says he has published a revision, go straight to step 7.

## Steps

1. **Establish the baseline.** `writing/` is Rob's private writing repo (`robertgregorywest/rob-west-writing`); clone it there if it's missing. Work on an up-to-date `main`. If the checkout is on another branch, or has unpushed or uncommitted work, show Rob what's there and agree where it goes before you write to the repo.

   Read the article's `brief.md`, its `research.md`, its series file and the latest report in `reviews/`. Then fetch the published version (`get-published-content-item-variant-version`) and the current one (`get-content-item-variant`, which returns an open draft if there is one). Language `00000000-0000-0000-0000-000000000000`.

   Rob edits in Kontent between sessions, so differences the brief doesn't explain are his: keep them, and log them under **Decisions**. An open draft is the text to revise, once Rob confirms it's still wanted. Done when you can say which text you're revising and how it differs from the live one.

2. **Size the change.** Tell Rob which of these it is, and why:

   - **Correction**: a typo, link, fact or phrase, with the argument untouched. Go to step 5 once the edit is exact and any new fact has been checked at its source.
   - **Sharpening**: the same thesis, made clearer or better supported.
   - **Change of argument**: the mechanism, the answer to an objection, the example or the conclusion moves. Update **Believed** and **Shape** in the brief once Rob agrees the new position.

   Material that belongs to another article goes to `ideas.md`, in Rob's words, under the entry it fits. If the thesis itself is changing, stop and suggest `/shape-article` on the existing brief. Done when Rob's doubt is traced to the passages that cause it, including passages he didn't name.

3. **Propose.** Invoke `rob-west-voice`, calibrate as it directs, and read the [writing smells](../review-article/smells.md). Give the diagnosis first, then the exact text of each changed passage and where it goes. Check each against the sections around it and the ending: a new passage often answers, repeats or undercuts something further on.

   Mark every **ghostwritten** line: one that states a fact, experience, opinion or inference Rob hasn't supplied and no source you've read supports. Done when Rob has the full text of every change, with its ghostwritten lines marked.

4. **Settle the ghostwritten lines.** Each ends up confirmed by Rob, supported by a source you've now read, softened to what he does believe, or cut. "Apply all" approves the wording; ask about each remaining line by name. Record what Rob confirms under **Known** with the date, and new sources in `research.md`. Done when every line is settled, or Rob has chosen to carry it into the draft as an open question.

5. **Apply.** Fetch the variant again, in case Rob has edited since. If the current version is the published one, call `create-new-content-item-variant-version` first. Make the agreed edits in the body as fetched, keeping its component IDs. Element and component IDs are in [kontent-article.md](../rob-west-article/kontent-article.md).

   Where the argument moved, check the title, summary, meta description and keywords against it. Keep the slug and publish date unless Rob asks: an old URL has no redirect.

   Replace the variant's `note` with only the open questions Rob must answer before publishing. The Evidence reviewer reads the note, so the account of what changed goes in the brief. Then diff the saved text against the text you fetched. Done when the diff shows the agreed edits and nothing else.

   Update the brief's status line, add a dated decision giving Rob's reason in his words, and commit and push the writing repo ("Revise <title>: <change>").

6. **Review in proportion.** Invoke `review-article` on the draft with the item ID alone, naming the reviewers to run:

   - **Correction**: no review.
   - **Sharpening**: Regression and Evidence.
   - **Change of argument**: all five.

   Use the larger review when the article has been published since its last report without one, because small revisions add up. Rob can skip a review; log that he did. Act on findings only when Rob asks, returning to step 3 for each round. Done when Rob has the report, or the decision to skip is logged. Tell him what's still open and that the draft is ready for him to publish.

7. **Close, once Rob has published.** Fetch the published version and compare it with the last draft. Changes are Rob's final edits: log them. Then check that the live page at `https://robwest.info/articles/<slug>/` serves a phrase this revision added. If it still serves the old text, the Netlify build may be running or may have shipped stale content; see [deploys.md](../../../docs/agents/deploys.md).

   Bring everything that describes the article up to date: the brief's status line and **Decisions**, its entry in the series file, and any entry in `ideas.md` or later brief that relies on what changed. Commit and push ("Publish revision of <title>"). Done when the live page is confirmed, the push has succeeded, and Rob has heard which open questions went live with it.
