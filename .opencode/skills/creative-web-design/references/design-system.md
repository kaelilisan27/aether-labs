# Design System Construction

## Token layers
Use three layers:
1. **Primitive tokens:** raw palette, base spacing, type sizes.
2. **Semantic tokens:** surface, text, border, action, status.
3. **Component tokens:** local values only when a component needs a distinct treatment.

Example:
```css
:root {
  --color-ink-950: #101510;
  --color-ink-700: #354035;
  --color-lime-400: #c7f36b;

  --surface-page: var(--color-ink-950);
  --surface-card: #1a211a;
  --text-primary: #f0f2e9;
  --text-muted: #a3ad9e;
  --border-subtle: #344034;
  --action-primary: var(--color-lime-400);

  --space-1: .25rem;
  --space-2: .5rem;
  --space-3: .75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  --radius-sm: .5rem;
  --radius-md: .875rem;
  --radius-lg: 1.25rem;
  --radius-pill: 999px;

  --motion-fast: 140ms;
  --motion-base: 240ms;
  --motion-slow: 420ms;
  --ease-standard: cubic-bezier(.2,.7,.2,1);
}
```

## Typography
Set roles rather than choosing arbitrary sizes:
- Display: short, high-impact statements
- H1: page identity
- H2: section hierarchy
- H3: component or subsection
- Body: comfortable reading
- Label: metadata and controls
- Mono: technical values, IDs, code, tabular data

Use fluid sizing with `clamp()` where it improves responsive behaviour. Keep body text at a comfortable size and line height. Do not reduce text size to force a layout to fit.

## Layout
Define:
- Content max width
- Reading max width
- Wide visual max width
- Grid columns and gutters
- Breakpoints based on content failure, not device brand names
- Vertical section spacing
- Sticky and fixed element rules

## Component states
Every interactive component should define:
- Default
- Hover (when hover exists)
- Focus-visible
- Active / pressed
- Disabled
- Loading
- Success
- Error
- Empty, where relevant

## Dark and light themes
Use semantic tokens. Check contrast independently in each theme. Do not simply invert colours. Preserve status meaning and focus visibility.

## Consistency without sameness
Use shared tokens and interaction rules while allowing components to have distinct composition where their function requires it.
