import { Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";

import { BRAND } from "@/lib/quiz";

export function BrandMark() {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground">
        <TrendingUp className="size-5" strokeWidth={3} />
      </span>
      <span className="font-display text-xl tracking-wide uppercase">{BRAND}</span>
    </Link>
  );
}

export function RiskFooter() {
  return (
    <footer className="border-t border-border bg-card/40 px-5 py-10 text-xs leading-relaxed text-muted-foreground">
      <div className="mx-auto max-w-5xl space-y-3">
        <p className="font-bold text-foreground uppercase">Advertencia de riesgo</p>
        <p>
          Operar en los mercados financieros implica un riesgo alto y puede provocar la pérdida
          parcial o total de tu capital. Los resultados pasados no garantizan resultados futuros.
          Invierte solo dinero que puedas permitirte perder. El contenido de este sitio es
          informativo y no constituye asesoría financiera personalizada.
        </p>
        <p>
          © {new Date().getFullYear()} {BRAND}. Servicio dirigido a personas mayores de 18 años
          residentes en México.
        </p>
      </div>
    </footer>
  );
}
