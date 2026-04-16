# Design Brief

## Direction

VASUDEV ENTERPRISE — Professional industrial B2B catalog showcasing pipes, fittings, valves, and hardware with structured authority.

## Tone

Minimalist industrial with functional elegance—structured hierarchy, precision details, and cool blue palette evoke trusted mechanical craftsmanship without ornament.

## Differentiation

Hexagonal accent shapes echo the VE logo, appearing in card borders and dividers to create a distinctive geometric language unique to the brand.

## Color Palette

| Token      | OKLCH          | Role                                    |
| ---------- | -------------- | --------------------------------------- |
| background | 0.98 0.008 240 | Light cool off-white base               |
| foreground | 0.15 0.01 240  | Deep navy text                          |
| card       | 1.0 0.004 240  | Pure white elevated surfaces            |
| primary    | 0.42 0.14 255  | Deep navy CTA/navigation accent         |
| accent     | 0.62 0.16 200  | Steel blue highlights/product dividers  |
| muted      | 0.94 0.008 240 | Light neutral borders & backgrounds     |

## Typography

- Display: Space Grotesk — bold, geometric, confident headlines
- Body: DM Sans — clean, technical, readable specifications
- Scale: Hero `text-5xl font-bold tracking-tight`, H2 `text-3xl font-bold`, Labels `text-sm font-semibold uppercase`, Body `text-base`

## Elevation & Depth

Minimal shadow hierarchy: `shadow-sm` for card elevation only. Depth created through layered surfaces (card/background contrast) and border proximity, not atmospheric effects.

## Structural Zones

| Zone    | Background             | Border      | Notes                                      |
| ------- | ---------------------- | ----------- | ------------------------------------------ |
| Header  | card (white)           | border-b    | Clear separation, full-width container     |
| Hero    | background (off-white) | —           | Large typography, breathing room           |
| Content | Alternating card/muted | border-b    | Product cards on white, section dividers   |
| Footer  | primary (navy)         | border-t    | Inverted colors, contact info, links       |

## Spacing & Rhythm

Spacious density (6rem section gaps, 1.5rem card padding) with micro-spacing (0.5rem component gaps). Section-level padding creates breathing room; component-level padding ensures text never touches edges.

## Component Patterns

- Buttons: Primary navy with white text, `rounded-lg`, `hover:opacity-90`, full-width or inline
- Cards: White background, `border border-border`, `rounded-lg`, left-aligned content, optional hexagon clip on container
- Badges: Muted background, primary text, `rounded-full`, `px-3 py-1`
- Dividers: Horizontal line with subtle gradient, alternating with section titles

## Motion

- Entrance: Fade-in on scroll (optional), no bounce
- Hover: Subtle opacity/border shift on interactive elements, `transition-smooth`
- Decorative: None—functional clarity prioritized over animation

## Constraints

- No gradients on text or buttons (only subtle geometric accents)
- No decorative blur/glass-morphism effects
- Hexagon shape reserved for accent use only (max 2 per section)
- All interactive elements must meet WCAG AA contrast

## Signature Detail

Hexagonal border accent on product category cards, subtly reinforcing the VE brand identity while maintaining industrial minimalism.
