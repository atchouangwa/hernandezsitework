# Build handoff: inner pages (read fully before writing)

Repo: `/Users/alo/digital-pathway-sites/hernandezsitework` (Astro 5, static). The home page `src/pages/index.astro` is finished: read it first and match its craft.

## Facts and copy (hard rule)
- The only source of facts is the old site's copy: `/Users/alo/AutmnOS/clients/digital-pathway/drafts/2026-12-18/hernandez-sitework/0-old-site-copy-2026-12-18.md`. Find your page's block there.
- Keep each page's TITLE, DESC and H1 exactly as in that file. Keep every FAQ question and answer word for word.
- You may reorder, cut repetition and tighten sentences. You may NOT add a fact, number, claim, promise, price, license, insurance, review, year count, equipment name or guarantee. No testimonials. No "trusted", "best", "top-rated", "professional-grade" filler.
- Plain words, short sentences. No em dashes. "Se habla español" stays, wrapped in `lang="es"`.
- Phone, email, hours and links come from `src/data/site.ts` (`site`, `tel`, `sms`, `mailto`, `services`), never typed by hand.
- Every photo and clip is from the client's own demolition jobs. Captions must say only what the photo shows. Never present a photo as a different kind of job.

## Design system ("The Lot Line")
- Tokens and base classes: `src/styles/global.css`. Use only the semantic tokens (`--bg --bg-2 --fg --muted --line --line-strong --accent --accent-fg`) so sections work on both surfaces. No new colors, no new fonts, no border-radius, no shadows, no gradients except the hero scrim.
- Sections: `<section class="sec" data-surface="dark|light">` with `<div class="wrap">`. Alternate surfaces for rhythm. Section header: `<header class="sec-head"><p class="tag">Label</p><h2>…</h2><p>…</p></header>`.
- Classes ready to use: `.tag`, `.lede`, `.muted`, `.link`, `.btn` / `.btn--primary` / `.btn-row`, `.facts` (dl of label/value rows), `.prose` (long text), `.answer` (short-answer box), `.plat` + `.cap` (corner marks and mono caption), `.ground` (scale-bar divider), `data-reveal` (fade up on scroll; optional `style="--d:.1s"`).
- Page-specific CSS goes in a scoped `<style>` in your page. Mobile first from 320px. Tap targets 44px or more. One `<h1>` per page (PageHero renders it). Headings in order.
- Do not copy the home page section-for-section. Each page gets the layout its content needs. Avoid three identical cards and icon grids.

## Components (import from `../components/…`)
- `Base` (`../layouts/Base.astro`): props `title`, `description`, `graph?` (array of JSON-LD nodes), `noindex?`, `pageType?` (e.g. `'AboutPage'`, `'ContactPage'`).
- `PageHero`: props `tag`, `title` (the H1), `crumbs` ([{name, href}] after Home; last is current), `photo?` (imported image), `photoAlt?`, `photoCaption?`, `photoFocus?`, `service?` (quote-form key), `actions?` (default true). Slot = the lede paragraph text (answer-first: what it is, for whom, what happens next).
- `Actions`: quote + call buttons. Props `service?`, `where?`, `note?`.
- `FaqList`: props `title`, `faqs` (type `Faq` from site.ts: `{q, a, aHtml?}`; `a` plain text, `aHtml` same words with links), `tag?`, `surface?`.
- `CtaBand`: props `title`, `service?`; slot = one sentence.
- `LotStates`: the five-state lot drawing (house demolition only). Prop `level?`.
- `JobPhoto`: props `src`, `alt`, `caption?`, `note?`, `ratio?`, `sizes?`, `widths?`, `eager?`, `focus?`.
- `JobVideo`: props `file` (in `public/video/`), `poster` (imported from `src/assets/posters/`), `label`, `caption`, `ratio?`.
- `Arrow`: the arrow icon for buttons and links.
- Schema helpers in `src/data/schema.ts`: `serviceNode(origin, href, name, description)`, `faqNode(origin, path, faqs)`, `crumbNode(origin, trail)`, `videoNode(...)`. `const origin = Astro.site!.origin`. Every page passes `crumbNode`; pages with FAQs pass `faqNode`; service pages pass `serviceNode`.

## Assets
Photos in `src/assets/photos/` (all portrait 3:4 except roof): `brick-house-teardown.jpg` (excavator tearing into a brick house), `roof-coming-down.jpg` (bucket pulling down a roof), `broken-slab-pile.jpg` (broken concrete slabs piled by an excavator), `debris-haul-trailer.jpg` (dump trailer loaded with debris), `graded-lot.jpg` (cleared lot graded smooth, house gone).
Clips in `public/video/` with posters in `src/assets/posters/`: `house-teardown.mp4` (540x806, use ratio "540 / 806"), `walls-coming-down.mp4`, `debris-pile.mp4`, `graded-lot-pan.mp4` (all 9:16).

## Quote form service keys
`house-demolition`, `lot-clearing`, `lot-grading`, `concrete-removal`, `pool-removal`, `other`.

## Working rules
- Write only the files you are assigned. Do not edit shared files (`global.css`, layouts, components, data). If a shared piece is missing or broken, say so in your report.
- No new dependencies. No client-side script unless your page truly needs it.
- Check your work: `npx astro build --outDir dist-<yourname>` must pass, then delete that folder. Do not start a server, commit, push or deploy.
- Report in under 150 words: files written, anything you cut or could not verify, anything shared you need changed.
