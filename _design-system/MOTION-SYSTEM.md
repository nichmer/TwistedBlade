# WWD Motion System

A reusable motion layer for Wichmer Web Design client sites. It came out of a dark, editorial one-page site (a local service business) whose motion felt quick to respond and deliberate on arrival.

**Files**

| File | What it is |
|---|---|
| `motion/motion.css` | Tokens and every pattern below, in a single `@layer motion`. No framework required. |
| `motion/motion.js` | ES module with independent `init*` functions, about 2 KB. Optional: the page works without it. |
| `astro/` | `Button`, `Reveal` and `Arrow` components for Astro projects. |
| `tailwind-theme.css` | Optional Tailwind v4 `@theme` easing tokens. |
| `demo/index.html` | Every pattern on one page, deliberately re-skinned blue to prove brand independence. Run `node _design-system/demo/serve.mjs` and open `/demo/`. |

---

## 1. Philosophy

1. **Feedback is fast, arrivals are deliberate.** Hover and press respond in 180–220 ms. Content reveals take 520 ms or more. Never the other way round.
2. **One easing does most of the work.** `--m-ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) starts quickly and settles softly, so it feels responsive without bouncing. `--m-ease-in-out` is only for things that travel from A to B, such as drawn lines.
3. **Small distances.** Entrances travel 16 px, buttons lift 2 px, image zoom is 1.03. The motion should register without drawing attention to itself.
4. **Animate only `transform`, `opacity`, colors and `clip-path`.** The one exception is read-more height, which is click-triggered and affects a single element.
5. **Never block the user.** Load animations use opacity only, so the CTA is clickable on the first frame. There's no scroll hijacking, no cursor followers and no looping decoration.
6. **Content is never hostage to JS.** Reveal styles only apply under `.js`, which an inline `<head>` script adds. If JS fails, everything is visible.
7. **Reduced motion is a first-class mode, not an afterthought.** Entrances are skipped, transforms removed and feedback made instant, and smooth scrolling becomes a jump.
8. **Motion explains something.** Underlines say "this is a link". The lift says "this is pressable". The drawn line says "these steps are connected". The rotating plus says "this opened". If you can't name what a motion explains, cut it.

---

## 2. Tokens

```css
--m-ease-out:    cubic-bezier(0.22, 1, 0.36, 1);   /* default for everything */
--m-ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* drawn lines only */

--m-dur-fast:      180ms   /* button color + lift, arrows */
--m-dur-ui:        220ms   /* underlines, burger morph */
--m-dur-surface:   260ms   /* sticky header, row title nudge */
--m-dur-panel:     300ms   /* accordion */
--m-dur-expand:    380ms   /* read more */
--m-dur-reveal:    520ms   /* scroll entrances */
--m-dur-hero:      560ms   /* hero text rise */
--m-dur-image:     600ms   /* image hover zoom */
--m-dur-draw:      900ms   /* connector line */
--m-dur-hero-img: 1100ms   /* hero image settle */

--m-rise: 16px;  --m-lift: -2px;  --m-zoom: 1.03;
--m-stagger: 70ms;  --m-seq-step: 80ms;  --m-seq-offset: 60ms;
```

**Brand hooks** (`--m-accent`, `--m-accent-hover`, `--m-accent-press`, `--m-on-accent`, `--m-fg`, `--m-fg-mute`, `--m-line`, `--m-surface`, `--m-surface-raised`, `--m-focus`, `--m-header-h`) are the only things you should need to change per client. Keep the motion tokens identical across projects. They are the house rhythm.

**Picking the accent trio:** hover is one step brighter, press is one step deeper. Check that `--m-on-accent` passes 4.5:1 on all three.

---

## 3. Setup

```html
<head>
  <script>document.documentElement.classList.add('js')</script>  <!-- before CSS paints -->
  <link rel="stylesheet" href="/motion/motion.css">
  <style>:root { --m-accent: #…; --m-surface: #…; /* brand hooks */ }</style>
</head>
<body>
  …
  <script type="module">
    import { initMotion } from '/motion/motion.js';
    initMotion();
  </script>
</body>
```

**Astro:** import `motion.css` in the layout, keep the inline `js` class script with `is:inline`, and call `initMotion()` from a bundled `<script>`. See `astro/README.md`.

**Tailwind v4:** the system lives in `@layer motion`, and unlayered or utility CSS beats it, so Tailwind classes and client overrides always win. In the original build, utilities like `lg:hidden` were silently overridden by unlayered component CSS until it was moved into a layer, which is why the layer is there. Optionally import `tailwind-theme.css` to get `ease-m-out` utilities.

---

## 4. Pattern catalogue

Each entry covers what it does, where it was used in the source site, the markup, and the notes that matter.

### 4.1 Hero load sequence: `[data-settle]`, `[data-seq]`
**What:** the background image fades in from scale 1.03 to 1 over 1100 ms. Text items rise 16 px in sequence (80 ms steps after a 60 ms offset, 560 ms each). One accent phrase can *wipe* in left to right with `clip-path`. Everything is done in under about 900 ms.
**Used for:** hero eyebrow, H1 lines, script accent, subcopy, CTA row.
```html
<div class="hero-media" data-settle><img …></div>
<p data-seq style="--seq:0">Eyebrow</p>
<h1><span data-seq style="--seq:1">Main line</span> <span data-seq data-wipe style="--seq:3">accent.</span></h1>
<p data-seq style="--seq:4">Subcopy</p>
<div data-seq style="--seq:5">CTAs</div>
```
**Notes:** pure CSS with `animation-fill-mode: both`, so it runs without JS. Skip `--seq:2` on purpose to give the accent word a beat. Keep the sequence to 6 items or fewer. Put a literal space (`{' '}` in Astro) between `display:block` spans, or screen readers will read "Main lineaccent".

### 4.2 Scroll reveal: `[data-reveal]` + `--i`
**What:** fades in and rises 16 px over 520 ms when the element is 12% visible (bottom margin −10%). Fires once, and `--i × 70 ms` staggers siblings.
**Used for:** every section title, then its paragraph, then its list items in small groups.
```html
<h2 data-reveal>Title</h2>
<p data-reveal style="--i:1">Lede</p>
<ul data-stagger><li data-reveal>…</li><li data-reveal>…</li></ul>   <!-- JS writes --i -->
```
**Notes:** reveal *groups*, not every word. A good rhythm per section is eyebrow (0), title (1), lede (2), then content items (0–3). Cap the stagger at about 4 steps (280 ms), and use `i % 3` for grids so the last item isn't waiting half a second. Never put `data-reveal` on the hero, which has its own sequence.

### 4.3 Drawn connector: `.m-draw` inside `[data-reveal-parent]`
**What:** a 1 px base rule with an accent overlay that scales from 0 to 1 left to right over 900 ms (`ease-in-out`, 200 ms delay) when the parent enters.
**Used for:** the "three steps" booking process, horizontal on desktop. On mobile, swap to a static vertical rule between the step dots.
```html
<div data-reveal-parent><ol class="steps"><span class="m-draw"></span><li data-reveal style="--i:1">…</li>…</ol></div>
```
**Notes:** time the steps' `--i` (1, 2, 3) so they appear as the line reaches them. Making the final step's marker filled with the accent signals "you're done here".

### 4.4 Sticky header surface: `.m-header` + `initHeader()`
**What:** at rest, the header is a gradient from 72% surface to transparent, so it blends into the hero. Past 24 px of scroll it becomes 94% surface, gains a 1 px bottom rule and an 8 px backdrop blur, over 260 ms.
**Notes:** the header height is a fixed token, so the page never jumps. Scrolling is `rAF`-throttled and passive. `scroll-padding-top` uses the same token, so anchors land below the header. The menu forces a solid header while open.

### 4.5 Nav link underline: `.m-nav-link` + `initScrollSpy()`
**What:** muted color at rest. On hover or focus, the text brightens and a 2 px accent rule scales in from the left (220 ms). The section currently in the middle of the viewport gets `aria-current="true"`, which shows the same state.
**Notes:** the scroll-spy rootMargin `-45% 0 -50% 0` means "the section crossing the middle band". Fill the 44 px min-height so the hit area is generous.

### 4.6 Buttons: `.m-btn--primary`, `.m-btn--outline`, `.m-arrow`
**What:** on hover or focus the fill steps brighter, the button lifts 2 px, an accent-tinted shadow appears and the arrow slides 4 px. On press it returns to rest with the deeper fill and no shadow. The outline variant gets a brighter border, a 6% tint and a 1 px lift.
**Notes:** the lift is driven by a custom property (`--y`) so states compose without fighting over `transform`. Keyboard focus gets the same visual state as hover, plus the focus ring. Use one primary button per view; the second action is an outline button or a text link.

### 4.7 Text link: `.m-link`
**What:** a 35%-opacity rule sits under the text at rest, so it reads as a link. On hover or focus, a full-strength rule draws over it left to right (220 ms) and the arrow nudges 3 px.
**Notes:** built from two stacked `background-image` gradients, so it works across line wraps and needs no pseudo-elements.

### 4.8 Burger → X: `.m-burger`
**What:** three 2 px bars. When `aria-expanded="true"`, the top and bottom bars translate and rotate ±45° and the middle one fades (220 ms).
**Notes:** the morph is driven by ARIA state, so the visuals can't drift from what assistive tech hears. The hit area is 48×48.

### 4.9 Mobile menu: `.m-menu` + `initMenu()`
**What:** fades in and drops 12 px (200/240 ms). `visibility` waits until the exit transition finishes so the menu fades out instead of popping.
**Behavior from `initMenu`:** swaps `aria-expanded` and the label, toggles `inert`, focuses the first link on open, closes on Escape and returns focus to the button, closes on link tap (without stealing focus, so the anchor scroll wins), auto-closes when the desktop breakpoint is crossed, and locks body scroll.
**Notes:** large display-type links (about 2.25 rem, 64 px rows) with an accent arrow that nudges. Put a full-width primary CTA at the end of the panel.

### 4.10 Interactive row: `.m-row`, `.m-row-title`, `.m-row-go`
**What:** an accent rule draws across the top edge (320 ms), the background tints 2.5%, the title slides 6 px and the round arrow button fills with the accent.
**Used for:** the service menu. Each row is a single large link to booking.
**Notes:** the whole row is the click target. Include hidden visually-hidden text in the circle (e.g. "Book") so the action is announced.

### 4.11 Image tile: `.m-tile`
**What:** the image scales to 1.03 inside a fixed `overflow:hidden` frame (600 ms), only under `(hover: hover)` and no reduced-motion preference.
**Notes:** always reserve space with `aspect-ratio` or width/height so nothing shifts. Tiles reveal in groups (`--i: index % 3`). Show flagged placeholder tiles while client photos are missing; see DESIGN-STANDARD §9.

### 4.12 Read more: `.m-expand` + `initExpand()`
**What:** text clamped by an inline `max-height`, with a fade mask in the background color. Clicking animates `max-height` to `scrollHeight` (380 ms), fades the mask, and switches the label between "Read More" and "Read Less" along with `aria-expanded`.
**Notes:** set `--m-expand-bg` when the section background differs from `--m-surface`. The JS hides the toggle automatically if the text already fits.

### 4.13 Accordion: `<details class="m-acc">` + `.m-plus`
**What:** a native `<details>`. The panel height animates using `::details-content` and `interpolate-size: allow-keywords` (300 ms), and the plus rotates 45° into an × with an accent fill. A shared `name=""` makes it exclusive: opening one closes the others.
**Notes:** fully keyboard-accessible with zero JS. Older browsers fall back to a rise animation on the answer. The summary keeps its position while the answer expands below it.

### 4.14 Smooth anchors, skip link, focus
- `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference`, with `scroll-padding-top` from the header token.
- `.m-skip` slides into view on focus.
- A global `:focus-visible` ring of 2 px plus a 3 px offset in `--m-focus`. On light sections, override `--m-focus` to the dark ink color.

### 4.15 Reduced motion
Every entrance is gated by `prefers-reduced-motion: no-preference`, and the JS adds `.is-in` immediately. A final block forces durations to 1 ms and removes the decorative transforms on buttons and rows. State changes still happen, just without travel.

---

## 5. Timing map (copy this rhythm)

| Moment | Duration | Easing | Distance |
|---|---|---|---|
| Hover / press / focus feedback | 180 ms | ease-out | lift 1–2 px |
| Underline, burger, menu | 200–240 ms | ease-out | 12 px drop |
| Header surface change | 260 ms | ease-out | — |
| Accordion panel | 300 ms | ease-out | auto height |
| Read more | 380 ms | ease-out | to scrollHeight |
| Section entrance | 520 ms + 70 ms stagger | ease-out | 16 px |
| Hero text sequence | 560 ms, 80 ms steps | ease-out | 16 px |
| Image hover zoom | 600 ms | ease-out | ×1.03 |
| Connector draw | 900 ms (+200 ms delay) | ease-in-out | full width |
| Hero image settle | 1100 ms | ease-out | ×1.03 → 1 |

---

## 6. Making each site feel different (without new motion)

The motion stays constant; these are the dials that change per client:

- **Accent trio and surfaces** (brand hooks). Dark-first versus light-first changes the whole mood.
- **Which accent phrase wipes in:** a script word, an italic serif, or a colored word.
- **Header at rest:** a transparent gradient over an image hero, or solid from the start on a type-led hero.
- **Row vs tile vs editorial list** for the main offering.
- **Connector direction:** horizontal steps, a vertical timeline, or none.
- **Stagger density:** a calm brand uses fewer groups, `--m-rise: 12px` and `--m-dur-reveal: 600ms`. An energetic one uses `--m-rise: 20px` and `--m-stagger: 60ms`. Stay inside 12–20 px and 450–650 ms.

## 7. Don'ts

- No animation libraries (GSAP and similar) for anything CSS can do. No parallax by default.
- No looping or ambient motion: marquees, pulsing CTAs, floating shapes.
- Don't reveal the hero on scroll or the nav on load.
- Don't animate `width`, `height`, `top` or `left` (except §4.12).
- Don't put `data-reveal` on every element. One to four items per group, and keep groups together.
- Don't rely on hover alone. Every hover state has a focus-visible twin, and every action works by tap.

## 8. QA checklist

- [ ] Inline `js` class script is present. With JS disabled, all content is visible.
- [ ] Emulate `prefers-reduced-motion: reduce`: no travel, menu still works, anchors jump.
- [ ] Tab through the page: focus ring is visible on every control and never hidden under the sticky header.
- [ ] Mobile menu: Escape closes and refocuses the button; tapping a link closes it and lands below the header.
- [ ] Hero CTA can be clicked during the load sequence.
- [ ] Images reserve space (no layout shift) at 390, 768, 1024 and 1440 px.
- [ ] Test the motion with the browser tab *visible*. Hidden or background tabs throttle animations and give false "blank hero" screenshots.
