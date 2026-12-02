---
version: "alpha"
name: "Editorial Washi & Sumi-e Wisteria"
description: "Warm rice-paper washi broadsheet paired with sumi charcoal ink, wisteria watercolor accents, and a vermilion hanko seal for Fika Qoshdina's portfolio."
colors:
  primary: "#201E1D"
  on-primary: "#F5EEDB"
  secondary: "#5C534E"
  on-secondary: "#FAF6E9"
  tertiary: "#6A4796"
  tertiary-hover: "#583980"
  on-tertiary: "#FFFFFF"
  wisteria-soft: "#E9DFF3"
  wisteria-ink: "#4F3373"
  wisteria-wash: "#B594D6"
  sakura-wash: "#E7A5B5"
  hanko: "#B83B2E"
  on-hanko: "#FAF6E9"
  neutral: "#F5EEDB"
  neutral-muted: "#EFE6D0"
  surface: "#FAF6E9"
  on-surface: "#201E1D"
  outline: "#DDD2B8"
  on-dark-accent: "#CBB8E6"
typography:
  display-hero:
    fontFamily: "Zen Old Mincho"
    fontSize: "76px"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  h2:
    fontFamily: "Zen Old Mincho"
    fontSize: "52px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Zen Old Mincho"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  role-display:
    fontFamily: "Zen Old Mincho"
    fontSize: "30px"
    fontWeight: 500
    lineHeight: 1.25
  body-md:
    fontFamily: "Zen Kaku Gothic New"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label-sm:
    fontFamily: "Zen Kaku Gothic New"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.2
  mono-catalog:
    fontFamily: "JetBrains Mono"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  hanko: "10px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.lg}"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.lg}"
    height: "46px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.lg}"
    height: "46px"
  card-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  tag-wisteria:
    backgroundColor: "{colors.wisteria-soft}"
    textColor: "{colors.wisteria-ink}"
    typography: "{typography.mono-catalog}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
  hanko-seal:
    backgroundColor: "{colors.hanko}"
    textColor: "{colors.on-hanko}"
    rounded: "{rounded.hanko}"
    size: "40px"
  filter-pill-active:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
    height: "44px"
  filter-pill-idle:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
    height: "44px"
  footer-sumi:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    padding: "{spacing.3xl}"
---

# Design System: Editorial Washi & Sumi-e Wisteria

## Overview

**Editorial Washi & Sumi-e Wisteria** translates the tactile calm of Japanese *suibokuga* ink wash painting and botanical wisteria watercolor over warm aged *washi* parchment into a disciplined, high-contrast software engineering portfolio for **Fika Qoshdina**.

Rather than relying on generic tech templates or glowing dark-mode clichés, the visual language behaves like a curated exhibition monograph: generous negative space (*ma*), crisp catalog numbering (`01` through `08`), tapered sumi ink brushwork framing the portrait, and restrained wisteria and vermilion accents that guide attention without obscuring engineering substance.

Implemented CSS source of truth: [tokens.css](file:///c:/Users/ahmad/OneDrive/Projects/Website/Next/portofolio-fika/src/styles/tokens.css) and [App.css](file:///c:/Users/ahmad/OneDrive/Projects/Website/Next/portofolio-fika/src/App.css). Master FigCraft artwork: `fika-washi-rebrand.figcraft`.

## Colors

Color allocation follows a strict **60% Washi Canvas / 30% Sumi Ink Structure / 10% Wisteria & Hankō Accents** ratio, mathematically verified for WCAG 2.2 Level AA/AAA contrast:

- **Warm Washi Paper (`{colors.neutral}`) & Aged Parchment (`{colors.neutral-muted}`)**: Dominant warm rice-paper canvas (`60%`) and muted media wells for project previews, overlaid with a subtle fixed 3.2% fractal paper-grain texture.
- **Elevated Rice Paper (`{colors.surface}`) & Parchment Hairline (`{colors.outline}`)**: Lifted paper cards (`#FAF6E9`, paired with `{colors.on-surface}`) separated by `1px` warm borders (`#DDD2B8`).
- **Sumi Charcoal Ink (`{colors.primary}`) & Muted Sumi Ink (`{colors.secondary}`)**: Primary ink for headings, portrait brushwork, and the dark Contact/Footer band (`14.34:1` contrast with `{colors.on-primary}`), paired with `{colors.secondary}` (`6.47:1` on canvas, `6.93:1` on surface, and paired cleanly with `{colors.on-secondary}` where inverted) for prose descriptions.
- **Deep Wisteria (`{colors.tertiary}`) & Hover (`{colors.tertiary-hover}`)**: Primary interactive brand accent for CTA buttons, active filter pills, keyboard `:focus-visible` outlines, and editorial role subheadings (`6.14:1` on canvas; `7.11:1` with `{colors.on-tertiary}` `#FFFFFF`).
- **Wisteria Mist (`{colors.wisteria-soft}`) & Wisteria Ink (`{colors.wisteria-ink}`)**: Soft lavender tint for skill/technology pills (`7.94:1` contrast).
- **Lavender Watercolor (`{colors.wisteria-wash}`) & Sakura Rose Wash (`{colors.sakura-wash}`)**: Purely decorative ambient watercolor washes layered behind the portrait *ensō* stage and vector butterfly wings—never used as bare text backgrounds.
- **Hankō Vermilion (`{colors.hanko}`)**: Traditional red seal accent reserved strictly for the `FQ` stamp (`{colors.on-hanko}` `#FAF6E9`), availability indicator dot, and catalog index prefixes.
- **Soft Lavender Mist (`{colors.on-dark-accent}`)**: High-contrast (`9.12:1`) eyebrow and hover accent exclusively on the `{colors.primary}` dark Sumi footer.

## Typography

A three-voice typographic hierarchy pairs traditional Japanese Mincho and Kaku Gothic letterforms with technical monospace metadata:

- **Display & Headings (`{typography.display-hero}`, `{typography.h2}`, `{typography.h3}`, `{typography.role-display}`)**: **Zen Old Mincho** brings crisp Japanese Mincho stroke contrast reminiscent of a sumi calligraphy brush. Lighter upright medium weights (`{typography.role-display}`) differentiate role statements and closing invitations through tone and scale without synthetic italic slanting.
- **Body & Interactive UI (`{typography.body-md}`, `{typography.label-sm}`)**: **Zen Kaku Gothic New** keeps technical descriptions (`max-width: 65ch`, `line-height: 1.65`) and button labels clean and balanced across desktop and mobile screens.
- **Catalog Metadata (`{typography.mono-catalog}`)**: **JetBrains Mono** anchors section eyebrows (`01`–`08`), project date ranges, institution metadata, and technology tags like archival exhibition captions.

## Layout

- **Containment & Grid**: Content aligns within a `1120px` centered container (`padding-inline: {spacing.lg}` / `24px`, collapsing to `{spacing.md}` / `16px` below `480px`) anchored to an `8px` spatial rhythm (`{spacing.xs}`, `{spacing.sm}`, `{spacing.md}`, `{spacing.lg}`, `{spacing.xl}`, `{spacing.2xl}`, `{spacing.3xl}`).
- **Asymmetric Split Hero**: Desktop splits `1.08fr` editorial copy on the left against a `0.92fr` Sumi-e *ensō* portrait stage on the right, preventing any text-over-image overlap. Below `960px`, the grid collapses cleanly to a single stacked column.
- **Zig-Zag Project Showcase & 2-Column Grids**: Selected Work alternates image/copy order across rows, while Skills and Certifications use balanced 2-column grids on desktop that collapse to 1 column below `768px`.
- **Sticky Frosted Header**: `76px` header using translucent washi (`rgba(245, 238, 219, 0.9)`) with `backdrop-filter: blur(12px)` and `scroll-padding-top: 92px` so anchor links never obscure section headings.

## Elevation & Depth

Depth is expressed through gentle paper layering rather than heavy drop shadows:

- **Tonal Surface Stepping**: Elements step forward softly from `{colors.neutral}` (`#F5EEDB`) to `{colors.surface}` (`#FAF6E9`) bordered by `{colors.outline}` (`1px solid #DDD2B8`).
- **Warm Ink-Tinted Shadows**: Elevated cards and modals use translucent warm charcoal tint (`rgba(32, 30, 29, 0.08)` resting; `rgba(32, 30, 29, 0.14)` with subtle wisteria lift on hover) rather than cold gray or neon blurs.
- **Portrait Integration**: The subject cutout (`profile.webp`) drops softly into the *ensō* wash with a subtle bottom alpha gradient mask so there is no hard horizontal cutoff.

## Shapes

- **Generous Organic Corners**: Primary showcase cards, journey blocks, and modals use `{rounded.lg}` (`18px`); nested media frames and drawers use `{rounded.md}` (`12px`); secondary containers use `{rounded.sm}` (`8px`).
- **Tactile Pills**: CTAs, filter tabs, availability badges, and technology tags use `{rounded.full}` (`9999px`) to invite interaction.
- **Hankō Seal Geometry**: The `FQ` stamp mark uses `{rounded.hanko}` (`10px` base, styled in CSS as asymmetric `10px 4px 10px 4px`) to echo hand-carved stone seals.

## Components

- **Primary & Secondary Buttons (`button-primary`, `button-primary-hover`, `button-secondary`)**: Minimum `46px` height (`>= 44px` WCAG touch target), pill geometry, subtle `-2px` lift on hover, `0.98` scale press feedback, and `2px` `{colors.tertiary}` `:focus-visible` outline.
- **Brand Hankō Seal (`hanko-seal`)**: `40×40px` (`34×34px` compact) vermilion block with crisp serif `FQ` monogram and slight hover tilt (`-3deg`).
- **Editorial Cards (`card-surface`)**: Elevated rice-paper containers with `32px` desktop padding, `1px` parchment hairline border, and gentle hover elevation on interactive project cards.
- **Wisteria Tags & Filter Pills (`tag-wisteria`, `filter-pill-active`, `filter-pill-idle`)**: Monochrome-clean pill tokens for tech stacks and `44px`-tall interactive filter controls for the Certifications grid.
- **Accessible Flip & Lightbox Modal**: `FlipCertificate` operates as a semantic `<button>` with `aria-pressed` state, paired with a dedicated `⊕ Zoom View` trigger opening a `role="dialog"` Lightbox supporting front/back switching and `Escape` dismissal with focus restoration.
- **Sumi Dark Footer (`footer-sumi`)**: Full-bleed dark charcoal closing section anchored by an ambient wisteria/sakura aura, display closing call-to-action, high-contrast pill links, and watermark `FIKA` display wordmark.

## Do's and Don'ts

- **Do** reference CSS custom properties from `src/styles/tokens.css` rather than introducing ad-hoc hex values inside components.
- **Do** preserve strict separation between Hero typography and the portrait *ensō* stage across every viewport (`375px` through `1440px`).
- **Do** verify every interactive text/background combination maintains WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` UI controls) and `>= 44×44px` touch bounds on mobile.
- **Do** pair custom SVG *Sumi-e* butterflies and strokes with `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Don't** apply `font-style: italic` to `Zen Old Mincho` or `Zen Kaku Gothic New` (neither family includes true italic glyphs, causing faux browser slanting).
- **Don't** place text or corner labels over `{colors.wisteria-wash}` or `{colors.sakura-wash}` watercolor gradients without an opaque high-contrast surface.
- **Don't** use pure `#000000` black, stark `#FFFFFF` page backgrounds, neon purple glows, or un-tokenized colors.
- **Don't** use generic AI-slop adjectives, emojis in production UI prose, or fabricated metrics/statistics.
- **Don't** suppress `:focus-visible` outlines or trap keyboard focus inside un-dismissible overlays.
