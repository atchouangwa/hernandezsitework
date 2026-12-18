# Design decisions: Hernandez Site Work (2026-12-18)

```yaml
project: Hernandez Site Work
vertical: residential demolition and lot prep, Dallas TX
audience: Dallas home builders, developers and lot owners, mostly on a phone, many Spanish-speaking
primary_conversion: free quote (form, call or text)
project_mode: overhaul (new code, new look; brand, facts and every URL preserved)
verified_brand_constraints:
  - logo is white and blue on dark; the owner likes black that matches the logo
  - real job photos and videos only; full-screen hero video (owner, mentorship call 2026-12-16)
creative_thesis: "The Lot Line. The site is drawn like the lot itself: a plat drawing of one lot in five states, a survey scale bar between sections, corner marks on every job photo."
emotional_register: direct, capable, owner-run; no hype
hero_archetype: full-bleed job footage, one very large headline bottom-left, quote and call buttons
composition: ruled ledgers and label/value rows instead of cards; asphalt and bone surfaces alternate
typography: Bricolage Grotesque 800 (display), Hanken Grotesk (body), Geist Mono (labels and numbers)
color_logic: asphalt #0b0c0e and bone #f2ede3 surfaces; one accent, the logo blue (#4aa8ff on dark, #0a56c4 on bone)
imagery: the client's five job photos and five clips, uncropped where possible, mono captions that say only what is shown
section_narrative: [footage, four facts, what demo day includes, services, recent work, builders, how it works, questions, quote]
proof_treatment: footage and plain scope instead of badges or reviews (none exist yet)
signature_interaction: the five-state lot drawing; service ledger rows that slide on hover
motion_intensity: minimal (hero video, lazy clips, one fade-up; all off under reduced motion)
patterns_avoided:
  - badge rows and star ratings (nothing to verify)
  - three identical icon cards
  - stock photos and stencil "demolition" type
prior_projects_compared:
  - Handled Auto Detailing ("Spec Sheet": Archivo + Inter, light spec tables)
  - It's ALLLL Rice (Archivo, food photography)
originality_delta: "New type pairing, a two-surface asphalt and bone palette, and plat drawings that only make sense for a lot-prep company. The old Hernandez site was all dark with Barlow Condensed and card grids."
unknowns: [license or city registration, insurance, years in business, reviews, street address, Google Business Profile]
```

## Rules for anyone editing this site
- Facts live in `src/data/site.ts`. Nothing on a page may say more than the client has confirmed.
- Colors, type and spacing are tokens in `src/styles/global.css`. Sections pick a surface with `data-surface`.
- Every URL from the old site is kept at the same path, with no trailing slash.
- The Vercel address is kept out of search (`vercel.json`). The real domain is the canonical address.
