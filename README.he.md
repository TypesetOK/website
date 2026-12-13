<div align="center">

<img src="assets/images/logo.jpg" alt="TypesetOK" width="140" style="border-radius: 16px;" />

# TypesetOK — אתר הבית

**לעמד ספר בעברית. בלי כאב ראש.**

[![CI](https://github.com/TypesetOK/website/actions/workflows/ci.yml/badge.svg)](https://github.com/TypesetOK/website/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/Live-typesetok.github.io%2Fwebsite-1A4FC4.svg)](https://typesetok.github.io/website/)
[![License: TOK-WEB v1.0](https://img.shields.io/badge/License-TOK--WEB%20v1.0-12161F.svg)](LICENSE.md)

[English](README.md) | **עברית**

</div>

---

## מה יש כאן

מאגר זה מכיל את קוד המקור של אתר הבית הרשמי של **TypesetOK** — אתר סטטי בעברית (`lang="he"`, `dir="rtl"`) המתארח ב־GitHub Pages בכתובת **[typesetok.github.io/website](https://typesetok.github.io/website/)**.

האתר נבנה סביב משפט אחד ברור: **"כאן מעמדים ספר בעברית, בקלות."**
דף הבית נועד לענות למחברים ולמעמדים על שאלה מעשית אחת — *"האם הספר שלי ייראה כמו שצריך?"* — בעוד שכל התוכן ההנדסי והארכיטקטוני מרוכז בעמוד [`developers.html`](developers.html).

## עמודי האתר

| עמוד | תפקיד |
| --- | --- |
| [`index.html`](index.html) | דף בית: פתיחה, מה מקבלים, איך זה עובד, דוגמאות אינטראקטיביות, למי זה מתאים, שאלות נפוצות והורדה. |
| [`download.html`](download.html) | עמוד הורדה בעברית: כפתור הורדה מרכזי אחד, פירוט החבילה ושלושה צעדים ראשונים. |
| [`guide.html`](guide.html) | מדריך קצר: העמוד הראשון בעשר דקות. |
| [`developers.html`](developers.html) | התוכן ההנדסי: מבנה המערכת, רכיבים מרכזיים, תקנים והרצה מקוד מקור. |
| [`404.html`](404.html) | עמוד שגיאה נקי התואם לשפה החזותית של האתר. |

## עקרונות העיצוב והטכנולוגיה

* **ערכת נושא בהירה אחת ("נייר נקי"):** רקע נייר חמים (`#FAF8F5`), טקסט כהה וברור (`#12161F`), וצבע פעולה כחול (`#1A4FC4`).
* **טיפוגרפיה ממוקדת:** גופן ממשק `Heebo` (במשקל רגיל ומודגש). הגופן `Frank Ruhl Libre` שמור אך ורק להצגת דוגמאות עמוד של ספר.
* **מידות קריאה נוחות:** גודל טקסט בסיס `18px` ורוחב שורה מוגבל לעד כ־65 תווים.
* **פשטות מכוונת:** HTML/CSS/JS טהור ללא תלויות וללא שלד בנייה — אין בורר שפות, אין ערכת נושא כהה, אין פס התקדמות קריאה ואין כפתור נגישות צף.
* **ניווט עקבי:** כפתור ההורדה נמצא בסרגל העליון בכל עמוד, בכל רוחב מסך.
* **עדכון גרסה דינמי:** הקובץ [`assets/js/site.js`](assets/js/site.js) מושך את מספר הגרסה האחרונה מ־GitHub Releases של `TypesetOK/typesetok`, לצד ערך גיבוי סטטי כך שהאתר עובד תמיד גם ללא חיבור ל־API.
* **נגישות ותנועה מופחתת:** כללי ניגודיות, טבעות פוקוס ותמיכה ב־`prefers-reduced-motion` ([`assets/css/a11y-motion.css`](assets/css/a11y-motion.css)), וכן מחליק השוואה לפני/אחרי הנגיש לעכבר, מגע ומקלדת ([`assets/js/before-after.js`](assets/js/before-after.js)).

## מבנה הפרויקט

```text
.
├── index.html                   # דף הבית
├── download.html                # עמוד ההורדה
├── guide.html                   # מדריך התחלה מהירה (10 דקות)
├── developers.html              # תיעוד הנדסי וארכיטקטורה
├── 404.html                     # עמוד שגיאה 404
├── assets/
│   ├── css/
│   │   ├── base.css             # טוקנים, טיפוגרפיה, כפתורים, סרגל עליון ותחתית
│   │   ├── home.css             # מקטעי דף הבית ומחליק לפני/אחרי
│   │   ├── download.css         # כרטיס ההורדה ועמוד ההורדה
│   │   ├── developers.css       # טבלאות וקוד בעמוד המפתחים
│   │   └── a11y-motion.css      # ניגודיות, פוקוס ותנועה מופחתת
│   ├── js/
│   │   ├── site.js              # תפריט במסך צר ועדכון מספר הגרסה
│   │   └── before-after.js      # מחליק ההשוואה (עכבר, מגע, מקלדת)
│   └── images/                  # לוגו, אייקון אתר ונכסים חזותיים
├── scripts/
│   └── validate.py              # סקריפט בדיקת תקינות ל־CI
├── .github/workflows/
│   └── ci.yml                   # תהליך GitHub Actions המריץ את validate.py
├── LICENSE.md                   # רישיון האתר ונכסיו (TOK-WEB v1.0)
├── site.webmanifest             # מניפסט אפליקציית רשת
├── robots.txt                   # הנחיות לסורקי חיפוש
├── sitemap.xml                  # מפת אתר XML
└── .nojekyll                    # מניעת עיבוד Jekyll ב־GitHub Pages
```

## הרצה מקומית

אין צורך בשלב בנייה או בהתקנת חבילות. ניתן להריץ שרת HTTP סטטי ישירות מתיקיית הפרויקט באמצעות Python:

```bash
python3 -m http.server 3001
```

ב־Windows (אם הפקודה `python3` אינה מוגדרת):

```powershell
python -m http.server 3001
```

ולפתוח בדפדפן את הכתובת `http://localhost:3001/`.

## בדיקת תקינות ו־CI

לפני ביצוע commit, מומלץ להריץ את סקריפט הבדיקה המובנה:

```bash
python3 scripts/validate.py
```

הסקריפט בודק:
1. קיום ותקינות של כל קבצי הפרויקט והנכסים הנדרשים.
2. איזון תגיות HTML ותקינות מבנית בכל חמשת עמודי האתר.
3. תקינות קישורים פנימיים (`src` ו־`href`) ללא נתיבים שבורים.
4. איזון סוגריים בקבצי העיצוב (`assets/css/*.css`).
5. תקינות תחביר ואיזון סוגריים בקבצי הסקריפט (`assets/js/*.js`).

מערכת [GitHub Actions](.github/workflows/ci.yml) מריצה את `scripts/validate.py` אוטומטית בכל push ו־pull request לענפים `main` ו־`master`.

## תרומה לפרויקט

דיווחי באגים, שיפורי נגישות ובקשות מיזוג (Pull Requests) מתקבלים בברכה. אנא הריצו `python3 scripts/validate.py` מקומית לפני שליחת PR. תרומה למאגר זה כפופה לתנאי התרומה המפורטים בקובץ [LICENSE.md](LICENSE.md).

## רישיון

* **האתר ונכסי העיצוב והתוכן:** כפופים לרישיון הייעודי בקובץ [LICENSE.md](LICENSE.md) (`TOK-WEB v1.0`).
* **תוכנת העימוד עצמה (`TypesetOK/typesetok`):** כפופה לרישיון הנפרד שלה (`TOK-NCCL v1.2`) ב[מאגר התוכנה הראשי](https://github.com/TypesetOK/typesetok/blob/main/LICENSE.md).
