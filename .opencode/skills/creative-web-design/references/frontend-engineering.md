# Frontend Engineering Standard

## Project setup
- Inspect the existing project before changing it.
- Preserve its framework, conventions, and package manager unless there is a reason to change.
- Avoid replacing working architecture without need.
- Identify runtime, build, lint, and test commands.
- Keep dependencies limited and justified.

## HTML and semantics
- Use landmarks: header, nav, main, section, footer.
- Use headings in a meaningful hierarchy.
- Use buttons for actions and links for navigation.
- Associate labels with form controls.
- Give icon-only buttons accessible names.
- Use lists and tables for their actual semantics.
- Avoid clickable generic containers when native controls work.

## CSS
- Use design tokens.
- Prefer layout primitives such as grid and flexbox.
- Avoid brittle absolute positioning for core content.
- Use responsive constraints and fluid sizing.
- Scope component styles.
- Include focus-visible styles.
- Support zoom and text reflow.
- Avoid unnecessary `!important`.
- Use `content-visibility` only when tested and appropriate.

## JavaScript
- Keep state transitions explicit.
- Avoid global mutable state where local state works.
- Clean up listeners, observers, and timers in component lifecycles.
- Handle asynchronous errors.
- Avoid direct DOM mutation in frameworks unless a documented integration requires it.
- Do not rely on hover for essential functionality.
- Make controls idempotent where practical.
- Avoid random values in user-facing data unless clearly illustrative.

## Performance
- Resize and compress images.
- Use modern image formats when supported and fallbacks where needed.
- Lazy-load below-the-fold images.
- Reserve image dimensions to reduce layout shift.
- Subset and limit font files.
- Avoid large animation libraries for simple effects.
- Prefer transform and opacity for animation.
- Measure rather than assume.
- Watch bundle size and third-party scripts.

## Security and privacy
- Never expose secrets in frontend bundles.
- Validate and authorise on the server.
- Treat user input as untrusted.
- Avoid unsafe HTML injection.
- Protect forms and endpoints against abuse.
- Use secure session handling.
- Minimise collected personal data.
- Provide clear privacy information where personal data is collected.
- Do not store sensitive information in local storage without a clear, reviewed reason.

## Backend honesty
A visual mockup is not a working backend. Clearly distinguish prototype interactions from real authentication, persistence, payments, notifications, email, file uploads, and admin permissions.
