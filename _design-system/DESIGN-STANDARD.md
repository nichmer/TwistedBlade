# WWD Design Standard

The design decisions behind a high-quality Wichmer Web Design build, written so any future client site can reach the same level without looking like a copy. Pair it with `MOTION-SYSTEM.md`.

The reference build was a dark, type-led, one-page site for a local service business. The values below are its real numbers, generalized. Brand-specific choices (colors, fonts, copy) are framed as *roles* you fill per client.

---

## 1. Principles

1. **One job per section.** Every section either shows the work, helps visitors choose, helps them find you, or gets them to book or buy. If a section does none of these, cut it.
2. **Type carries the design.** Big condensed display headlines, a quiet sans for reading, and *one* expressive accent face used twice at most. No decorative icon grids standing in for content.
3. **The accent color is earned.** The background color dominates, a light text color provides contrast, and the accent appears only where attention should go: primary buttons, active states, thin rules and one headline word per section at most.
4. **Hairlines over boxes.** Structure comes from 1 px rules, alignment and whitespace, not rounded cards, shadows or gradients.
5. **Change the composition, keep the system.** Each section uses a different layout (split, editorial list, steps, mosaic, accordion), so the page has rhythm while the tokens stay constant.
6. **Honest content.** Never invent reviews, ratings, prices, team members, stats or history. Unconfirmed facts show as visible placeholders until the client confirms them (§9).
7. **Accessible by construction.** Every pairing passes contrast checks, every control has a 44 px or larger target and a focus ring, there's one H1, and the headings are in order.

---

## 2. Color system (roles, not hex)

| Role | Reference value | Rule |
|---|---|---|
| `surface` | near-black `#090909` | Page, header, hero, footer. Never pure `#000`. |
| `surface-raised` | `#151515` | Alternating bands, mobile menu. Defines sections without borders. |
| `line` | `#303030` | Every divider and outline on dark. |
| `fg` | warm white `#F7F4EF` | Headlines and body on dark. Warm, not `#fff`. |
| `fg-mute` | `#B8B4B0` | Secondary text (about 9.7:1 on surface). |
| `accent` | brand color | Primary CTA fill, rules, active states. |
| `accent-hover` / `accent-press` | one step brighter / deeper | Button states only. |
| `paper` | the warm white as a background | **One** inverted section for a deliberate break (reviews / testimonials). |

**Rules**
- **Proportions:** roughly 85% surface, 12% fg, 3% accent.
- **Measure every pairing.** Small accent text on dark often fails (a mid-red was 3.4:1 on near-black). Use it for large text and non-text marks only, or set a lighter accent variant for small text. The client may prefer one unified accent; if so, keep accent off small text.
- **Light sections invert the tokens,** including the focus ring color.
- **Placeholder amber** (`#F0C869`, dashed) is reserved for unconfirmed-content flags and never used as a design color.

---

## 3. Typography

**Three roles, one of each:**

| Role | Reference | Use | Settings |
|---|---|---|---|
| Display | Barlow Condensed ExtraBold (800) | H1, H2, row titles, step titles, menu links | Uppercase, `line-height: .86–.95`, tracking `-0.005em`, `text-wrap: balance` |
| Text | Inter Variable | Body, nav, buttons, labels, prices | 16–18 px body, `line-height: 1.6–1.65`, weights 400/500/600 |
| Accent | A script/brush face | One short phrase in the hero, repeated once at the close | Lower-case, rotated −3° to −4°, about 0.75em of the line it follows, accent color |

Swap the faces per client, but keep the roles. Good substitutes for display are Oswald, Anton, Bebas Neue, Big Shoulders, or a serif such as Fraunces for refined brands. Good accent substitutes are a brush script, an italic serif, or a hand-drawn face.

**Scale (fluid with `clamp`)**

| Level | Size | Notes |
|---|---|---|
| Hero H1 | `clamp(3.75rem, 1.9rem + 8.2vw, 8.75rem)` | About 62 px at 390 wide, 140 px at 1440 |
| Closing H2 (CTA) | `clamp(3.5rem, 1.8rem + 7vw, 8rem)` | Mirrors the hero |
| Section H2 | `clamp(2.75rem, 1.6rem + 4.6vw, 5.5rem)` | |
| Compact H2 | `clamp(2.5rem, 1.6rem + 3.4vw, 4.25rem)` | Process / secondary sections |
| Row title | `clamp(2.25rem, 1.5rem + 3vw, 4rem)` | |
| H3 | 1.875–2.375 rem display | |
| Lede | 1.0625 → 1.125 rem, `fg-mute`, max 34 rem | |
| Eyebrow | 0.75 rem, 600, `letter-spacing: .2em`, uppercase, preceded by a 28×2 px accent dash | Sets context above every H2 |
| Label | 0.75 rem, 600, `.18em` tracking, uppercase | `dt`, footer headings |

**Rules**
- Headlines end with a period ("Find Your Cut."). It gives short headlines a confident, finished tone. Use it consistently or not at all.
- Highlight at most one phrase per headline, either in the accent color or the accent face, never both outside the hero and closing CTA.
- Keep paragraph measure between 34 and 40 rem. Never run body text full width.
- Use tabular numbers (`tabular-nums`) for prices, hours and counts.
- Self-host fonts (`@fontsource`), load only the weights you use, use latin subsets where possible, and give each face a sensible fallback stack (e.g. `'Arial Narrow', Impact` for condensed display).

---

## 4. Spacing and layout

**Container:** `max-width: 1320px`, centered. Side gutter of 20 px on mobile and 40 px from 768 px.

**Section rhythm** (`--section-y`):

| Breakpoint | Vertical padding |
|---|---|
| < 768 | 64 px |
| ≥ 768 | 104 px |
| ≥ 1280 | 136 px |

Use `pt-0` on a transitional section (e.g. an intro that continues the hero) so it reads as part of the previous one.

**Internal spacing ladder:** 4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 56 · 64. For example, eyebrow to H2 is 20 px, H2 to lede 28–32 px, lede to CTA 36–40 px, and header block to content 48–64 px.

**Grid:** a 12-column grid at ≥ 1024 px, with asymmetric splits rather than halves:
- **Headline / support:** 7 / 5 (intro), 5 / 7 (about), 4 / 8 (steps, FAQ), 7 / 5 (closing CTA with a details list).
- **Sticky left column:** on long right-hand content, the left headline is `position: sticky` below the header.

**Breakpoints:** mobile-first at 640 / 768 / 900 (row layout switch) / 1024 (nav and hero switch) / 1280. Verify at 390, 768, 1024 and 1440.

**Header:** 64 px on mobile and 76 px on desktop, fixed. Every anchor offset derives from this token.

---

## 5. Section compositions (the "distinct layouts" kit)

Mix and match; never use the same composition twice in a row.

| Composition | Structure | Good for |
|---|---|---|
| **Cinematic hero** | Full-bleed image to the viewport edge on one side, copy on the other with a directional shade gradient (solid surface up to about 36%, fading out by 70%). On mobile, the image fills the screen behind the copy, with the copy pinned to the bottom and a bottom-up gradient. | Opening |
| **Statement split** | A huge H2 on 7 columns, lede plus text link on 5, a hairline above. | Transitional intro |
| **Editorial menu** | A numbered list of full-width rows: index · display title · description · price/meta · round arrow. Rules between rows. | Services, products, listings |
| **Process band** | On a raised surface: title on 4 columns and 3 steps on 8, with a drawn connector line and the last step's marker filled with the accent. Vertical with a static rule on mobile. CTA after the steps. | How it works |
| **Sticky story** | Sticky headline and copy on the left, a numbered editorial list on the right (big accent numerals plus a display H3 and a short line). | About, approach |
| **Mosaic gallery** | 3-column grid: one 2×2 feature and five 1×1 tiles. On mobile, a 2-column grid with the feature and the last tile full width. Tiny 2–3 px gaps. | Work, portfolio |
| **Inverted proof band** | A `paper` background, an overall rating kept separate from the individual reviews, 3 columns of quotes with hairlines, source attribution. | Reviews, testimonials |
| **Accordion split** | Title on 4 columns, `<details>` list on 8. | FAQ |
| **Closing CTA** | Hero-scale headline with the accent face repeated, primary CTA, and a `dl` of visit details (address, hours, phone, directions) in labelled rows. | Final conversion |

---

## 6. Components and details that add polish

- **Eyebrow dash:** a 28×2 px accent bar before each eyebrow. It ties sections together for almost no cost.
- **Arrows:** one square-cap 2 px stroke arrow, used in every CTA, link and row. One icon style throughout.
- **Round arrow button** (48 px circle, 1 px line) as the row affordance, which fills with the accent on hover.
- **Buttons:** 2 px radius, 48 px (56 px large) height, 600 weight, arrow at the end. One primary CTA per view.
- **Logo lockup:** mark plus wordmark set in the display face with a tiny tracked descriptor below it (`.32em`), set to `nowrap`.
- **Hairlines everywhere:** section starts, list rows, `dl` rows, header-on-scroll, footer bottom bar.
- **Big numerals** (`01`, `02` …) in display type and the accent color for process lists. Small tracked numerals for menu rows.
- **Image frames:** dark raised fill behind every image so loading never flashes white. Fixed aspect ratios.

---

## 7. Imagery

- Use one hero photo that *is* the brand (a product, the space, the craft). Crop it differently for mobile (`<picture>` with a separate mobile source).
- Use real work only. No staged stock. Close-ups beat wide shots.
- Use responsive WebP via the framework image pipeline (`widths` plus `sizes`). The hero is `eager` with `fetchpriority="high"`; everything else is `lazy`.
- Write descriptive alt text from what each photo actually shows.

---

## 8. Accessibility baseline

- Contrast: 4.5:1 for text, 3:1 for large text and UI marks. Record the measured ratios as comments next to the tokens.
- One H1 per page. Footer column headings can be H2s. Put a literal space between headline spans.
- A skip link, a `:focus-visible` ring everywhere, 44 px or larger targets, 8 px or more between targets.
- Native elements first (`<details>`, `<a>`, `<button>`, `<dl>`, `<address>`).
- Phone numbers as `tel:` links. External links get `target="_blank" rel="noopener"`.
- The mobile menu uses `inert` when closed and handles focus (see MOTION §4.9).

---

## 9. Content integrity and the placeholder pattern

- Keep all editable business facts in one config file (booking URL, phone, address, hours, socials, profile URLs) and lists in one content file (services, FAQ, team, gallery).
- **`null` means unconfirmed** and renders as a visible amber dashed `[placeholder]` with `data-placeholder`. Missing images render as hatched "Photo needed" tiles that show the expected filename.
- Before launch, the built HTML should contain zero `data-placeholder` occurrences.
- Hide sections that depend on missing content (e.g. reviews) completely, along with their nav and footer links, rather than showing an empty state.
- Structured data includes only confirmed fields.

---

## 10. Copy voice

Short, confident and conversational. Second person. Headlines of 2–7 words. Ledes of 1–3 sentences. CTAs are verb-first and specific ("Book an Appointment", not "Learn More"). No superlatives you can't prove.

---

## 11. Engineering defaults

- Astro plus Tailwind v4, static output, vanilla JS only (about 2 KB).
- Tokens live in `@theme`. Custom component CSS goes in a layer so utilities win.
- Images live in `src/assets/<area>/`, auto-discovered with `import.meta.glob`, so the client can drop in files without code changes.
- Keep a small brand-asset script (sharp) that generates the reversed logo, favicons and a 1200×630 OG image from the source logo.
- README includes the run, build and deploy table and the launch checklist.

---

## 12. Keeping sites from looking identical

Keep: the tokens, the rhythm, the hairline language, the accessibility and integrity rules.
Vary per client:

1. **Mood axis:** dark-first versus paper-first, and warm versus cool neutrals.
2. **Type pairing:** condensed sans, wide grotesk or editorial serif for display, and a different accent face (or none).
3. **Hero type:** image-led split, full-bleed photo, or pure typography.
4. **Main offering composition:** editorial rows, mosaic, or a single feature per screen.
5. **Inverted section choice:** which section gets the light band.
6. **Accent use:** a script word, a colored word, an underline, or a numeral.
7. **Density:** section-y at the low or high end of the range, and stagger calm or lively (MOTION §6).

Pick a position on each axis at kickoff and write it at the top of the project README.
