# Motion and Interaction Effects Catalogue

Use effects to communicate, not to decorate. Select only what supports the task.

| # | Effect | Useful purpose | Trigger / pattern | Main caution |
|---|---|---|---|---|
| 01 | Exploded view | Explain layers or construction | Toggle / scroll reveal | Keep labels connected to parts |
| 02 | Before-after reveal | Compare two states | Range slider / drag handle | Keyboard-operable range |
| 03 | Liquid distortion | Expressive pointer feedback | Pointer position | Avoid heavy filters on mobile |
| 04 | Organic / venom button | Emphasise primary action | Hover / focus | Preserve contrast and hit area |
| 05 | Spiral gallery | Browse a small collection | Next / previous | Avoid confusing spatial navigation |
| 06 | Particle portrait | Reveal an image or identity | Tap / pointer | Provide static fallback |
| 07 | Image accordion | Compare content panels | Click / keyboard | Make active panel clear |
| 08 | ASCII animation | Technical atmosphere | Timed frame | Respect reduced motion |
| 09 | 3D parallax | Add depth to a hero | Pointer movement | Keep subtle; disable on touch/reduced motion |
| 10 | Dither explosion | Show pixel transformation | Hover / click | Do not rely on texture for meaning |
| 11 | Theme wipe | Transition theme | Theme toggle | Theme must change instantly and remain accessible |
| 12 | Number odometer | Show changing metrics | Data update | Announce meaningful updates, not every frame |
| 13 | Text decode | Reveal a title or status | Load / activation | Avoid delaying important text |
| 14 | Drag lift | Reorder or move objects | Pointer / keyboard | Provide non-drag alternative |
| 15 | Avatar fan-out | Show group members | Click / focus | Provide names in text |
| 16 | Toast stack | Confirm an action | Event | Do not make critical errors disappear too quickly |
| 17 | Swipe actions | Mobile row actions | Swipe + button | Always provide visible action alternative |
| 18 | Checkmark draw | Confirm completion | Successful action | Pair icon with text |
| 19 | Carousel depth | Browse featured items | Buttons / swipe | Avoid autoplay and hidden content |
| 20 | Delete collapse | Remove an item | Confirm / undo | Require clear confirmation for destructive actions |

## Motion specification
For each effect document:
- Purpose
- Trigger
- Start and end states
- Duration
- Easing
- Stagger and sequencing
- Interruption behaviour
- Reduced-motion alternative
- Keyboard and touch behaviour
- Performance cost

## Motion guidance
- Use transform and opacity for most transitions.
- Avoid animating layout-heavy properties when possible.
- Keep feedback fast and proportional.
- Do not make users wait for decorative transitions.
- Avoid flashing and rapid high-contrast movement.
- Do not hijack scroll.
- Do not make autoplay essential to understanding.
- Respect `prefers-reduced-motion`.
- Avoid custom cursors on coarse-pointer devices.
- Keep motion consistent across the product.

## Choosing effects
Ask:
1. Does this explain something?
2. Does it provide feedback?
3. Does it guide attention?
4. Does it make a complex relationship easier to understand?
5. Does it support the brand without obstructing the task?

If the answer to all is no, remove it.
