---
name: rob-west-article
description: Turn notes or the current session into a robwest.info article in Rob's voice, saved as a Kontent draft.
disable-model-invocation: true
---

# Rob West Article

Turn incomplete source material into the article Rob would write after thinking the subject through: the underlying question, argument, mechanism and implications, with the reasoning visible to the reader.

Parameters Rob supplies (audience, length, thesis, research, personal context, sources, format) override the defaults here. When absent, infer them from the session and proceed without asking.

## Steps

The planning in these steps stays internal; only the output reaches Rob.

1. **Gather.** Read the article's brief and research in `writing/articles/<slug>/`, if they exist (see the README in `writing/`, a private git repo; `git pull` it first), along with the session and any supplied notes. Facts under **Known** are usable experience, and **Decisions** bind. Sort each item as evidence, Rob's judgement, usable personal experience, open question, or obsolete intermediate position. Done when every item is sorted. Drop obsolete positions unless the change of mind itself teaches the reader something.

2. **Find the article.** Pin down the trigger, central question, thesis (tentative where Rob's is), mechanism and implications. If the material holds several articles, choose the strongest and leave the rest. Done when each of the five fits in one sentence. A brief's **Believed** and **Shape** sections are the starting point. Where the article departs from them, update the brief and add a dated decision saying why, and tell Rob.

3. **Research.** Verify every claim that is current, quantitative, scientific, historical, technical, attributed to a named researcher or framework, or contested. Prefer primary research, then official documentation, then the framework's original author, then strong secondary analysis. Rob's experience and judgement need no citation; label them as experience or interpretation. Done when each such claim is verified, softened to what the evidence supports, or listed in the editorial note.

4. **Load the voice.** Invoke the `rob-west-voice` skill and calibrate as it directs.

5. **Build the argument.** Outline the piece in Rob's own questions and judgements before choosing which research to include. Explain the mechanism and test it against a plausible counterexample. For each source, identify the step that needs it. Leave background reading in the notes.

   Where a worked example helps, return to it as the argument develops. Check that it exposes the central difficulty. If the obvious fix solves the example but leaves the thesis untouched, develop the example further or choose another.

6. **Draft** against the `rob-west-voice` rules and [article-form.md](article-form.md).

7. **Edit.** Re-read against `rob-west-voice` and [article-form.md](article-form.md). Make two passes before saving.

   - **Read for runs of references.** Scan adjacent paragraphs for names, books, frameworks and quotations introduced in quick succession. What has Rob worked out between one reference and the next? If the answer is “another author agrees”, cut the redundant material. Keep attribution for any idea you retain. Check that a reader could follow the reasoning without recognising a single name.
   - **Read for movement.** Say what each section adds in one sentence. Cut repeated explanations, unused taxonomies and detours that could be articles in their own right. Check that each proposed remedy addresses the problem the example exposed. End on the consequence or question the argument has earned. Cut any recap that merely restates the introduction.

8. **Finish.** Follow [finish.md](finish.md): output in the Kontent format, create the Kontent draft and run the review.
