# Creative Web Effects Kit

A dependency-free starter kit of 20 reusable web interaction patterns from the Creative Web Design Skill.

## Run it

Open `index.html` in a modern browser, or serve this folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No build step or external package is required.

## Contents

- `index.html`: interactive showcase with one demo for each effect.
- `src/styles.css`: visual styles, responsive layout, and reduced-motion handling.
- `src/effects.js`: interaction logic and progressive enhancement.

## Important

This is a practical starter library, not a production design system. Several effects are intentionally represented as lightweight, dependency-free patterns. Replace demo content and tune the visual treatment to match each project's art direction.

Before shipping:
- Replace placeholder content and images.
- Test with keyboard, touch, screen readers, and reduced motion.
- Review performance on a mid-range mobile device.
- Add server-side validation and real integrations where the project requires them.
- Do not treat demo interactions as real persistence, submission, or deletion.

## Effect index

1. Exploded View
2. Before/After Hero
3. Liquid Distortion
4. Venom Button
5. Spiral Gallery
6. Particle Portrait
7. Image Accordion
8. ASCII Animation
9. 3D Parallax
10. Dither Explosion
11. Dark Mode Wipe
12. Number Odometer
13. Text Decode
14. Drag Lift
15. Avatar Fan-Out
16. Toast Stack
17. Swipe Actions
18. Checkmark Draw
19. Carousel Depth
20. Delete Collapse

All controls have non-hover interaction paths where applicable. Reduced-motion preferences are respected in the shared stylesheet and JavaScript helpers.
