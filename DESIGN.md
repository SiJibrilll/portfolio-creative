# Design System — Playdate × Adventurer's Booklet

Visual direction for Jibrilian Wulsa Ariswanto's creative portfolio (worldbuilder, artist, and game designer at Kedathon Works).

## Visual Identity
- **Metaphor:** A vibrant, tactile adventurer's field booklet meets a modern indie handheld showcase (Playdate / Nintendo indie shelf) — bold color-blocked chapters, subtle notebook dot-grid textures, pressable 3D-lip buttons, and spring-straightening sketchbook prints.
- **Refuses:** Harsh black neo-brutalist outlines (`border-ink-charcoal`, `4px 4px 0` black box shadows), fake OS window titlebars, rotated pastel sticker clutter, and sterile neutral-only corporate templates.

## Color Tokens (`src/styles/global.css`)
- **Paper Grounds**
  - `--color-paper`: `#FCFBF7` (daylight notebook paper)
  - `--color-paper-warm`: `#F4F0E4` (warm booklet band & colophon)
  - `--color-paper-card`: `#FFFFFF` (art plates & booklet cards)
- **Ink**
  - `--color-ink`: `#141B2D` (deep navy-slate ink)
  - `--color-ink-muted`: `#434E66` (supporting copy)
  - `--color-ink-subtle`: `#5D6982` (captions & mono specs)
- **Bold Color-Block Accents**
  - `--color-sunny`: `#FFD84D` / `--color-sunny-deep`: `#D49B00` / `--color-sunny-soft`: `#FFF5CC` (hero stage, contact band, primary play CTAs on dark/cobalt bands, text selection)
  - `--color-cobalt`: `#204ECF` / `--color-cobalt-deep`: `#133496` / `--color-cobalt-soft`: `#E8EEFF` (artworks showcase band, Games project pages, primary actions)
  - `--color-clover`: `#1B9964` / `--color-clover-deep`: `#116E47` / `--color-clover-soft`: `#E2F6EC` (Publishables project pages, active studio status, WhatsApp)
  - `--color-coral`: `#F25C43` / `--color-coral-deep`: `#BD3A24` / `--color-coral-soft`: `#FFEBE7` (featured build badge & warm accents)

## Typography
- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600–800), tight negative tracking (`-0.02em` to `-0.03em`), `text-wrap: balance`.
- **Body & Metadata (`--font-body`):** `Figtree` (weights 400–700), comfortable 65–75ch measure, `text-wrap: pretty`, with `tabular-nums` on counts and phone numbers. (Zero developer monospace fonts.)

## Tactile Craft & Motion
- **Dot-Grid Textures:** `.dot-grid-warm`, `.dot-grid-paper`, and `.dot-grid-cobalt` give sections the subtle feel of an adventurer's field notebook.
- **Pressable Handheld Buttons (`.btn-tactile`):** Colored 3D bottom lip (`0 4px 0 <deep-shade>`) that lifts on hover and physically presses down (`translateY(2px)`) on click — zero black outlines.
- **Booklet Cards (`.booklet-card`):** Rounded-3xl white plates with soft colored bottom-lip depth and springy hover lift (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
- **Sketchbook Prints (`.sketch-print`):** Featured artworks on the cobalt showcase band carry a subtle 1-degree tilt that straightens and lifts on hover.
- **Reduced Motion:** All springs and transitions collapse cleanly under `prefers-reduced-motion: reduce`.
