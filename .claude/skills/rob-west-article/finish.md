# Finishing an article

Takes a finished article text to a reviewed Kontent draft. `rob-west-article` and `grow-article` both end here.

## Steps

1. **Output** the article in the Kontent format below.

2. **Create the Kontent draft.** Create the article as an unpublished draft item via the Kontent MCP, following [kontent-article.md](kontent-article.md). If the brief already records a Kontent item for this article, ask Rob whether to replace that item's draft text instead of creating a new item. Done when the variant exists with every element filled and each component in place; report the item ID and anything Kontent rejected. Then record the item ID in the brief, delete any `draft.md` (Kontent is now the source of truth for the text), and commit and push the writing repo. Skip this step if Rob asked for output only or the MCP is unavailable.

3. **Review.** Invoke the `review-article` skill on the new draft, passing only the item ID and Rob's thesis if he stated one in this session; it reads the brief itself. Leave out any account of what you intended, which would defeat the cold read. Present its report after your own output. Act on the findings only when Rob asks. Skip this step if step 2 was skipped.

## Output: Kontent Article

One labelled block per element of the Kontent `article` content type:

- **Title**: up to 25 words.
- **URL slug**: lowercase, hyphenated.
- **Summary**: up to 75 words; shown in article listings.
- **Meta description**: up to 50 words.
- **Meta keywords**: up to 20 words, comma-separated.
- **Article topics**: terms from the `article_topics` taxonomy, fetched via the Kontent MCP. If none fits, propose a new term for Rob to create.
- **Body**: Kontent rich-text HTML in a fenced `html` block, the format the Kontent MCP and Management API accept. Use `<p>`, `<h2>`, `<h3>`, `<ul>`, `<ol>`, `<li>`, `<strong>`, `<em>` and `<a href>`. A table is `<table><tbody>` holding only `<tr>` and `<td>`, as Kontent has no header cells: the site turns the first row into the column headings. The page template renders the title as `<h1>`, so the body starts at `<h2>`. Quotations and code are Kontent components: mark each with its own `<p>[ATTRIBUTED QUOTE] quoted text (author)</p>`, `<p>[BLOCKQUOTE] quoted text</p>` where no author is given, or `<p>[CODE: language] code</p>`, where language is one of bash, csharp, cshtml-razor, yaml, javascript, xml. Step 2 turns these into real components.

The limits above mirror the `article` content type. If Kontent rejects a value, re-read the type and correct this section.

After the article, add a short editorial note only for points that need Rob's judgement: an unsupported claim, a missing personal example, two plausible readings of the thesis, a fact to verify before publishing.
