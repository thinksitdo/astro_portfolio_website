---
title: "Integrating search results into an AI assistant"
kind: case
type: protected
categories: ["UX & Product"]
client: "KiteEdge (Contours)"
role: "CPO/CXO, owned the roadmap"
year: "2026"
order: 3
outcome: "Sequenced search into a staged roadmap and backed the CTO on the evidence, so edit scope shipped first and set the pattern for later stages."
intro: "In a conversation-first MVP, documents were only visible as cited sources. Adding search results reached into many existing and planned features, so the rollout had to be sequenced. I investigated where results would appear, proposed a phased roadmap, and we built edit scope first."
heroImage: "TODO"
heroAlt: "Edit scope, the first stage shipped. Users could see and refine the documents shaping the assistant."
heroPortrait: ""
thumbnail: "TODO"
---

## Documents existed only as evidence

Contours launched conversation-first, tackling hallucination before search. That meant the only way to see a list of documents was through the sources cited in an answer. Documents existed in the product only as evidence for something the assistant had said, with no way to simply find, browse or gather them. Remote and in-person MVP testing with expert users, and later alpha feedback, confirmed the gap. Users wanted to filter what the assistant drew on, and also to see the documents that made up that scope, refine the list, and save collections of research as reusable scopes.

Search results would affect many existing and planned features, including how scope is set and edited, how evidence is gathered into collections, how the assistant responds, and how research is discovered in the first place. Tackling all of them at once would have meant a large, risky release, with each change affecting the others. So I set one rule for the rollout, that each stage had to be useful by itself.

## Four places search results would appear

I identified four major features where search results would appear, and made them the focus of the investigation. I designed it all directly in code with Claude Code.

- **Global search.** Fast lookup across everything, with filters and faceting, from anywhere in the product.
- **Browse.** Provider research in predefined categories, so users could discover research without knowing what to search for.
- **Assistant responses as results lists.** For questions best answered with documents rather than synthesis.
- **State-based search.** Editing what shapes the assistant through the search and collection editors.

![Four places results would appear. Each one suits a different way of working.](TODO "Four places results would appear. Each one suits a different way of working.")
![Two routes, one results page. Global search and the assistant both lead to the same full results.](TODO "Two routes, one results page. Global search and the assistant both lead to the same full results.")

This meant a second kind of response. Every MVP answer was a synthesis backed by citations, while search results were a list of the evidence itself. Global search and the assistant both led to the same full results page, and we planned to use analytics to see which route users preferred.

## Backing the CTO on the evidence

I proposed starting with browse, then full search with filtering, then state-based search, such as edit scope. Browse would add immediate value as a new feature, letting users see their whole universe of research independently of the assistant. The CTO wanted to start with scope, because it would improve the assistant users already had. I checked his position against our research, which showed analysts set their scope first, then search, then look for insights. On that evidence I backed him, with the understanding that the other stages would follow closely behind.

## One chip per type of scope

Before this feature, scope was expressed as a set of filters in the assistant input, each shown as its own chip. As scope extended to attachments and collections, those chips sat alongside document chips, which blurred what was actually shaping the assistant. I proposed one chip per scope type, covering search, collection, attachment and profile. Each type opens its own editor, because each works differently underneath. A collection, for example, is a static set of documents, while a search can be dynamic. We tested the proposal internally and with a small group of investment experts from our advisory board, who agreed it solved the problem, though that was light validation. It went on the roadmap, but other proofs of concept kept taking priority.

![One chip per type of scope. Search, collection, attachment and profile each open their own editor.](TODO "One chip per type of scope. Search, collection, attachment and profile each open their own editor.")

## Edit scope shipped first

Edit scope was built first, shipped, and set the pattern for later iterations. When development moved to a proof of concept to bring in revenue, full search was paused, and because edit scope worked by itself, it stayed useful. The open questions were which route users preferred and why, which needed analytics and more alpha testing.

![Every search state, mapped. The board the rollout stages were planned from.](TODO "Every search state, mapped. The board the rollout stages were planned from.")