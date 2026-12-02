import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, Stethoscope, X } from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "סקירה והשוואה" },
  { to: "/asthma", label: "אסטמה" },
  { to: "/copd", label: "COPD" },
  { to: "/treatments", label: "דרכי טיפול ותרופות" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 text-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <div className="font-bold leading-tight text-base">נשימה קלינית</div>
              <div className="text-xs text-muted-foreground">אתר הדרכה לסטודנטים — אסטמה ו-COPD</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="ניווט ראשי">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-secondary-foreground font-semibold" }}
                className="rounded-lg px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-border p-2 text-foreground"
            aria-label="תפריט ניווט"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden border-t border-border bg-card px-4 py-2 flex flex-col gap-1" aria-label="ניווט נייד">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-secondary-foreground font-semibold" }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>

      <footer className="border-t border-border bg-card py-5 text-center text-xs text-muted-foreground">
        מבוסס על הנחיות GINA ו-GOLD וחומר הלימוד הקליני לסטודנטים בנושא אסטמה ו-COPD.
      </footer>
    </div>
  );
}