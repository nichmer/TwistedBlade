# Twisted Blade Barbershop — website

One-page site for Twisted Blade Barbershop in Arnold, MO. Built with **Astro 7 + Tailwind CSS 4**, static output, no runtime framework (about 2 KB of vanilla JS).

## Run it

```bash
npm install
npm run dev        # http://localhost:5191
npm run build      # production build → dist/
npm run preview    # serve the built site
```

## Deploy (Cloudflare Pages)

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20+ (set `NODE_VERSION=22` if needed) |

When the domain is live, set `url` in `src/config/site.ts` (enables canonical + absolute OG URLs).

## Where to edit things

| What | File |
|---|---|
| Booking URL, phone, address, hours, Google profile, socials, privacy link, reviews source | `src/config/site.ts` |
| Services (name, description, price, duration, per-service booking link) | `src/data/content.ts` → `services` |
| FAQ (set `draft: false` once confirmed) | `src/data/content.ts` → `faqs` |
| Barbers (name, bio, headshot filename) | `src/data/content.ts` → `team` + photos in `src/assets/team/` |
| Gallery slots and alt text | `src/data/content.ts` → `gallery` + photos in `src/assets/gallery/` |
| Manual Google reviews | `src/data/reviews.json` |
| Colors, type, motion tokens | `src/styles/global.css` (`@theme`) |

Any value left `null` renders as a yellow dashed **[placeholder]** on the page. Before launch, search the built site for `data-placeholder`; the count should be 0.

## Images

- **Hero:** save the red barber chair photo as `src/assets/hero/hero-chair.jpg` (2000px+ wide). For a tighter phone crop, add `hero-chair-mobile.jpg` (portrait). Both are picked up automatically and converted to responsive WebP.
- **Gallery:** drop photos (portrait 4:5) in `src/assets/gallery/` and list them in `content.ts` with an `alt` describing each one. The current three are crops from Google Maps screenshots; swap in the shop's originals when available.
- **Logo:** the beard-and-brow mark is in `src/assets/brand/`. `node scripts/brand-assets.mjs "$PWD"` regenerates the reversed logo, favicons and `public/og-image.jpg` from `logo-source-black.png`. If the shop has an official wordmark or a vector logo, swap it in.
- **Brush script:** *Kaushan Script* is a stand-in. If the shop has its own brush font, add the `.woff2` and change `--font-script` in `global.css`.

## Google Reviews setup

Only one source renders at a time. The Reviews section and its nav link stay hidden until the selected source has content.

**Option A: widget (auto-updating)**
1. Create a Google Reviews widget with a provider such as Elfsight, Trustindex, or EmbedSocial, and connect the Twisted Blade Google Business Profile.
2. Paste the full embed snippet into `reviewsWidgetEmbed` in `src/config/site.ts`.
3. Set `reviewsSource: 'widget'`. The provider's script loads only in this mode.

**Option B: manual (custom layout)**
1. Copy real reviews from the Google listing into `src/data/reviews.json`:
   ```json
   {
     "overallRating": 4.9,
     "totalReviewCount": 87,
     "reviews": [
       { "author": "Name as shown on Google", "rating": 5, "text": "Exact original wording.", "date": "March 2026" }
     ]
   }
   ```
   `overallRating` and `totalReviewCount` are the listing totals. Each review's `rating` is that reviewer's own stars. Add 3–6 reviews and don't edit the wording. Reviews over about 260 characters get a Read More toggle.
2. Set `reviewsSource: 'manual'` and `googleProfileUrl` (used for "Read All Google Reviews").

## Launch checklist (client info still needed)

- [ ] Booking page URL. Until it's set, every Book button scrolls to the Visit section.
- [ ] Per-service booking links (optional)
- [ ] Confirmed service menu, prices, durations
- [ ] Street address, ZIP, phone number, opening hours
- [ ] Google Business Profile URL (directions + reviews link)
- [ ] Reviews source (widget embed or real reviews)
- [ ] Red barber chair hero photo (+ optional mobile crop)
- [ ] Original gallery photo files + the shop's OK to use them (current ones are screenshot crops)
- [ ] Barber names, bios, headshots (optional section)
- [ ] Shop facts for the About section
- [ ] FAQ answers: walk-ins, choosing a barber, pricing, rescheduling policy
- [ ] Social profile URLs, privacy policy (if any)
- [ ] Brush-script font file and official logo files (if different)
- [ ] Production domain → `site.url`

## Notes

- `_template/` holds the original starter template for reference. It isn't part of the build and can be deleted.
- Motion respects `prefers-reduced-motion`. Content stays visible if JS fails, because reveal styles only apply once the `js` class is set.
