import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Phone } from "lucide-react";

import { BrandMark, RiskFooter } from "@/components/site-chrome";
import { BRAND } from "@/lib/quiz";

const TITLE = "Recibimos tu evaluación | Trading Cuántico";
const DESCRIPTION = "Un especialista de Trading Cuántico te contactará para abrir tu cuenta de trading.";

export const Route = createFileRoute("/gracias")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gracias,
});

function Gracias() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="mx-auto w-full max-w-3xl px-5 py-5">
        <BrandMark />
      </header>
      <main className="bg-hero flex-1 px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-lg border border-primary/50 bg-card p-8 text-center sm:p-12">
          <CheckCircle2 className="mx-auto size-16 text-primary" />
          <h1 className="mt-5 font-display text-4xl leading-none uppercase sm:text-5xl">
            Recibimos tu evaluación
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Un especialista de {BRAND} revisará tus respuestas y te contactará por
            teléfono o WhatsApp.
          </p>
          <div className="mt-8 rounded-md border border-border bg-background p-5 text-left">
            <p className="flex items-center gap-2 font-extrabold uppercase">
              <Phone className="size-5 text-primary" /> Para avanzar más rápido
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Contesta llamadas y WhatsApp de números que no conozcas.</li>
              <li>Ten claro con cuánto vas a fondear tu cuenta (mínimo $250 USD).</li>
            </ul>
          </div>
          <Link to="/" className="mt-8 inline-flex font-bold text-primary underline">
            Volver al inicio
          </Link>
        </div>
      </main>
      <RiskFooter />
    </div>
  );
}
