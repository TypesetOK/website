<div align="center">

<img src="assets/images/logo.jpg" alt="TypesetOK Logo" width="160" style="border-radius: 16px; margin-bottom: 14px;" />

# TypesetOK Website & Editorial Showcase
### אתר תדמית, הורדה ותצוגה אינטראקטיבית בקוד פתוח | Official Website & Download Portal

[![CI Validation](https://github.com/TypesetOK/website/actions/workflows/ci.yml/badge.svg)](https://github.com/TypesetOK/website/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/TypesetOK/website/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/TypesetOK/website/actions/workflows/deploy-pages.yml)
[![Live Site](https://img.shields.io/badge/Live%20Site-typesetok.github.io%2Fwebsite-1D63ED.svg)](https://typesetok.github.io/website/)
[![License](https://img.shields.io/badge/License-TOK--NCCL%20v1.2-blue.svg)](LICENSE.md)
[![Standard](https://img.shields.io/badge/Unicode-UAX%20%239%20Bidi-blue.svg)]()
[![Pre-Press](https://img.shields.io/badge/PDF%2FX--1a-ISO%2015930-purple.svg)]()
[![A11y](https://img.shields.io/badge/Accessibility-WCAG%202.2%20AA-brightgreen.svg)]()

<p align="center">
  <b>[ <a href="#-עברית">עברית</a> | <a href="#-english">English</a> ]</b>
</p>

</div>

---

## 🇮🇱 עברית

### 📖 אודות האתר והקונספט
ריפו זה מכיל את קוד המקור של אתר התדמית וההורדה הרשמי של **TypesetOK (TOK)** — מפרט ארכיטקטוני ותוכנת עימוד שולחני (DTP) בקוד פתוח לטיפוגרפיה עברית מתקדמת, ספרי קודש (ש"ס, מקראות גדולות ושו"ת) ומסמכי ענק.

האתר עוצב ותוכנת לפי קונספט **Editorial Technology** — ממשק ענייני ומדויק עבור מעמדים ומוציאים לאור, המשלב ערכת נושא כהה כברירת מחדל (`Dark Studio`) לצד דוגמאות נייר דפוס חם (`#FAF8F5`), עם תמיכה מלאה במצב יום (בהיר) ובמצב מערכת (Auto/System). האתר בנוי כאתר סטטי מלא עבור **GitHub Pages**, תומך ב-4 שפות (עברית, אנגלית, ספרדית, צרפתית), וכולל סרגל נגישות וכפתור הורדה צף.

---

### 🌟 רכיבים מרכזיים באתר

1. **מרכז הורדות ראשי וכפתור צף (Download Hub):**
   * זיהוי דינמי של השחרור הרשמי העדכני ביותר דרך GitHub Releases API (`TypesetOK/typesetok`): הורדה ישירה של גרסה ניידת ללא התקנה (Portable ZIP) ומתקין Windows (`Setup.exe`).
   * כפתור הורדה חכם ההופך לרכיב צף (Floating Widget) בעת גלילה מעבר לכרטיס ההורדה הראשי.

2. **שלושה עקרונות הנדסיים (Scroll Storytelling):**
   * נרמול יוניקוד עברי קנוני (UAX #9 + גימטריה דטרמיניסטית), פותר אילוצים רב-תזרימי (Talmud Solver), וייצוא קדם-דפוס נייטיב בתקן ISO 15930 (PDF/X-1a).

3. **סליידר השוואה לפני/אחרי (Before / After Comparison):**
   * השוואה ויזואלית אינטראקטיבית (כולל מקשי קיצור וכפתורי מצבים קבועים) בין פלט מעבד תמלילים רגיל לבין בלוק העימוד של TypesetOK (Knuth-Plass + אותיות התפשטות אהלתר"ם).

4. **השוואה מעשית מול וורד ואינדיזיין (Head-to-Head Matrix):**
   * טבלת השוואה ב-5 קטגוריות: מסמכי ענק (500+ עמודים), ניקוד וטעמים, ספרי קודש ומפרשים מקבילים, יישור שורות וייצוא קדם-דפוס.

5. **עמודי התווך של הארכיטקטורה (Bento Grid):**
   * ליבת Rust עצמאית ווירטואליזציה של 3 עמודים פעילים, נרמול יוניקוד קנוני וגימטריה דטרמיניסטית, יישור תלת-שלבי (Knuth-Plass), פותר אילוצים רב-תזרימי, קדם-דפוס ISO 15930, עמידות קריסות (SQLite WAL + ארכיב `.tok`), ושכבת סמן וירטואלי ועריכה דו-כיוונית (Canvas + Bidi).

6. **שקיפות הנדסית וחלונות מידע (Modals):**
   * פירוט 7 חבילות ה-Rust (`crates/`) ו-5 חבילות ה-TypeScript (`packages/`) במאגר `TypesetOK/typesetok`, לצד חלונות מודאליים להרצה מקוד מקור ולדו"ח הארכיטקטורה.

---

### ♿ נגישות (WCAG 2.2 AA) וארכיטקטורת פרונטאנד

* **מצבי תצוגה מורחבים:** ברירת מחדל של מצב לילה (`Dark Studio`), עם אפשרות מעבר למצב יום (בהיר) ומצב מערכת אוטומטי (`theme-init.js` + `a11y.js`).
* **תפריט נגישות צף:** הגדלת/הקטנת גופן, ניגודיות גבוהה, החלפת מצב תצוגה, גופן קריא, הדגשת קישורים וכותרות, סמן מוגדל, עצירת תנועה, ריווח שורות ואותיות, גווני אפור ואיפוס הגדרות.
* **ניווט מקלדת מלא:** דילוג לתוכן מרכזי (Skip Link), תמיכה ב-Escape ו-Tab-trap בחלונות מודאליים, והתאמת `prefers-reduced-motion`.
* **אפס תלויות בנייה (Zero Build Step):** HTML5, CSS מודולרי ו-Vanilla JS טהור (ללא פריימוורקים חיצוניים; גופני Google Fonts נטענים ב-`<head>`).

---

### 🚀 הרצה מקומית

האתר הוא אתר סטטי עצמאי שאינו דורש תהליך בנייה:

```bash
# הרצה באמצעות שרת ה-HTTP המובנה של Python:
python -m http.server 8000

# פתיחה בדפדפן:
# http://localhost:8000
```

---

## 🇺🇸 English

### 📖 About
This repository contains the source code for the official website and download portal of **TypesetOK (TOK)** — an open-source desktop publishing system (DTP) dedicated to advanced Hebrew typography, sacred texts (Talmud, Mikraot Gedolot, Responsa), and large-scale manuscripts.

Designed under the **Editorial Technology** concept, the site uses a **Dark Studio** default theme paired with warm cream (`#FAF8F5`) print paper specimens, with full support for Light and System theme modes. It is fully static, deployed to **GitHub Pages**, supports 4 languages (Hebrew, US English, Spanish, French), includes an accessibility toolbar (WCAG 2.2 AA), and features a floating download widget.

---

### 🛠️ GitHub Actions CI & Pages Deployment

* **Continuous Integration (`.github/workflows/ci.yml`):**
  * Runs `scripts/validate.py` on pushes and pull requests to `main`/`master`:
  * Verifies required project files exist and are non-empty.
  * Validates HTML tag balance and well-formedness (`index.html`, `404.html`).
  * Verifies relative `src` and `href` asset references.
  * Checks CSS `{}` brace balance and JS bracket/quote/comment balance.
* **Automated GitHub Pages Deployment (`.github/workflows/deploy-pages.yml`):**
  * Automatically deploys on every push to `main` or `master` (and via `workflow_dispatch`).
  * Configured with `.nojekyll` and custom `404.html`.

---

### 📁 Repository Structure

```
website/
├── index.html                     # Semantic HTML5 Master Document (i18n & Schema.org)
├── 404.html                       # Custom Accessible 404 Page (Dark mode default)
├── LICENSE.md                     # TypesetOK Non-Commercial Copyleft License (TOK-NCCL v1.2)
├── README.md                      # Dual-language Documentation
├── .nojekyll                      # Disables Jekyll processing on GitHub Pages
├── site.webmanifest               # Web App Manifest
├── robots.txt                     # Search Engine Crawler Directives
├── sitemap.xml                    # Canonical XML Sitemap
├── google4c6f85691547b7d9.html    # Google Search Console Verification
│
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Automated CI Validation Pipeline
│       └── deploy-pages.yml       # Automated GitHub Pages Deployment
│
├── scripts/
│   └── validate.py                # CI Quality & Integrity Checker
│
└── assets/
    ├── images/
    │   ├── logo.jpg               # TypesetOK Brand Logo
    │   ├── logo-96.webp           # Header / Footer / Widget Logo (96px WebP)
    │   ├── favicon.svg            # Vector Favicon
    │   ├── apple-touch-icon.png   # Apple Touch Icon
    │   ├── icon-192.png           # PWA Icon (192x192)
    │   └── icon-512.png           # PWA Icon (512x512)
    ├── css/
    │   ├── tokens.css             # Design Tokens (Dark Studio Default & Print Paper)
    │   ├── reset.css              # Accessible RTL Reset
    │   ├── main.css               # Editorial Grid & Layout Primitives
    │   ├── components.css         # Interactive Modules & Demos (Fluid mobile-safe)
    │   └── a11y-motion.css        # WCAG 2.2 AA Toolbar & Reduced Motion Overrides
    └── js/
        ├── theme-init.js          # Blocking Pre-Paint Theme Initializer (Dark Default)
        ├── main.js                # Navigation, Observers, GitHub Releases & Modals
        ├── i18n.js                # Multi-lingual Engine (HE, EN, ES, FR)
        ├── a11y.js                # Universal Accessibility Controller & Theme Engine
        └── before-after.js        # Accessible Fluid Comparison Slider & Presets
```

---

### 📄 License

This repository and the TypesetOK project are licensed under the:
**[TypesetOK Source-Available Non-Commercial Copyleft License (TOK-NCCL v1.2)](LICENSE.md)**

הרישיון המלא זמין ישירות במאגר זה בקובץ [LICENSE.md](LICENSE.md) (וכן ב-[מאגר התוכנה הראשי](https://github.com/TypesetOK/typesetok/blob/main/LICENSE.md)).
