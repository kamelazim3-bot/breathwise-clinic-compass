import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { TREATMENTS, type TreatmentItem } from "@/data/pulmonary-data";

export const Route = createFileRoute("/treatments")({
  head: () => ({
    meta: [
      { title: "דרכי טיפול ותרופות — אסטמה ו-COPD | נשימה קלינית" },
      { name: "description", content: "מדריך מרוכז למשאפים, מרחיבי סימפונות, סטרואידים בשאיפה, תרופות ביולוגיות ותופעות לוואי." },
      { property: "og:title", content: "דרכי טיפול ותרופות — אסטמה ו-COPD | נשימה קלינית" },
      { property: "og:description", content: "מדריך תרופות, משאפים ותופעות לוואי באסטמה ו-COPD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TreatmentsPage,
});

type Filter = "all" | "asthma" | "copd";

const INDICATION_LABEL: Record<TreatmentItem["indication"], string> = {
  asthma: "אסטמה",
  copd: "COPD",
  both: "אסטמה ו-COPD",
};

function TreatmentsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = TREATMENTS.filter((item) => {
    if (filter === "all") return true;
    return item.indication === filter || item.indication === "both";
  });

  return (
    <SiteLayout>
      <header className="mb-6">
        <span className="clinical-badge mb-2">מדריך פרמקולוגי</span>
        <h1 className="text-3xl font-extrabold text-foreground">דרכי טיפול, משאפים ותופעות לוואי</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          ריכוז קבוצות התרופות העיקריות לאסטמה ול-COPD, אופן המתן (משאף MDI עם ספייסר, משאפי אבקה יבשה,
          מכשירי אינהלציה) ואזהרות קליניות חשובות.
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="סינון תרופות לפי מחלה">
        {(
          [
            { id: "all", label: "כל הטיפולים" },
            { id: "asthma", label: "טיפולים לאסטמה" },
            { id: "copd", label: "טיפולים ל-COPD" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              filter === tab.id
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((t) => (
          <article key={t.name} className="clinical-card flex flex-col justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-primary">{t.group}</span>
                <span className="clinical-badge">{INDICATION_LABEL[t.indication]}</span>
              </div>
              <h2 className="text-lg font-bold text-foreground">{t.name}</h2>
              <p className="mt-1 text-xs font-medium text-muted-foreground">דוגמאות: {t.examples}</p>
              <p className="mt-2 text-sm text-foreground">{t.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">תופעות לוואי:</strong> {t.sideEffects}
              </p>
            </div>

            {t.warning && (
              <div className="clinical-alert flex items-start gap-2 text-xs font-semibold">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-warning" />
                <span>{t.warning}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </SiteLayout>
  );
}