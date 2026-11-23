---
title: "Designing for trust in AI answers"
kind: case
type: protected
categories: ["UX & Product"]
client: "KiteEdge (Contours)"
role: "CPO/CXO"
year: "2026"
legacyUrl: "https://scottrobinson.co.uk/project/designing-for-trust-in-ai-answers/"
order: 2
outcome: "Chose citations as the place where trust is won or lost, and the redesign helped win a pharma proof of concept."
intro: "Contours answers asset managers' questions from licensed research. Citations hadn't changed since the MVP, and small details like these decide whether people trust an answer. Testing them, I found a bigger problem. When the assistant blended several documents into one paragraph, analysts who might disagree read as consensus. I redesigned the citations and wrote prompt rules to keep each analyst's view visible."
heroImage: ""
heroAlt: ""
heroPortrait: ""
thumbnail: ""
---

## When one confident voice flattens several analysts

Analysts adopt an AI assistant only if they can check its answers and defend them to someone else, so trust decides whether Contours gets used. It answers questions from licensed research, so every claim has to trace back to a page in a source. The citations panel didn't follow an academic numbering standard, and had no popover for quick look-up. Citations also had to show different content depending on the user's permissions: licensed, not licensed, or licence pending approval. Where access was missing, the citation needed to offer a licence request action.

When investigating the current implementation of citations, I discovered another issue. When the assistant combined material from several documents into one paragraph, even though it is cited correctly, it stripped out the context that showed where each point came from. A synthesis written in one confident voice flattened several analysts, who may disagree, into apparent consensus. That is a trust problem in how a reader views the synthesised evidence.

## Rebuilding the citations

I set how Contours presents evidence, to the standard an academic reader would expect. Inline markers follow academic conventions (Vancouver, Chicago, APA), and a style switcher changes only how citations look on screen. The System style cites at a paragraph level.

The popover let analysts step through citations within a response and within a document, without opening the side sheet or document viewer. It also showed the first three lines of the referenced paragraph.

I prototyped the panel directly in Claude Code as React components, built on the token-based design system.

Licensing state changes what each citation shows, depending on the user's permissions. Licensed content has no badge. Pending approval shows a clock. Unlicensed content shows a padlock, and its popover offers a licence request instead of the quote.

Feedback asked for hover-triggered popovers and full-paragraph quote expansion. I said no to both to protect the core use, checking a claim quickly and moving between citations. Hover would have broken that navigation, and the popover only needs to confirm the source and hand off to the document viewer.

Testing MMDR with a pharma research template, I found a citation numbering bug, where numbering reset at section boundaries. I took it to the CTO, who identified the cause, and we raised it with the Head of AI. The fix assigned marker numbers in one pass after generation, using stable per-citation IDs.

## Rules that keep each analyst visible

I wrote prompt-layer rules that require the AI to name the analyst behind each opinion, separate opinion from fact, and flag where sources disagree. I tested them by exporting reports before and after the rules and reading each one against them. Divergence flagging needed its own rule: in one case the data reached the model but wasn't flagged, so a separate rule with a trigger test fixed it.

## Promising, but not validated

The citation feature was released in both the assistant and MMDR. The numbering fix shipped, and in-body author referencing became a user-selectable feature. The release helped us win a proof of concept for a new pharma vertical using PubMed data, which needed academically rigorous citations.

On a before-and-after pair of reports, named analysts in the prose went from none to 48 lines, and interpretation was labelled explicitly seven times. These are counts of presence, not accuracy, and each run was a single generation, so the result is promising but not validated. The next step is the Head of AI. I'm making the case for building the rules into the system prompt, so every answer follows them by default rather than only when the pre-prompt is used.