# Astro helpers

Copy into `src/components/motion/`. They assume `motion.css` is imported once in your layout and
`initMotion()` runs in a page `<script>`:

```astro
---
import '../motion/motion.css';
---
<script is:inline>document.documentElement.classList.add('js')</script>
…
<script>
  import { initMotion } from '../motion/motion.js';
  initMotion();
</script>
```

For `<Reveal group>`, put `data-reveal` on each child too (the group only sets `--i`).
