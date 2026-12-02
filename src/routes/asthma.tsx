import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ASTHMA_STEPS, ASTHMA_TYPES, GINA_CONTROL_QUESTIONS } from "@/data/pulmonary-data";

export const Route = createFileRoute("/asthma")({
  head: () => ({
    meta: [
      { title: "אסטמה — פתופיזיולוגיה, אבחנה וטיפול | נשימה קלינית" },
      { name: "description", content: "מדריך לסטודנטים על אסטמה: סוגים, פתופיזיולוגיה, ספירומטריה, הערכת שליטה GINA ושלבי טיפול." },
      { property: "og:title", content: "אסטמה — פתופיזיולוגיה, אבחנה וטיפול | נשימה קלינית" },
      { property: "og:description", content: "מדריך לסטודנטים על אסטמה: אבחנה, הערכת שליטה ושלבי טיפול." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AsthmaPage,
});

function AsthmaPage() {
  const [answers, setAnswers] = useState<boolean[]>([false, false, false, false]);
  const yesCount = answers.filter(Boolean).length;

  const controlLevel =
    yesCount === 0
      ? { label: "שליטה טובה (Well controlled)", tone: "bg-success-surface text-success" }
      : yesCount <= 2
        ? { label: "שליטה חלקית (Partially controlled)", tone: "bg-warning-surface text-warning-foreground" }
        : { label: "שליטה ירודה (Poorly controlled)", tone: "bg-destructive/10 text-destructive" };

  return (
    <SiteLayout>
      <header className="mb-8">
        <span className="clinical-badge mb-2">מודול 1</span>
        <h1 className="text-3xl font-extrabold text-foreground">אסטמה (Asthma)</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          מחלת ריאות כרונית הטרוגנית המתאפיינת בדלקת קבועה בדרכי האוויר, צפצופים, נוקשות בית חזה, קוצר
          נשימה ושיעול המשתנים במועד הופעתם ובעוצמתם, עם חסימה בזרימת האוויר בנשיפה.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-3">אפידמיולוגיה וסוגי אסטמה</h2>
          <p className="text-sm text-muted-foreground mb-3">
            כ-300 מיליון חולים בעולם. בקשישים שיעור האבחון הוא 4%–11% (שכיח יותר בנשים), עם יותר אשפוזים
            ועלויות. <strong>שיעורי התמותה מאסטמה מעל גיל 65 גבוהים פי 4</strong> מאשר מתחת לגיל 65, בין היתר
            בשל מחלות רקע מרובות ובלבול באבחנה.
          </p>
          <ul className="list-disc pr-5 space-y-1 text-sm text-foreground">
            {ASTHMA_TYPES.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="clinical-card">
          <h2 className="text-xl font-bold mb-3">פתופיזיולוגיה</h2>
          <p className="text-sm text-muted-foreground mb-2">
            שילוב גורמים גנטיים וסביבתיים (אלרגנים, עישון, זיהומים בדרכי אוויר תחתונות, זיהום אוויר, חשיפה
            תעסוקתית ותזונה).
          </p>
          <ul className="list-disc pr-5 space-y-1.5 text-sm text-foreground">
            <li><strong>תאי דלקת:</strong> תאי מאסט, אאוזינופילים, תאי T לימפוציטים ומקרופאג'ים (נויטרופילים במעשנים או הופעה מאוחרת).</li>
            <li><strong>מתווכי דלקת:</strong> ציטוקינים (IL-4, IL-5, IL-13), לויקוטריאנים, כמוקינים, היסטמין ו-NO.</li>
            <li><strong>שינוי מבני:</strong> התכווצות והיפרטרופיה של שריר חלק, בצקת והפרשת ריר מוגברת.</li>
            <li><strong>תגובתיות יתר (BHR):</strong> התכווצות הסימפונות בתגובה לגירויים שונים.</li>
          </ul>
        </section>
      </div>

      <section className="clinical-card mb-8">
        <h2 className="text-xl font-bold mb-3">אבחנה ותפקודי ריאות</h2>
        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">ספירומטריה (FEV1/FVC)</h3>
            <p className="text-muted-foreground">
              יחס FEV1/FVC מתחת ל-70% מרמז על חסימה (בקשישים 20% תקינים יורדים מתחת ל-70%). אבחנת אסטמה
              מאוששת כאשר יש <strong>שיפור של מעל 12%</strong> לאחר מתן מרחיב סימפונות.
            </p>
          </div>
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">מבחן תגר (Methacholine)</h3>
            <p className="text-muted-foreground">
              ירידה של <strong>מעל 20% ב-FEV1</strong> לעומת הבסיס מצביעה על תגובתיות יתר. שכיח יותר בקשישים;
              מבחן שלילי ללא נוגדי דלקת שולל אסטמה.
            </p>
          </div>
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="font-bold mb-1">בדיקה פיזיקלית והתקף חריף</h3>
            <p className="text-muted-foreground">
              צפצופים בהאזנה, נשיפה מוארכת, בית חזה חביתי והחמרה לילית. בהתקף: טכיפניה, טכיקרדיה, כיחלון,
              הזעה, שימוש בשרירי עזר ושינוי במצב ההכרה.
            </p>
          </div>
        </div>
      </section>

      <section className="clinical-card mb-8">
        <h2 className="text-xl font-bold mb-2">בודק אינטראקטיבי: הערכת שליטה בתסמינים (GINA)</h2>
        <p className="text-sm text-muted-foreground mb-4">
          סמנו את התשובות עבור המטופל ב-4 השבועות האחרונים כדי לתרגל סיווג רמת שליטה:
        </p>
        <div className="space-y-2.5">
          {GINA_CONTROL_QUESTIONS.map((q, idx) => (
            <label key={q} className="flex items-start gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/40">
              <input
                type="checkbox"
                checked={answers[idx] ?? false}
                onChange={(e) =>
                  setAnswers((prev) => prev.map((val, i) => (i === idx ? e.target.checked : val)))
                }
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span className="text-sm text-foreground">{q}</span>
            </label>
          ))}
        </div>
        <div className={`mt-4 rounded-lg px-4 py-3 text-sm font-bold ${controlLevel.tone}`}>
          תוצאה ({yesCount} מתוך 4 תשובות חיוביות): {controlLevel.label}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">ניהול הטיפול התרופתי בשלבים (GINA Steps 1–5)</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-right text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 font-bold">שלב</th>
                <th className="px-4 py-3 font-bold">טיפול בקר מועדף (Preferred Controller)</th>
                <th className="px-4 py-3 font-bold">אפשרויות נוספות</th>
                <th className="px-4 py-3 font-bold">טיפול להקלה (Reliever)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ASTHMA_STEPS.map((s) => (
                <tr key={s.step}>
                  <td className="px-4 py-3 font-bold whitespace-nowrap">{s.step}</td>
                  <td className="px-4 py-3">{s.preferred}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.other}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.reliever}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          שליטה למשך 3 חודשים מאפשרת שקילת ירידה במינון (Step down) — אין להפסיק ICS לחלוטין. לפני העלאת
          שלב יש לבדוק אבחנה, טכניקת משאף והיענות.
        </p>
      </section>

      <section className="clinical-alert">
        <h2 className="font-bold text-base mb-1.5">סוגיות מיוחדות בטיפול באסטמה בקשישים</h2>
        <ul className="list-disc pr-5 space-y-1 text-sm">
          <li>התנגשות בין חסמי ביתא סיסטמיים (באי ספיקת לב) לבין ביתא-אגוניסטים בשאיפה.</li>
          <li>קושי בקואורדינציית יד-פה ושבריריות — מומלץ שימוש בספייסר (ארוצ'מבר) עם משאף MDI.</li>
          <li>העדפת משאף משולב ICS/LABA במשאף אחד להגברת היענות ומניעת מתן LABA לבד (מגביר תמותה).</li>
          <li>ירידה קוגניטיבית עלולה לפגוע בזיהוי תסמינים ובהיענות לתוכנית טיפול כתובה.</li>
        </ul>
      </section>
    </SiteLayout>
  );
}