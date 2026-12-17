import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Globe,
  Headset,
  Target,
  TrendingDown,
  X,
} from "lucide-react";
import { useEffect } from "react";

import { Countdown } from "@/components/countdown";
import { BrandMark, RiskFooter } from "@/components/site-chrome";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND } from "@/lib/quiz";
import { captureTracking } from "@/lib/tracking";

const TITLE = "Solo para gente seria: abre tu cuenta de trading | Trading Cuántico";
const DESCRIPTION =
  "Lugares limitados, solo para personas serias. Responde la evaluación y descubre si calificas para abrir tu cuenta de trading en México con Trading Cuántico.";

export const Route = createFileRoute("/oportunidad")({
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
  component: Oportunidad,
});

const TRUTHS = [
  {
    icon: TrendingDown,
    title: "Ahorrar ya no alcanza",
    body: "Cada año los precios suben y el dinero guardado compra menos. Dejarlo quieto también es una decisión, y tiene costo.",
  },
  {
    icon: Clock,
    title: "“Luego lo veo” es el plan más caro",
    body: "El que espera el momento perfecto lleva años esperando. Los mercados abren todos los días, contigo o sin ti.",
  },
  {
    icon: Target,
    title: "Sin guía, la mayoría improvisa",
    body: "Abrir una cuenta sin saber qué haces es apostar. Por eso primero evaluamos tu perfil y después hablamos de dinero.",
  },
];

const TECH = [
  {
    icon: Cpu,
    title: "Plataforma de nueva generación",
    body: "Opera desde tu celular o tu computadora, con gráficas y órdenes en la misma pantalla.",
  },
  {
    icon: Activity,
    title: "Datos en tiempo real",
    body: "Precios en vivo para que decidas con información, no con corazonadas.",
  },
  {
    icon: Globe,
    title: "Mercados globales",
    body: "Divisas, oro, petróleo, índices y acciones desde una sola cuenta.",
  },
  {
    icon: Headset,
    title: "Especialista asignado",
    body: "Una persona real te guía en la apertura y en tus primeros pasos. Las decisiones son tuyas.",
  },
];

const MARKETS = ["USD/MXN", "EUR/USD", "ORO", "PETRÓLEO", "S&P 500", "NASDAQ", "BITCOIN"];

const STEPS = [
  {
    n: "01",
    title: "Responde el cuestionario",
    body: "11 preguntas directas sobre tus ingresos, tus ahorros y tu capital. Si no cumples, te lo decimos ahí mismo.",
  },
  {
    n: "02",
    title: "Te contacta un especialista",
    body: "Solo llamamos a quien pasa el filtro. Revisa tus respuestas contigo y te explica la cuenta, sin rodeos.",
  },
  {
    n: "03",
    title: "Abres y fondeas tu cuenta",
    body: "Te guiamos en la apertura y en tu primer depósito, desde $250 USD.",
  },
];

const REQUIREMENTS = [
  { big: "18+", label: "mayor de edad" },
  { big: "Ingresos", label: "empleo, negocio o pensión" },
  { big: "Ahorros", label: "dinero propio y disponible" },
  { big: "$250 USD", label: "depósito mínimo para abrir" },
];

const FOR_YOU = [
  "Tienes trabajo, negocio o un ingreso estable",
  "Tienes ahorros y quieres ponerlos a trabajar",
  "Puedes fondear tu cuenta con $250 USD o más",
  "Vas a contestar el teléfono y a tomar una decisión",
];

const NOT_FOR_YOU = [
  "No tienes trabajo ni ingresos",
  "No tienes ahorros o piensas usar el dinero de la renta",
  "No puedes depositar $250 USD",
  "Buscas dinero fácil o que alguien te garantice ganancias",
  "Solo tienes curiosidad y no vas a contestar",
];

const FAQ = [
  {
    q: "¿Me garantizan ganancias?",
    a: "No. Nadie honesto puede garantizarlas. En el trading puedes ganar y también perder dinero, y te lo decimos desde el primer minuto.",
  },
  {
    q: "¿Por qué no aceptan a todos?",
    a: "Porque cada cuenta la atiende un especialista y su tiempo es limitado. Lo dedicamos a personas con ingresos, ahorros y capacidad de fondear su cuenta. A los demás les decimos que no desde el principio.",
  },
  {
    q: "¿Cuánto necesito para empezar?",
    a: "El depósito mínimo para abrir tu cuenta es de $250 USD. Debe ser dinero que no necesites para tus gastos.",
  },
  {
    q: "¿Necesito experiencia?",
    a: "No es requisito. El cuestionario nos dice en qué nivel estás para que el especialista hable contigo en tus términos.",
  },
  {
    q: "¿Qué pasa después de responder?",
    a: "Un especialista te contacta por teléfono o WhatsApp para revisar tu perfil y explicarte cómo abrir tu cuenta.",
  },
  {
    q: "¿Responder me obliga a algo?",
    a: "No. Contestar el cuestionario no te compromete a abrir una cuenta ni a depositar.",
  },
];

function Cta({ label = "Quiero saber si califico" }: { label?: string }) {
  return (
    <Link to="/evaluacion" className="btn-cta w-full px-8 py-5 text-lg sm:w-auto">
      {label}
      <ArrowRight className="size-5" strokeWidth={3} />
    </Link>
  );
}

function Oportunidad() {
  useEffect(() => {
    captureTracking();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-0">
      <div className="bg-primary px-4 py-2 text-center text-xs font-extrabold tracking-wide text-primary-foreground uppercase sm:text-sm">
        Lugares limitados · Solo personas serias · Residentes en México
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <BrandMark />
        <Link
          to="/evaluacion"
          className="hidden rounded-md border border-primary px-4 py-2 text-sm font-bold text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
        >
          Empezar
        </Link>
      </header>

      <main>
        <section className="bg-hero relative overflow-hidden">
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 w-full text-primary opacity-25"
          >
            <path
              d="M0 360 L120 330 L200 345 L310 270 L400 300 L520 210 L610 240 L730 150 L820 185 L940 90 L1030 120 L1200 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              d="M0 360 L120 330 L200 345 L310 270 L400 300 L520 210 L610 240 L730 150 L820 185 L940 90 L1030 120 L1200 20 L1200 400 L0 400 Z"
              fill="currentColor"
              opacity="0.15"
            />
          </svg>

          <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-20 sm:pt-16 sm:pb-28">
            <h1 className="max-w-4xl font-display text-5xl leading-[0.95] uppercase sm:text-7xl lg:text-8xl">
              Esto no es para todos.{" "}
              <span className="text-glow text-primary">¿Tienes lo que se necesita?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Tu dinero parado en el banco pierde valor cada día. Abrimos cuentas de trading con{" "}
              {BRAND}, pero <strong className="text-foreground">solo a gente seria</strong>: con
              ingresos, con ahorros y lista para actuar. Los lugares son limitados y no los
              regalamos. Responde la evaluación y te decimos de frente si calificas o no.
            </p>
            <div className="mt-9 flex flex-col items-start gap-4">
              <Cta />
              <Countdown compact />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {["11 preguntas", "Respuesta inmediata", "Sin promesas falsas"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-primary" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-border px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl font-display text-4xl leading-none uppercase sm:text-5xl">
              Requisitos mínimos. <span className="text-destructive">Sin excepciones.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Si te falta uno solo, la evaluación te detiene. No perdemos tiempo con quien no puede
              o no quiere avanzar.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REQUIREMENTS.map((r) => (
                <li key={r.big} className="rounded-lg border border-primary/50 bg-card p-6">
                  <p className="font-display text-4xl text-primary uppercase">{r.big}</p>
                  <p className="mt-2 text-muted-foreground">{r.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-sm font-bold tracking-widest text-primary uppercase">
              // Lo que recibes
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl leading-none uppercase sm:text-5xl">
              Tecnología de trading de alto nivel.{" "}
              <span className="text-primary">En tus manos.</span>
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {MARKETS.map((m) => (
                <li
                  key={m}
                  className="rounded-md border border-primary/40 bg-card px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-primary"
                >
                  {m}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH.map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-lg border border-border bg-card p-6">
                  <Icon className="size-8 text-primary" />
                  <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{body}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              La tecnología te da información y velocidad. No elimina el riesgo: puedes ganar y
              también perder.
            </p>
          </div>
        </section>

        <section className="border-y border-border bg-card/40 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl font-display text-4xl leading-none uppercase sm:text-5xl">
              Tres verdades que nadie te dice sobre tu dinero
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {TRUTHS.map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-lg border border-border bg-card p-6">
                  <Icon className="size-8 text-primary" />
                  <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-4xl leading-none uppercase sm:text-5xl">
              Así funciona. Tres pasos, cero vueltas.
            </h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n} className="border-l-4 border-primary pl-5">
                  <span className="font-display text-5xl text-primary">{s.n}</span>
                  <h3 className="mt-2 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <Cta label="Empezar mi evaluación" />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card/40 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl font-display text-4xl leading-none uppercase sm:text-5xl">
              Elegimos con quién trabajamos.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <div className="rounded-lg border border-primary/50 bg-card p-6">
                <h3 className="text-lg font-extrabold text-primary uppercase">Sí es para ti si…</h3>
                <ul className="mt-4 space-y-3">
                  {FOR_YOU.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={3} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-destructive/50 bg-card p-6">
                <h3 className="text-lg font-extrabold text-destructive uppercase">
                  Ni lo intentes si…
                </h3>
                <ul className="mt-4 space-y-3">
                  {NOT_FOR_YOU.map((t) => (
                    <li key={t} className="flex gap-3">
                      <X className="mt-0.5 size-5 shrink-0 text-destructive" strokeWidth={3} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-4xl leading-none uppercase sm:text-5xl">
              Preguntas directas, respuestas directas
            </h2>
            <Accordion type="single" collapsible className="mt-8">
              {FAQ.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-lg font-bold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bg-hero border-t border-border px-5 py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">
              Los lugares son para quien <span className="text-primary">actúa</span>. No para
              quien lo piensa.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Once preguntas. Si calificas, te llamamos. Si no, te lo decimos de frente.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta />
            </div>
          </div>
        </section>
      </main>

      <RiskFooter />

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-sm sm:hidden">
        <Link to="/evaluacion" className="btn-cta w-full px-6 py-4 text-base">
          Empezar ahora
          <ArrowRight className="size-5" strokeWidth={3} />
        </Link>
      </div>
    </div>
  );
}
