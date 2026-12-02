# Feedback log

What people asked for, and what became of it. Newest first.

| Date | From | Request | What happened |
| --- | --- | --- | --- |
| 2 December 2026 | Stijn | "Can you orchestrate each tool writing its own description?" | Done in 0.1.0: About now says what Bank does in two paragraphs of its own (`about` in `eurth.config.mjs`): what you set and what Bank draws, then where to start and what it refuses. Bank has no keyboard shortcuts of its own, so there are none to list. |
| 28 November 2026 | Stijn | Re-check the style guide we should follow, and be sure Bank is ready for launch. | Done in 0.1.0: the handbook had grown from 1.0.1 to 1.11.0. Bank took up its own mark, the suite's sections, Random, the "Save & share" and "Export" cards, Markdown and wikitext, the shared parts of written pages with pictures on each, `svelte-check` and the smoke test. The launch was rehearsed: a build for the door's time, tested, and a dry run of the deploy. |
| 15 November 2026 | Stijn, testing on desktop | The preview should stay visible while scrolling, as on Flagwright, so a change shows at once. | Done in 0.1.0: the result (note, values, share row) stays in view beside the form; on a phone the note itself stays at the top. Download and the profile file moved into the form as steps 7 and 8, so the preview is there for them too. |
| 15 November 2026 | Stijn, testing on desktop | Number the sections on the left, so you remember where you are. | Done in 0.1.0: eight numbered steps, each folding away, with the open ones' numbers filled in. |
| 15 November 2026 | Stijn, testing on desktop | The dropdown menus look ill designed. | Done in 0.1.0: drawings and rosettes are chosen from small pictures, borders, paper and colour schemes from buttons; the three dropdowns that remain have room for their arrow, which is drawn inside the rounded edge. The native arrow of `eu-select` hugging the edge is worth fixing in @eurth/style for every tool. |
| 14 November 2026 | Stijn | A nice paper-like texture for the background of the notes. | Done in 0.1.0: the paper has a generated texture (a fine grain by default, or laid, aged or plain), made by an SVG filter from a few numbers. No picture is downloaded or stored. |
