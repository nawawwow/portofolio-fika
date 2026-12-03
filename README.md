# Fika Qoshdina — Personal Portfolio

Personal portfolio website for **Fika Qoshdina**, Informatics Engineering graduate specializing in Python, Django, relational database design, and full-stack web applications.

## Design Identity

Built with an **Editorial Washi & Sora Blue** visual language:
- **Canvas & Surfaces:** Warm rice-paper washi (`#F5EEDB`, `#FAF6E9`)
- **Typography & Ink:** Sumi charcoal (`#201E1D`), pairing `Zen Old Mincho` (editorial Mincho display), `Zen Kaku Gothic New` (body/UI), and `JetBrains Mono` (catalog metadata)
- **Accents:** Sora Cerulean (`#256EB0`), Sky & Mist light-blue watercolor washes (`#93C5FD`, `#BAE6FD`), and Aizome blue *Hankō* seal mark (`#1D5F9C`)

## Project Structure

```text
public/
  CV_Fika_Qoshdina.pdf   # Downloadable resume
  favicon.svg            # FQ Hanko seal icon
  og-cover.png           # 1200x630 Open Graph share preview
  *.webp / *.jpg / *.jpeg # Optimized portrait, project previews, and certificates
src/
  styles/tokens.css      # WCAG 2.2 AA verified CSS custom properties
  data/portfolioData.js  # Centralized portfolio data synchronized with CV
  hooks/useRevealOnScroll.js
  components/            # Modular accessible sections & Sumi-e SVG artwork
  App.jsx                # Root layout composition
```

## Local Development

```bash
npm install
npm run dev
```

## Verification Gates

```bash
npm run lint
npm run build
npm run preview
```
