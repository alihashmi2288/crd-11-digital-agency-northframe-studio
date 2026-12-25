---
name: Northframe Studio Design System
version: "1.0.0"
brand: "Northframe Studio"
domain: "Digital Agency, Brand Identity & Product Engineering"
updated: "2026-12-25"
license: "MIT (Template base: TailGrids/play-tailwind — LICENSE preserved)"
---

# Northframe Studio — DESIGN.md

## 1. Discovery Context
- **Artifact**: Marketing & portfolio showcase site for a senior-led digital agency and brand studio.
- **Brand**: **Northframe Studio** (Portland & Toronto, working globally).
- **Audience**: Seed-to-Series C founders, product leaders, design-driven hardware companies, and cultural institutions seeking brand identity, product UI, and production web/mobile engineering.
- **Primary Action**: Submit a qualified project brief (`Start a Project`).
- **Brand Adjectives**: Architectural, composed, candid, exacting, tactile.
- **Aesthetic Essence**: Gallery paper, studio carbon, cobalt-slate precision.

## 2. Aesthetic Commitment & Signature Move
- **Direction**: Quiet gallery-first editorial agency aesthetic inspired by paper-and-ink research journals and curated visual showcase platforms. Color lives primarily inside client case study plates; the studio chrome remains calm, disciplined, and shadow-free.
- **Signature Move**: An **Architectural Index Frame** — hairline-ruled section headers paired with an interactive dark carbon hero showcase deck where visitors toggle between live specimen frames (Brand Identity, Product Interface, and Web Engineering telemetry).
- **Avoided Defaults**: No purple/indigo/violet gradients, no neon glows, no Inter/Roboto/Arial primary typography, no icon-tile-above-heading SaaS cards, no stacked border+shadow soup, no placeholder Lorem Ipsum, and no decorative spinning/pulsing UI chrome.

## 3. Color System (60 / 30 / 10)
All values defined as semantic CSS custom properties in `:root`.

| Role | Token | Hex | OKLCH | Usage |
|---|---|---|---|---|
| Canvas (60%) | `--color-bg` | `#FAF9F7` | `oklch(0.985 0.004 80)` | Primary gallery paper page ground |
| Surface | `--color-surface` | `#F2F0EC` | `oklch(0.955 0.006 78)` | Soft limestone cards, inputs, panels |
| Surface Strong | `--color-surface-strong` | `#E6E2DA` | `oklch(0.910 0.009 78)` | Active pills, secondary button fill |
| Dark Band (30%) | `--color-dark` | `#111214` | `oklch(0.180 0.005 260)` | Studio carbon bands, hero frame, footer |
| Dark Surface | `--color-dark-surface` | `#1C1E22` | `oklch(0.232 0.006 260)` | Elevated rows & controls inside dark bands |
| Primary Ink | `--color-fg` | `#141413` | `oklch(0.190 0.004 95)` | Headings, primary body copy, ink buttons |
| Muted Ink | `--color-muted` | `#575550` | `oklch(0.455 0.008 75)` | Supporting copy, metadata (7.1:1 on `#FAF9F7`) |
| Light Hairline | `--color-border` | `#DDD9D0` | `oklch(0.882 0.011 78)` | 1px structural rules on paper canvas |
| Dark Hairline | `--color-border-dark` | `#2C2F35` | `oklch(0.305 0.009 260)` | 1px structural rules on carbon bands |
| Accent (10%) | `--color-accent` | `#1E3A5F` | `oklch(0.352 0.068 250)` | Blueprint cobalt-slate accent (10.6:1 on `#FAF9F7`) |
| Accent Hover | `--color-accent-hover` | `#162C49` | `oklch(0.295 0.062 250)` | Interactive hover state for accent controls |
| Accent On Dark | `--color-accent-dark` | `#8BAAD0` | `oklch(0.735 0.068 250)` | Accessible accent links/markers on `#111214` |
| Success | `--color-success` | `#1F5E45` | `oklch(0.440 0.072 162)` | Confirmation states & positive metrics |
| Warning | `--color-warning` | `#8A5A1A` | `oklch(0.495 0.095 68)` | Caution indicators |
| Error | `--color-error` | `#9E2E2B` | `oklch(0.455 0.145 25)` | Form validation messages |

## 4. Typography System
- **Display Family**: `Space Grotesk` (Google Fonts, weights `400, 500, 600, 700`). Used for headings, studio wordmark, case study titles, and key numerals.
- **Body / UI Family**: `Plus Jakarta Sans` (Google Fonts, weights `400, 500, 600, 700`). Used for prose, navigation, buttons, forms, and captions.
- **Scale** (modular ratio ~1.25, base `16px`):
  - `display-xl`: `clamp(2.75rem, 5.2vw, 4.75rem)` / `line-height: 1.02` / `tracking: -0.035em`
  - `display-lg`: `clamp(2.0rem, 3.6vw, 3.1rem)` / `line-height: 1.08` / `tracking: -0.03em`
  - `heading-md`: `clamp(1.4rem, 2.2vw, 1.85rem)` / `line-height: 1.18` / `tracking: -0.02em`
  - `heading-sm`: `1.25rem` / `line-height: 1.3` / `tracking: -0.015em`
  - `body-lg`: `1.125rem` / `line-height: 1.6`
  - `body`: `1rem` / `line-height: 1.6`
  - `body-sm`: `0.875rem` / `line-height: 1.5`
  - `meta`: `0.8125rem` / `line-height: 1.4`
- **Numerals**: `font-variant-numeric: tabular-nums` applied to pricing figures, metrics, years, and process step indices.

## 5. Layout, Spacing, Radius & Elevation
- **Base Unit**: `4px` (`8px` grid cadence).
- **Container**: Max-width `1280px`, fluid side gutters `24px` (mobile) to `48px` (desktop).
- **Section Rhythm**: `80px–112px` vertical padding between bands; light (`#FAF9F7`) alternating deliberately with deep carbon (`#111214`) for Capabilities and Footer.
- **Radius Tokens** (max two architectural values + pill):
  - `--radius-sm: 4px` (tags, swatches, compact media frames)
  - `--radius-md: 12px` (cards, showcase plates, form container)
  - `--radius-pill: 9999px` (primary buttons, nav pills, badge pill)
- **Elevation**: Flat tone-stepping and 1px hairlines only (`0` diffuse drop shadows on content cards). Depth comes from `#FAF9F7` → `#F2F0EC` → `#111214`.

## 6. Craft Layer & Accessibility
- **States**: Every button, link, input, accordion trigger, and showcase tab includes distinct default, hover, active, and `:focus-visible` states (`2px solid var(--color-accent)` with `2px` offset).
- **Motion**: Transform and opacity only, ease-out `cubic-bezier(0.16, 1, 0.3, 1)` under `280ms`. Full `@media (prefers-reduced-motion: reduce)` override disables non-essential transitions.
- **Targets**: All interactive buttons, nav links, accordion triggers, and form controls meet or exceed `44px` comfortable height (minimum `24px`).
- **Imagery**: Art-directed, crisp HTML/CSS/SVG specimen compositions inside 16:10 case study plates plus curated studio workspace photography (`about-image-01.jpg`, `about-image-02.jpg`). Zero external unverified hotlinks.
- **WCAG 2.2 AA**: Verified contrast ratios ≥ 4.5:1 for body text and ≥ 3:1 for large display text on both light and carbon bands. Color is never the sole indicator of form error or active state.

## 7. Self-Audit Result
- **Status**: `PASS`
- **Checks**: No AI-slop purple/indigo gradients; no generic Inter/Roboto; no Lorem Ipsum or leftover template branding (`TailGrids`, `Play Tailwind`, `UIdeck`); full state matrices; accessible FAQ & validated brief form; zero broken local assets; agency signature present in footer and fixed bottom-right pill.
