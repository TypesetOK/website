<div align="center">

<img src="assets/images/logo.jpg" alt="TypesetOK" width="140" style="border-radius: 16px;" />

# TypesetOK — Official Website

**Typeset a Hebrew book. Without the headache.**

[![CI](https://github.com/TypesetOK/website/actions/workflows/ci.yml/badge.svg)](https://github.com/TypesetOK/website/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/Live-typesetok.github.io%2Fwebsite-1A4FC4.svg)](https://typesetok.github.io/website/)
[![License: TOK-WEB v1.0](https://img.shields.io/badge/License-TOK--WEB%20v1.0-12161F.svg)](LICENSE.md)

**English** | [עברית](README.he.md)

</div>

---

## Overview

This repository contains the source code for the official **TypesetOK** website — a static, Hebrew-first (`lang="he"`, `dir="rtl"`) site hosted on GitHub Pages at **[typesetok.github.io/website](https://typesetok.github.io/website/)**.

TypesetOK is a free, source-available desktop typesetting tool built specifically for Hebrew books. The website is designed around one clear promise: *"Typeset a book in Hebrew, easily."* The home page focuses on answering a single practical question for authors and publishers — *"Will this make my book look right?"* — while all technical and architectural documentation lives on [`developers.html`](developers.html).

## Site Pages

| Page | Purpose |
| --- | --- |
| [`index.html`](index.html) | Home page: hero intro, key benefits, how it works, interactive before/after specimen, target audience, FAQ, and download CTA. |
| [`download.html`](download.html) | Hebrew download page: single primary download button, package details, and three quick-start steps. |
| [`guide.html`](guide.html) | Quick-start guide: typesetting your first page in ten minutes. |
| [`developers.html`](developers.html) | Engineering overview: system architecture, core components, standards, and building from source. |
| [`404.html`](404.html) | Clean error page matching the site's visual language. |

## Design & Technical Principles

* **Single Light Theme ("Clean Paper"):** Warm paper background (`#FAF8F5`), high-contrast ink text (`#12161F`), and primary action blue (`#1A4FC4`).
* **Focused Typography:** `Heebo` (regular and bold) for all interface copy; `Frank Ruhl Libre` reserved exclusively for book page specimens.
* **Comfortable Reading Measure:** `18px` base font size with line lengths capped at ~65 characters.
* **Intentional Simplicity:** Zero-framework static HTML/CSS/JS with no theme switcher, no language switcher, no reading-progress bar, and no floating accessibility widget.
* **Consistent Navigation:** A persistent download button remains accessible in the top bar across every page and viewport size.
* **Dynamic Release Version:** [`assets/js/site.js`](assets/js/site.js) fetches the latest release tag from the `TypesetOK/typesetok` GitHub Releases API while shipping a static fallback so the page always works offline or under rate limits.
* **Accessibility & Reduced Motion:** Dedicated focus styles, contrast rules, reduced-motion support ([`assets/css/a11y-motion.css`](assets/css/a11y-motion.css)), and a keyboard-, touch-, and mouse-accessible before/after comparison slider ([`assets/js/before-after.js`](assets/js/before-after.js)).

## Project Structure

```text
.
├── index.html                   # Home page
├── download.html                # Download page
├── guide.html                   # 10-minute quick-start guide
├── developers.html              # Engineering & architecture documentation
├── 404.html                     # Custom 404 error page
├── assets/
│   ├── css/
│   │   ├── base.css             # Design tokens, typography, buttons, header, footer
│   │   ├── home.css             # Home page sections and before/after slider
│   │   ├── download.css         # Download card and download page layout
│   │   ├── developers.css       # Tables and code blocks for the developers page
│   │   └── a11y-motion.css      # Contrast, focus rings, and prefers-reduced-motion
│   ├── js/
│   │   ├── site.js              # Mobile navigation toggle and live release version fetcher
│   │   └── before-after.js      # Interactive comparison slider (mouse, touch, keyboard)
│   └── images/                  # Brand logo, favicon, and visual assets
├── scripts/
│   └── validate.py              # CI integrity and syntax validation script
├── .github/workflows/
│   └── ci.yml                   # GitHub Actions workflow running validate.py
├── LICENSE.md                   # Website & editorial assets license (TOK-WEB v1.0)
├── site.webmanifest             # Web app manifest
├── robots.txt                   # Search engine crawler directives
├── sitemap.xml                  # XML sitemap
└── .nojekyll                    # Disables Jekyll processing on GitHub Pages
```

## Local Development

No build step or package manager is required. Serve the repository root with any static HTTP server, for example using Python:

```bash
python3 -m http.server 3001
```

On Windows (if `python3` is not aliased):

```powershell
python -m http.server 3001
```

Then open `http://localhost:3001/` in your browser.

## Validation & CI

Run the built-in validation suite before committing changes:

```bash
python3 scripts/validate.py
```

The script checks:
1. Presence and non-emptiness of all required project files and assets.
2. Strict HTML tag balance and well-formedness across all five HTML pages.
3. Internal `src` and `href` asset references (ensuring no broken relative links).
4. CSS brace balance across `assets/css/*.css`.
5. JavaScript bracket, brace, and string/comment syntax balance across `assets/js/*.js`.

[GitHub Actions](.github/workflows/ci.yml) runs `scripts/validate.py` automatically on every push and pull request to `main` or `master`.

## Contributing

Bug reports, accessibility improvements, and pull requests are welcome. Please run `python3 scripts/validate.py` locally before submitting a PR. By contributing to this repository, you agree to the contribution terms in [LICENSE.md](LICENSE.md).

## License

* **Website & Editorial Assets:** Governed by the **TypesetOK Website & Editorial Assets License (`TOK-WEB v1.0`)** in [LICENSE.md](LICENSE.md).
* **TypesetOK Software (`TypesetOK/typesetok`):** Governed separately by `TOK-NCCL v1.2` in the [main software repository](https://github.com/TypesetOK/typesetok/blob/main/LICENSE.md).
