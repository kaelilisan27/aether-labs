# Accessibility Standard

Treat accessibility as a design and engineering requirement, not a final polish step.

## Baseline
- Semantic landmarks and heading order
- Keyboard access to every control
- Visible focus indicator
- Sufficient text and non-text contrast
- Labels and instructions for inputs
- Accessible names for icon buttons
- Errors identified in text, not colour alone
- Status changes announced appropriately
- Images given meaningful alt text or empty alt when decorative
- Captions / transcripts for relevant media
- No keyboard traps
- Touch targets with practical size and spacing
- Reflow at narrow viewport and zoom
- Reduced-motion alternative
- No essential hover-only interaction

## Interaction specifics
- Dialogs: announce title, move focus inside, contain focus, close with Escape, return focus to trigger.
- Menus: use appropriate menu semantics only when implementing a true application menu; ordinary site navigation should remain navigation.
- Tabs: implement expected arrow-key behaviour if using tab semantics.
- Accordion: expose expanded state and associate trigger with panel.
- Toast: use status or alert role according to urgency; avoid excessive announcements.
- Carousel: provide labelled previous / next controls and announce current item when helpful.
- Drag: provide keyboard and button alternatives.
- Forms: connect error text with fields and preserve entered values.

## Reduced motion
Use `@media (prefers-reduced-motion: reduce)` and avoid making motion necessary to access content. A reduced-motion mode should preserve the information and action, not merely stop animation midway.
