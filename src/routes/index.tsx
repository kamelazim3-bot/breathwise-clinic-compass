import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { COMPARISON_ROWS } from "@/data/pulmonary-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "סקירה והשוואה — אסטמה, COPD ו-ACOS | נשימה קלינית" },
      { name: "description", content: "השוואה קלינית בין אסטמה ל-COPD, תסמונת החפיפה ACOS ומודולי לימוד לסטודנטים." },
      { property: "og:title", content: "סקירה והשוואה — אסטמה, COPD ו-ACOS | נשימה קלינית" },
      { property: "og:description", content: "השוואה קלינית בין אסטמה ל-COPD ותסמונת החפיפה ACOS לסטודנטים." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="mb-10">
        <span className="clinical-badge mb-3">מדריך לימוד קליני לסטודנטים</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          אסטמה, COPD ודרכי הטיפול
        </h1>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          שתי מחלות נשימה חסימתיות מרכזיות, בעלות חשיבות מיוחדת בקשישים, המאופיינות בחסימת זרימת האוויר
          בנשיפה במבחני תפקודי ריאות. ברוב המקרים ניתן להבחין ביניהן באמצעות הערכה קלינית וספירומטריה.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Link to="/asthma" className="clinical-card group transition-colors hover:border-primary">
            <h2 className="text-lg font-bold text-foreground">מודול אסטמה</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              פתופיזיולוגיה, אבחנה בספירומטריה ומבחן מתכולין, בודק שליטה GINA ושלבי טיפול 1–5.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              למודול אסטמה <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>

          <Link to="/copd" className="clinical-card group transition-colors hover:border-primary">
            <h2 className="text-lg font-bold text-foreground">מודול COPD</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              ברונכיטיס כרונית ואמפיזמה, מחשבון CAT, סולם mMRC, מדד BODE, גמילה מעישון ושיקום נשימתי.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              למודול COPD <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>

          <Link to="/treatments" className="clinical-card group transition-colors hover:border-primary">
            <h2 className="text-lg font-bold text-foreground">דרכי טיפול ותרופות</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              ריכוז משאפים, מרחיבי סימפונות, סטרואידים בשאיפה, טיפולים ביולוגיים ותופעות לוואי.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              למדריך התרופות <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mb-10">
        <div className="clinical-alert flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-warning" />
          <div>
            <h2 className="font-bold text-base">תסמונת חפיפה — ACOS (Asthma-COPD Overlap Syndrome)</h2>
            <p className="mt-1 text-sm">
              קיימת תסמונת חופפת בין אסטמה ל-COPD. למטופלים עם ACOS יש נטל מחלה משמעותי יותר והם חווים
              יותר החמרות חסימתיות. בגיל המבוגר נפוץ גם בלבול באבחנה בין אסטמה, COPD ואי ספיקת לב, בין היתר
              בשל שימוש מועט מדי בספירומטריה לאישוש האבחנה.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">השוואה קלינית: אסטמה מול COPD</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-right text-sm">
            <thead className="bg-muted text-foreground">
              <tr>
                <th className="px-4 py-3 font-bold">מאפיין קליני</th>
                <th className="px-4 py-3 font-bold">אסטמה (Asthma)</th>
                <th className="px-4 py-3 font-bold">COPD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-muted/40">
                  <td className="px-4 py-3 font-semibold text-foreground whitespace-nowrap">{row.feature}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.asthma}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.copd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          מקור: Global Initiative for Asthma (GINA) ו-Global Initiative for Chronic Obstructive Lung Disease (GOLD).
        </p>
      </section>
    </SiteLayout>
  );
}
