# Quality Assurance Checklist

## Product and content
- [ ] Main user goal is clear
- [ ] Primary action is obvious
- [ ] Page content matches user needs
- [ ] No invented claims, reviews, or metrics
- [ ] Labels and headings are specific
- [ ] Empty, loading, success, and error states exist where needed

## Visual
- [ ] Clear hierarchy
- [ ] Consistent grid and spacing
- [ ] Type is readable
- [ ] Colour roles are consistent
- [ ] Contrast is sufficient
- [ ] Images are relevant, correctly cropped, and optimised
- [ ] No accidental overflow or clipped content
- [ ] Design remains coherent across pages

## Responsive
- [ ] Narrow phone layout
- [ ] Larger phone layout
- [ ] Tablet layout
- [ ] Desktop layout
- [ ] Navigation works at each size
- [ ] Tables and complex content have mobile strategies
- [ ] Touch targets are usable

## Accessibility
- [ ] Keyboard-only pass
- [ ] Focus order and visibility
- [ ] Semantic landmarks and headings
- [ ] Form labels and errors
- [ ] Accessible names
- [ ] Reduced-motion pass
- [ ] Text zoom / reflow pass
- [ ] Colour is not the only status indicator

## Functional
- [ ] Every visible button works
- [ ] Every link goes somewhere valid
- [ ] Forms validate and explain outcomes
- [ ] Destructive actions are guarded and recoverable where appropriate
- [ ] Loading and failure behaviour is handled
- [ ] No demo is represented as a live integration

## Engineering
- [ ] No avoidable console errors
- [ ] No broken assets
- [ ] No obvious layout shift
- [ ] Images and fonts optimised
- [ ] No unnecessary dependencies
- [ ] Secrets are not exposed
- [ ] Server-side validation and authorisation are considered
- [ ] Build / lint / test commands run where available

## Final report
Record tested viewport sizes, tools, known limitations, and any untested assumptions. Never mark unchecked items as passed.
