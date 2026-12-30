# Reusable Component Catalogue

## Navigation
- Desktop navigation with current-page state
- Mobile menu with expanded state and escape handling
- Dropdown / mega-menu only when information architecture requires it
- Breadcrumbs for deep hierarchies
- Tabs for switching related views, not for hiding unrelated pages

## Content and marketing
- Hero with clear value proposition and action
- Feature section with meaningful evidence
- Editorial / image-text split
- Testimonial with verified source
- Pricing comparison with clear assumptions
- FAQ disclosure
- CTA band
- Footer with useful destinations and legal links

## Application UI
- App shell with sidebar or top navigation
- Page header and action area
- Metric card with context and time range
- Data table with sorting, filtering, pagination, empty state
- Search and filter controls
- Activity feed
- Status badge with text label
- Detail drawer
- Notification centre
- Settings form

## Interaction
- Button hierarchy: primary, secondary, tertiary, destructive
- Text field, select, checkbox, radio, switch
- Modal and confirmation dialog
- Toast / inline alert
- Tooltip for supplementary information only
- Accordion / disclosure
- Tabs
- Carousel only when a linear list is insufficient
- Drag-and-drop only with a non-drag alternative

## Component contract
For each component specify:
- Name and purpose
- Props / inputs
- Events / outputs
- State model
- Content requirements
- Responsive behaviour
- Accessibility contract
- Error and empty states
- Examples
- Tests

## Avoid component sprawl
Do not create a new component for every tiny visual variation. Prefer composition, variants, and tokens. Do not create a universal component with dozens of unrelated flags.
