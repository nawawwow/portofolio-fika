# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Asymmetric split Hero layout pairing `Zen Old Mincho`, `Zen Kaku Gothic New`, and `JetBrains Mono` typography with custom Sumi-e *ensō* brush, sky-blue watercolor wash, and animated Sora blue butterfly SVG artwork.
- Aizome blue *Hankō* `FQ` seal monogram across the navigation brand lockup, footer, and vector browser favicon.
- WCAG 2.2 AA/AAA verified design token architecture (`Editorial Washi` canvas, Sumi charcoal ink, Sora Cerulean `#256EB0`, light sky-blue washes `#93C5FD` / `#BAE6FD`, and dark Sumi contact/footer).
- Accessible mobile navigation drawer with keyboard `Escape` dismissal, focus restoration, and 44px+ touch targets.
- Interactive Certifications showcase featuring a 2-column responsive layout, category filter pills (`All`, `Development & Data`, `Cloud & General`), keyboard-accessible front/back flip controls, and a zoom Lightbox modal.
- Open Graph social preview card (`1200x630`, optimized to ~108 KB) with absolute HTTPS metadata (`og:url`, `og:image`, `og:image:width`, `og:image:height`), theme-color metadata, and synchronized CV details including project periods (`Bimbaka`, `Hiwriter`, `FreshWash`), `Joblib` ML recommendation context, and `Time Management` soft skills.
- Project documentation and governance specs in `README.md`, `DESIGN.md` (`@google/design.md` specification), and `BRAND.md` (5-part Brand Book).

### Changed

- Rebranded the entire portfolio from a single-column cream/brown editorial template into a modular **Editorial Washi & Sora Blue** React application.
- Refactored monolithic application code into centralized portfolio data, reusable UI section components, and custom SVG artwork modules.
- Replaced the legacy `aos` scroll library with a native `IntersectionObserver` reveal hook supporting `prefers-reduced-motion` and immediate reveal when jumping past sections via anchor navigation.
- Reordered the Certifications timeline chronologically newest-first (`August 2026` Microsoft Excel Basic placed first).
- Converted heavy raster images (`profile.png`, `freshwash.png`, `hiwriter.png`, `bimbaka.jpeg`) to optimized `.webp` assets, reducing portrait payload from 2.14 MB to 44.9 KB and project preview weight by over 90%.

### Removed

- Unused Vite starter template assets (`icons.svg`, `hero.png`, `react.svg`, `vite.svg`) and the `aos` runtime dependency.

### Fixed

- Resolved low text contrast on the Hero portrait card labels and eliminated the mobile (`375px`) overlap where the Hero heading serif clipped into card caption text.
- Fixed the unused third grid column in the Skills row layout so skill categories and tags align consistently across desktop and mobile viewports.
- Added visible keyboard `:focus-visible` outlines, skip-to-content navigation, and proper `scroll-padding-top` offset under the sticky frosted header.

## [0.2.4] - 2026-08-20

### Changed

- Refined About Me summary paragraphs and Bimbaka thesis description for concise presentation.
- Updated Dinkominfo Kabupaten Pekalongan internship contributions to emphasize comparative SPBE security architecture analysis across OWASP, NIST, PTES, and ISO/IEC 27001:2022 standards, alongside an updated PDF resume.

## [0.2.3] - 2026-08-20

### Changed

- Renamed the first skill category heading from `Hard Skills` to `Programming & Development` and synchronized the downloadable PDF resume.

## [0.2.2] - 2026-08-20

### Changed

- Updated the Contact section availability statement to specify openness for full-time roles, internships, and project collaborations (both on-site and remote).

## [0.2.1] - 2026-08-20

### Added

- Expanded institutional profile (`About the Institution`) and explicit `Contributions:` subheading under the Dinkominfo Kabupaten Pekalongan internship experience.

### Changed

- Updated `Tools & Platforms` skills list to include `VS Code` and `PyCharm` alongside an updated PDF resume.

## [0.2.0] - 2026-08-20

### Added

- Scroll-reveal animations powered by AOS across Hero, About, Work, Skills, Experience, Education, Certifications, and Contact sections.
- Downloadable PDF resume (`CV_Fika_Qoshdina.pdf`) button in the About section.
- `Microsoft Excel Basic` MySkill training certificate (`August 2026`) in the Certifications timeline.

### Changed

- Implemented the cream-and-espresso editorial portfolio layout and standardized all interactive `FlipCertificate` titles, alt descriptions, and UI copy in English.

## [0.1.0] - 2026-08-19

### Added

- Initial React 19 and Vite 8 portfolio foundation for **Fika Qoshdina** featuring Hero, availability marquee, About, Selected Work (`Bimbaka`, `Hiwriter`, `FreshWash`), Skills, Experience, Education, Certifications, and Contact sections.
- Interactive `FlipCertificate` component for front/back credential inspection alongside AWS Academy, SoftUni Indonesia, and Telkom University Language Center credentials.

[Unreleased]: https://github.com/nawawwow/portofolio-fika/compare/v0.2.4...HEAD
[0.2.4]: https://github.com/nawawwow/portofolio-fika/compare/v0.2.3...v0.2.4
[0.2.3]: https://github.com/nawawwow/portofolio-fika/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/nawawwow/portofolio-fika/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/nawawwow/portofolio-fika/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/nawawwow/portofolio-fika/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/nawawwow/portofolio-fika/releases/tag/v0.1.0
