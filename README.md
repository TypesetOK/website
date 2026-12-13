<div align="center">

<img src="assets/images/logo.jpg" alt="TypesetOK" width="140" style="border-radius: 16px;" />

# TypesetOK — אתר הבית

**לעמד ספר בעברית. בלי כאב ראש.**

[![CI](https://github.com/TypesetOK/website/actions/workflows/ci.yml/badge.svg)](https://github.com/TypesetOK/website/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/Live-typesetok.github.io%2Fwebsite-1A4FC4.svg)](https://typesetok.github.io/website/)

</div>

## מה יש כאן

אתר סטטי בעברית ל־GitHub Pages, שנבנה סביב משפט אחד: **"כאן מעמדים ספר בעברית, בקלות."**

| עמוד | תפקיד |
| --- | --- |
| `index.html` | דף בית: פתיחה, מה מקבלים, איך זה עובד, דוגמאות, למי זה מתאים, שאלות, הורדה. |
| `download.html` | הורדה בעברית: כפתור אחד, מה מורידים, שלושה צעדים ראשונים. |
| `guide.html` | מדריך קצר: העמוד הראשון בעשר דקות. |
| `developers.html` | התוכן ההנדסי: מבנה המערכת, רכיבים, תקנים, הרצה מקוד מקור. |
| `404.html` | עמוד שגיאה פשוט באותה שפה חזותית. |

## כללי העיצוב

* ערכת נושא בהירה אחת ("נייר נקי"): רקע `#FAF8F5`, טקסט `#12161F`, צבע פעולה כחול `#1A4FC4`.
* גופן ממשק אחד: Heebo, במשקל רגיל ומודגש. Frank Ruhl Libre רק בתוך דוגמאות עמוד.
* גודל טקסט בסיס 18px. רוחב שורה עד 65 תווים.
* אין בורר שפות, אין ערכת נושא כהה, אין פס התקדמות קריאה ואין כפתור נגישות צף.
* כפתור ההורדה נמצא בסרגל העליון בכל עמוד, גם במסך צר.

## מבנה הקבצים

```
assets/css/base.css         טוקנים, טיפוגרפיה, כפתורים, סרגל עליון, תחתית
assets/css/home.css         מקטעי דף הבית ומחליק לפני/אחרי
assets/css/download.css     כרטיס ההורדה ועמוד ההורדה
assets/css/developers.css   טבלאות וקוד בעמוד המפתחים
assets/css/a11y-motion.css  ניגודיות, פוקוס ותנועה מופחתת
assets/js/site.js           תפריט במסך צר ומספר הגרסה
assets/js/before-after.js   מחליק ההשוואה (עכבר, מגע, מקלדת)
scripts/validate.py         בדיקת תקינות ל־CI
```

## הרצה מקומית

```bash
python3 -m http.server 3001
```

ואז לפתוח `http://localhost:3001/`.

## בדיקת תקינות

```bash
python3 scripts/validate.py
```

הבדיקה בודקת קבצים נדרשים, איזון תגיות HTML, קישורים פנימיים, איזון CSS ותחביר JS.

## English

Static Hebrew-first website for **TypesetOK**, a free open-source Hebrew typesetting tool. The home page answers one question — "will this make my book look right?" — and the engineering material lives on `developers.html`. Build: plain HTML/CSS/JS, served by GitHub Pages. Validate with `python3 scripts/validate.py`.

## רישיון

האתר ונכסיו כפופים לרישיון הייעודי בקובץ [LICENSE.md](LICENSE.md) (`TOK-WEB v1.0`).
תוכנת העימוד עצמה (`TypesetOK/typesetok`) כפופה לרישיון הנפרד שלה (`TOK-NCCL v1.2`) ב[מאגר התוכנה הראשי](https://github.com/TypesetOK/typesetok/blob/main/LICENSE.md).
