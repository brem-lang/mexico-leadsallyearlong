import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Flame } from "lucide-react";
import { useEffect } from "react";

import { Countdown } from "@/components/countdown";
import { BrandMark, RiskFooter } from "@/components/site-chrome";
import { DAILY_PLACES } from "@/lib/deadline";
import { captureTracking } from "@/lib/tracking";

const TITLE = "Aviso: lugares limitados para abrir tu cuenta de trading | Trading Cuántico";
const DESCRIPTION =
  "Las solicitudes de hoy cierran a medianoche. Solo 33 lugares por día, solo para personas serias en México. Continúa y descubre si calificas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PUNCHES = [
  {
    lead: "El reloj no se detiene.",
    body: "A medianoche se cierran las solicitudes de hoy. Las que entran hoy se atienden primero.",
  },
  {
    lead: `Solo ${DAILY_PLACES} lugares por día.`,
    body: "Cada cuenta la atiende un especialista. Cuando se llenan, entras a la fila del día siguiente.",
  },
  {
    lead: "No aceptamos a cualquiera.",
    body: "Sin ingresos, sin ahorros o sin $250 USD para empezar, la respuesta es no.",
  },
];

function Index() {
  useEffect(() => {
    captureTracking();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24 sm:pb-0">
      <div className="flex items-center justify-center gap-2 bg-destructive px-4 py-2 text-center text-xs font-extrabold tracking-wide text-destructive-foreground uppercase sm:text-sm">
        <AlertTriangle className="size-4 shrink-0" />
        Aviso importante · Solo {DAILY_PLACES} lugares por día · Solo México
      </div>

      <header className="mx-auto w-full max-w-4xl px-5 py-5">
        <BrandMark />
      </header>

      <main className="bg-hero relative flex-1 px-5 pt-6 pb-16 sm:pt-10">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-widest text-primary uppercase">
            <Flame className="size-5" /> Lee esto antes de que cierre
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] uppercase sm:text-7xl lg:text-8xl">
            Mientras lo piensas, <span className="text-destructive">el tiempo se acaba.</span>{" "}
            <span className="text-glow text-primary">Y tu lugar también.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl">
            Los mercados se mueven a la velocidad de los datos. Estamos abriendo cuentas de trading
            de nueva generación en México para un grupo reducido de personas serias. No es para
            curiosos. No es para todos. Y <strong>no va a estar esperándote mañana.</strong>
          </p>

          <div className="mt-10">
            <p className="mb-3 text-sm font-extrabold tracking-wide text-destructive uppercase">
              Las solicitudes de hoy cierran en
            </p>
            <Countdown />
            <p className="mt-4 rounded-lg border border-primary/50 bg-card px-5 py-4 text-lg font-bold">
              Solo aceptamos <span className="text-primary">{DAILY_PLACES} personas por día</span>.
            </p>
          </div>

          <div className="mt-10">
            <Link
              to="/oportunidad"
              className="btn-cta w-full px-10 py-6 text-xl sm:w-auto sm:text-2xl"
            >
              Continuar
              <ArrowRight className="size-6" strokeWidth={3} />
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Un clic. Sin registro todavía. Primero ves de qué se trata.
            </p>
          </div>

          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {PUNCHES.map((p) => (
              <li key={p.lead} className="border-l-4 border-primary pl-5">
                <p className="font-display text-2xl leading-tight uppercase">{p.lead}</p>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-14 font-display text-3xl leading-tight uppercase sm:text-4xl">
            Dos tipos de personas leen esto: las que siguen de largo, y las que hacen clic.{" "}
            <span className="text-primary">¿Cuál eres tú?</span>
          </p>
          <div className="mt-6 hidden sm:block">
            <Link to="/oportunidad" className="btn-cta px-10 py-5 text-lg">
              Quiero mi lugar
              <ArrowRight className="size-5" strokeWidth={3} />
            </Link>
          </div>
        </div>
      </main>

      <RiskFooter />

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-sm sm:hidden">
        <Link to="/oportunidad" className="btn-cta w-full px-6 py-4 text-base">
          Continuar
          <ArrowRight className="size-5" strokeWidth={3} />
        </Link>
      </div>
    </div>
  );
}
