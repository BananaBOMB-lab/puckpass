# PuckPass Design Brief

**Purpose:** Elite NHL scorers leaderboard. Sports-grade information architecture with premium visual identity.

**Tone:** Athletic, bold, competitive. Confident without hype. Precision over decoration.

**Differentiation:** Dark-first design with ice-blue primary and gold scoring accents. Sharp typography (Geist Mono display). Leaderboard rows animate emphasis. Every pixel serves clarity.

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Usage |
| --- | --- | --- | --- |
| Primary (Ice Blue) | 0.35 0.25 260 | 0.65 0.23 260 | Links, active states, primary actions |
| Accent (Scoring Gold) | 0.75 0.18 60 | 0.82 0.22 60 | Top scorers, highlights, emphasis |
| Foreground (Text) | 0.12 0 0 | 0.96 0 0 | Body text, labels |
| Background | 0.97 0 0 | 0.08 0 0 | Page background |
| Card | 0.99 0 0 | 0.11 0 0 | Container backgrounds |
| Border | 0.88 0 0 | 0.22 0 0 | Dividers, table lines |
| Muted | 0.9 0 0 | 0.16 0 0 | Disabled, secondary text |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Errors, warnings |

## Typography

| Tier | Font | Size | Weight | Usage |
| --- | --- | --- | --- | --- |
| Display | Geist Mono | 32px–48px | 700 | App title, page headings |
| Heading | General Sans | 20px–24px | 600 | Section titles |
| Body | General Sans | 14px–16px | 400 | Content, table cells |
| Mono | Geist Mono | 12px–14px | 400 | Stats, rankings, codes |

## Structural Zones

| Zone | Treatment | Notes |
| --- | --- | --- |
| Header | `bg-card` with `border-b border-border` | White on light, deep charcoal on dark. PuckPass logo + tagline. Sharp 4px radius. |
| Leaderboard Container | `bg-background` | Clean white (light) / near-black (dark). Grid/table structure. |
| Player Row | `hover:bg-secondary` + `transition-smooth` | Slight lift shadow on hover. Blue accent bar on top 3. |
| Top 3 Rows | `border-l-4 border-accent` | Gold left border emphasizes elite scorers. |
| Footer | `bg-muted/40` with `border-t border-border` | Subtle background lift. League info, links. |

## Spacing & Rhythm

- **Base unit:** 4px
- **Card padding:** 16px (4 × 4px)
- **Section margin:** 24px (6 × 4px)
- **Row height (table):** 48px
- **Icon + text gap:** 8px

## Component Patterns

- **Buttons:** `bg-primary` text-primary-foreground`, `rounded-sm`, shadow-card on hover
- **Tables:** Striped rows on hover, gold accent border for rank 1–3
- **Stats:** `font-mono` for numeric values, right-aligned
- **Search/Filter:** Light input with border-input, focus ring in primary blue

## Motion & Interaction

- **Transition default:** `cubic-bezier(0.4, 0, 0.2, 1)` @ 300ms
- **Hover states:** Subtle background lift + primary border accent
- **Row selection:** Gold accent bar slides in from left

## Elevation & Depth

- Shadow palette: card (2px lift @ 6% opacity) for UI elements, lift (4px @ 8%) for hover states
- No gradients; pure OKLCH colors with strategic chroma variation
- Cards flat but distinct via borders and background tone

## Constraints

- Radius: 4px default (`sm`), 6px for large elements
- No decorative elements; all visual weight serves information clarity
- Dark mode default; light available for accessibility
- Contrast: AA+ in both themes per WCAG 2.1

## Signature Detail

Gold accent stripe on top 3 scorers; animates on load and extends on hover. Differentiates elite tier from rest of leaderboard—visual reward for reaching podium positions.
