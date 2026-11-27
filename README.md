# LUMA — Laptop Living (Demo)

A minimal, bright, airy premium laptop landing page for a fictional brand
called **LUMA**. Lots of whitespace, a white / soft-neutral palette, and a
laptop in a bright living room — drawn entirely with SVG and CSS, no photos.

## What it does

- **Hero** — a laptop visual (SVG) in a bright living-room scene: window
  light, sofa, plant, rug and coffee cup, all drawn as simple SVG shapes.
- **Models** — compare three demo models (**LUMA Air / LUMA Pro / LUMA Max**);
  chip, RAM, battery, weight **and** price change per model, with a live
  spec strip for the selected model.
- **Colour picker** — Silver / Graphite / Sky Blue; the laptop visual in the
  hero, the builder and the cart summary changes colour live.
- **Configure builder** — choose RAM (8 / 16 / 32 GB) + storage
  (256 GB / 512 GB / 1 TB); the price updates live with a full breakdown
  (base price + upgrades = total).
- **Cart** — add-to-cart button and a cart drawer with remove / clear /
  subtotal and a **demo checkout** (clearly labelled demo; no payment, no
  order, nothing shipped).
- **Reviews** — three demo reviews with 5-star ratings.
- **Bilingual EN/AR** — header toggle with full RTL; language, model,
  colour, configuration and cart are persisted in `localStorage`.
- Respects `prefers-reduced-motion`.

## Honest note

**Cover-frame-only build.** Only the reel's cover frame was visible — a
light, minimal site with a laptop in a bright living room and no readable
text. Facebook's login wall blocked watching the video itself, so this is a
faithful interpretation of that type of site, not a frame-by-frame copy.
All prices, specs, reviews and the brand "LUMA" are demo content.

## Tech

React 19 + TypeScript + Vite + Tailwind CSS v4, `@phosphor-icons/react`.
No external images — all visuals are CSS/SVG.

## Run

```bash
npm run build   # tsc + vite build
npm run dev     # local dev server
```

## Source

Original rebuild, written from scratch. Not affiliated with any real
laptop brand.
