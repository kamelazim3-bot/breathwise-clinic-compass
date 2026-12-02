import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { CAT_ITEMS, COPD_COMORBIDITIES, COPD_POOR_PROGNOSIS, MMRC_GRADES } from "@/data/pulmonary-data";

export const Route = createFileRoute("/copd")({
  head: () => ({
    meta: [
      { title: "COPD — מחלת ריאות חסימתית כרונית | נשימה קלינית" },
      { name: "description", content: "מדריך לסטודנטים על COPD: פתופיזיולוגיה, מחשבון CAT, סולם mMRC, מדד BODE, גמילה מעישון ושיקום נשימתי." },
      { property: "og:title", content: "COPD — מחלת ריאות חסימתית כרונית | נשימה קלינית" },
      { property: "og:description", content: "מדריך לסטודנטים על COPD: אבחנה, מחשבון CAT, גמילה מעישון וטיפול." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CopdPage,
});

function CopdPage() {
  const [catScores, setCatScores] = useState<number[]>(() => CAT_ITEMS.map(() => 0));
  const totalCat = catScores.reduce((sum, n) => sum + n, 0);

  const catSummary =
    totalCat < 10
      ? "השפעה נמוכה על חיי היומיום (0–9)"
      : totalCat <= 20
        ? "השפעה בינונית (10–20)"
        : totalCat <= 30
          ? "השפעה גבוהה (21–30)"
          : "השפעה גבוהה מאוד (31–40)";

  return (
    <SiteLayout>
      <header className="mb-8">
        <span className="clinical-badge mb-2">מודול 2</span>
        <h1 className="text-3xl font-extrabold text-foreground">COPD — מחלת ריאות חסימתית כרונית</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          גורם התמותה ה-4 במבוגרים בעולם. מאופיינת בהגבלה חסימתית פרוגרסיבית של זרימת האוויר המלווה בתגובה
          דלקתית כרונית לחלקיקים וגזים (בעיקר עישון). ניתנת לטיפול ולמניעה — הפסקת עישון משנה את מהלך המחלה.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-3">אפידמיולוגיה ופתופיזיולוגיה</h2>
          <ul className="list-disc pr-5 space-y-1.5 text-sm text-foreground">
            <li>שכיחות: 4%–20% במבוגרים מעל גיל 40 (עולה עם הגיל, יותר בגברים); מאובחנת לרוב בשלב מתקדם.</li>
            <li><strong>תאי דלקת:</strong> לימפוציטים CD8, נויטרופילים ומקרופאג'ים; חוסר איזון בין אלסטאז (פרוטאזות) לאלפא-1-אנטיטריפסין.</li>
            <li><strong>ברונכיאוליטיס וברונכיטיס כרונית:</strong> פגיעה בדרכי אוויר קטנות (~2 מ"מ), הפרשת ריר ביתר, הרס סיליה ושיעול פרודוקטיבי.</li>
            <li><strong>אמפיזמה:</strong> הרס דפנות האלויאולי, אובדן אלסטיות, כליאת אוויר, היפראינפלציה והיפוקסיה/צבירת CO2.</li>
            <li><strong>הריאה המזדקנת:</strong> הגדלת אלויאולי ללא הרס דפנות וירידה באיזון פרוטאזות.</li>
          </ul>
        </section>

        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-3">ביטויים חוץ-ריאתיים ותחלואה נלווית</h2>
          <p className="text-sm text-muted-foreground mb-2">
            דלקת סיסטמית (עלייה ב-CRP, פיברינוגן, IL-6, TNF-α) והוצאת אנרגיה מוגברת לנשימה מובילות
            לתת-תזונה המהווה גורם תמותה בלתי תלוי.
          </p>
          <ul className="list-disc pr-5 space-y-1 text-sm text-foreground">
            {COPD_COMORBIDITIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="clinical-card mb-8">
        <h2 className="text-xl font-bold mb-3">אבחנה, חומרה ומדד BODE</h2>
        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">ספירומטריה ורנטגן</h3>
            <p className="text-muted-foreground">
              יחס FEV1/FVC נמוך שאינו משתפר משמעותית לאחר מרחיב סימפונות. בצילום חזה: היפראינפלציה
              וסרעפות שטוחות ונמוכות. חומרה לפי FEV1 חזוי: מתון (&ge;80%), בינוני (50%–79%), חמור (30%–49%),
              חמור מאוד (&lt;30%).
            </p>
          </div>
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">מדד BODE</h3>
            <ul className="list-disc pr-4 text-muted-foreground space-y-0.5">
              <li><strong>B</strong>MI — מצב תזונתי</li>
              <li><strong>O</strong>bstruction — חסימה (FEV1%)</li>
              <li><strong>D</strong>yspnea — סולם mMRC</li>
              <li><strong>E</strong>xercise — מרחק הליכה ב-6 דקות</li>
            </ul>
          </div>
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">שאלון סינון קנדי (מעל גיל 40)</h3>
            <p className="text-muted-foreground">
              תשובה "כן" לאחת מ-5 השאלות (שיעול קבוע, ליחה קבועה, קוצר נשימה במטלות פשוטות, צפצופים
              במאמץ, הצטננויות ממושכות) מחייבת ביצוע ספירומטריה.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-3">סולם קוצר נשימה (mMRC)</h2>
          <ol className="space-y-2 text-sm">
            {MMRC_GRADES.map((m) => (
              <li key={m.grade} className="flex gap-3 rounded-lg bg-muted/50 p-2.5">
                <span className="font-bold text-primary shrink-0">דרגה {m.grade}</span>
                <span className="text-foreground">{m.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-1">מבדק CAT אינטראקטיבי (0–40)</h2>
          <p className="text-xs text-muted-foreground mb-3">דרגו כל סעיף מ-0 (ללא תסמין) עד 5 (חמור ביותר):</p>
          <div className="space-y-2.5">
            {CAT_ITEMS.map((item, idx) => (
              <div key={item.id} className="rounded-lg border border-border p-2.5">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>{item.low}</span>
                  <span>{item.high}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="range"
                    min={0}
                    max={5}
                    value={catScores[idx] ?? 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCatScores((prev) => prev.map((v, i) => (i === idx ? val : v)));
                    }}
                    aria-label={item.low}
                    className="w-full accent-primary"
                  />
                  <span className="w-6 text-center text-sm font-bold text-primary">{catScores[idx] ?? 0}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-secondary px-4 py-2.5 text-sm font-bold text-secondary-foreground">
            ציון CAT כולל: {totalCat} / 40 — {catSummary}
          </div>
        </section>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-2">גמילה מעישון (חיונית להאטת המחלה)</h2>
          <ul className="list-disc pr-5 space-y-1.5 text-sm text-foreground">
            <li>סדנת גמילה וקואוצ'ינג (ללא היפנוזה או דיקור); תחליפי ניקוטין (מדבקות/מסטיק).</li>
            <li><strong>Bupropion (וולבוטרין/זיבן):</strong> שבוע לפני הפסקת העישון — 150 מ"ג ליום ל-3 ימים ואז פעמיים ביום. ת"ל: אגיטציה, הפרעות שינה, כאב ראש, יובש בפה, טכיקרדיה.</li>
            <li><strong>Varenicline (ורנקלין):</strong> אגוניסט חלקי לקולטני ניקוטין — 0.5 מ"ג ליום ל-3 ימים, 0.5 מ"ג פעמיים ביום ל-3 ימים, ואז 1 מ"ג פעמיים ביום. ת"ל: בחילות, שינה טרופה, דיכאון, עצבנות.</li>
          </ul>
        </section>

        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-2">שיקום נשימתי וגורמים פרוגנוסטיים גרועים</h2>
          <p className="text-sm text-muted-foreground mb-2">
            <strong>שיקום נשימתי</strong> (קהילה/בית, 5 פעמים בשבוע ל-6–12 שבועות): אירובי והרמת משקולות,
            תמיכה פסיכולוגית, סדנת תזונה וחינוך למחלה — מפחית ימי אשפוז ותמותה.
          </p>
          <h3 className="font-bold text-sm mt-3 mb-1">גורמים פרוגנוסטיים גרועים:</h3>
          <ul className="list-disc pr-5 space-y-0.5 text-sm text-foreground">
            {COPD_POOR_PROGNOSIS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </div>
    </SiteLayout>
  );
}