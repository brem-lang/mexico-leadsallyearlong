import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Ban, CheckCircle2, Lock, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { BrandMark, RiskFooter } from "@/components/site-chrome";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createFormTimer } from "@/lib/form-timing";
import { trackLead } from "@/lib/meta-pixel";
import { goTo } from "@/lib/navigate";
import { BRAND, isRejected, leadSchema, QUESTIONS, type LeadInput, type QuizKey } from "@/lib/quiz";
import { submitLead } from "@/lib/submit-lead";
import { captureTracking, readTracking } from "@/lib/tracking";
import { openPlaceholderTab, WHATSAPP_URL } from "@/lib/whatsapp";

const TITLE = "Evaluación de perfil — Cuenta de trading | Trading Cuántico";
const DESCRIPTION =
  "Lugares limitados. Responde la evaluación y descubre si calificas para abrir tu cuenta de trading en México con Trading Cuántico.";

export const Route = createFileRoute("/evaluacion")({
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
  component: Evaluacion,
});

/** How long the success message shows before this tab goes to the autologin URL. */
export const AUTOLOGIN_DELAY_MS = 1500;

type ContactField = "first_name" | "last_name" | "email" | "phone";

type Answers = Partial<Record<QuizKey, string>>;

export function Evaluacion() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [rejected, setRejected] = useState(false);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    trap: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Accepted lead that has somewhere to go: the account, or WhatsApp when its tab was blocked.
  const [done, setDone] = useState<{ accountUrl?: string | undefined; whatsapp: boolean }>();
  const shownAt = useRef(0);
  const timer = useRef<ReturnType<typeof createFormTimer> | null>(null);
  const timed = () => (timer.current ??= createFormTimer());

  useEffect(() => {
    shownAt.current = Date.now();
    timed().formLoaded();
    captureTracking();
    window.sessionStorage.removeItem("cn_rejected"); // clears the block older visits stored
  }, []);

  const mutation = useMutation({
    mutationFn: ({ lead }: { lead: LeadInput; tab: Window | null }) => submitLead(lead),
    onSuccess: (result, { lead, tab }) => {
      if (!result.ok) {
        tab?.close();
        setErrors({ [result.field ?? "form"]: result.error });
        return;
      }
      // Honeypot leads reach the CRM flagged as bots; don't count them for Meta.
      if (!lead.trap) trackLead();
      const tabOpen = tab !== null && !tab.closed;
      if (tabOpen && WHATSAPP_URL) tab.location.replace(WHATSAPP_URL);
      const accountUrl = result.autologinUrl;
      // Tab blocked: stay here with both buttons, since redirecting would lose the chat.
      const whatsapp = WHATSAPP_URL !== null && !tabOpen;
      if (!accountUrl && !whatsapp) {
        void navigate({ to: "/gracias" });
        return;
      }
      setDone({ accountUrl, whatsapp });
      if (accountUrl && !whatsapp) setTimeout(() => goTo(accountUrl), AUTOLOGIN_DELAY_MS);
    },
  });

  const total = QUESTIONS.length;
  const question = QUESTIONS[step];
  const progress = Math.round((Math.min(step, total) / (total + 1)) * 100);

  function choose(key: QuizKey, value: string) {
    if (isRejected(key, value)) {
      setRejected(true);
      return;
    }
    timed().input(key);
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((s) => s + 1);
  }

  function retry() {
    setAnswers({});
    setStep(0);
    setRejected(false);
  }

  const timing = (key: ContactField) => ({
    onFocus: () => timed().focus(key),
    onBlur: () => timed().blur(key),
  });

  function updateContact(key: ContactField, value: string) {
    timed().input(key);
    update({ [key]: value });
  }

  function update(patch: Partial<typeof form>) {
    setForm((prev) => ({ ...prev, ...patch }));
    setErrors({});
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = leadSchema.safeParse({
      ...answers,
      ...form,
      consent,
      ...readTracking(),
      fill_ms: shownAt.current ? Math.max(0, Date.now() - shownAt.current) : undefined,
      timing: timed().submitClick(),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    // Must open during the click, or the browser blocks it.
    const tab = WHATSAPP_URL ? openPlaceholderTab() : null;
    mutation.mutate({ lead: parsed.data, tab });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-5">
        <BrandMark />
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-3.5" /> Tus datos son confidenciales
        </span>
      </header>

      <main className="bg-hero relative flex-1 px-5 pt-4 pb-16">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-2xl">
          {done ? (
            <div className="rounded-lg border border-primary/50 bg-card p-8 text-center sm:p-12">
              <CheckCircle2 className="mx-auto size-14 text-primary" />
              <h1 className="mt-5 font-display text-4xl leading-none uppercase sm:text-5xl">
                ¡Listo, {form.first_name.trim()}!
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                Recibimos tus datos. Un especialista te contactará por teléfono o WhatsApp.
              </p>
              {done.whatsapp && WHATSAPP_URL ? (
                <div className="mt-8 grid gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cta px-8 py-4 text-base"
                  >
                    <MessageCircle className="size-5" /> Hablar por WhatsApp
                  </a>
                  {done.accountUrl && (
                    <a
                      href={done.accountUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-primary underline"
                    >
                      Entrar a mi cuenta
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-6 font-bold">Te estamos llevando a tu cuenta…</p>
              )}
            </div>
          ) : rejected ? (
            <div className="rounded-lg border border-destructive/60 bg-card p-8 text-center sm:p-12">
              <Ban className="mx-auto size-14 text-destructive" />
              <h1 className="mt-5 font-display text-4xl leading-none uppercase sm:text-5xl">
                Lo sentimos. <span className="text-destructive">No calificas.</span>
              </h1>
              <p className="mt-5 text-lg">
                Los lugares son limitados y están reservados para personas serias: con ingresos, con
                ahorros y con capacidad de fondear su cuenta.
              </p>
              <p className="mt-3 text-muted-foreground">
                No vamos a hacerte perder tu tiempo ni a perder el nuestro. Si te equivocaste en una
                respuesta, puedes volver a intentarlo.
              </p>
              <button type="button" onClick={retry} className="btn-cta mt-8 px-8 py-4 text-base">
                Volver a intentar
              </button>
              <div>
                <Link to="/" className="mt-5 inline-flex text-sm text-muted-foreground underline">
                  Volver al inicio
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-bold tracking-wide text-muted-foreground uppercase">
                  <span data-testid="step-label">
                    {question ? `Pregunta ${step + 1} de ${total}` : "Último paso"}
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
                {question ? (
                  <div key={question.key}>
                    <h1 className="font-display text-3xl leading-tight uppercase sm:text-4xl">
                      {question.title}
                    </h1>
                    <p className="mt-2 text-muted-foreground">{question.hint}</p>
                    <div className="mt-6 grid gap-3">
                      {question.options.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => choose(question.key, o.value)}
                          className={`flex items-center justify-between gap-3 rounded-md border px-5 py-4 text-left text-base font-semibold transition-colors hover:border-primary hover:bg-accent ${
                            answers[question.key] === o.value
                              ? "border-primary bg-accent"
                              : "border-input bg-background"
                          }`}
                        >
                          {o.label}
                          <ArrowRight className="size-4 shrink-0 text-primary" strokeWidth={3} />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <h1 className="font-display text-3xl leading-tight uppercase sm:text-4xl">
                      Calificas. <span className="text-primary">Asegura tu lugar.</span>
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                      Pasaste el filtro. Deja tus datos reales: un especialista te llama para abrir
                      tu cuenta. Si el número no es tuyo o no contestas, el lugar se libera.
                    </p>

                    <div className="mt-6 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="first_name">Nombre</Label>
                          <Input
                            id="first_name"
                            autoComplete="given-name"
                            maxLength={50}
                            className="mt-1.5 h-12 text-base"
                            value={form.first_name}
                            {...timing("first_name")}
                            onChange={(e) => updateContact("first_name", e.target.value)}
                          />
                          {errors["first_name"] && (
                            <p className="mt-1 text-sm text-destructive">{errors["first_name"]}</p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="last_name">Apellido</Label>
                          <Input
                            id="last_name"
                            autoComplete="family-name"
                            maxLength={50}
                            className="mt-1.5 h-12 text-base"
                            value={form.last_name}
                            {...timing("last_name")}
                            onChange={(e) => updateContact("last_name", e.target.value)}
                          />
                          {errors["last_name"] && (
                            <p className="mt-1 text-sm text-destructive">{errors["last_name"]}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                          id="email"
                          type="email"
                          autoComplete="email"
                          maxLength={255}
                          className="mt-1.5 h-12 text-base"
                          value={form.email}
                          {...timing("email")}
                          onChange={(e) => updateContact("email", e.target.value)}
                        />
                        {errors["email"] && (
                          <p className="mt-1 text-sm text-destructive">{errors["email"]}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono / WhatsApp</Label>
                        <div className="mt-1.5 flex gap-2">
                          <span className="grid h-12 place-items-center rounded-md border border-input bg-muted px-3 text-base font-bold">
                            +52
                          </span>
                          <Input
                            id="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel-national"
                            placeholder="10 dígitos"
                            maxLength={20}
                            className="h-12 text-base"
                            value={form.phone}
                            {...timing("phone")}
                            onChange={(e) => updateContact("phone", e.target.value)}
                          />
                        </div>
                        {errors["phone"] && (
                          <p className="mt-1 text-sm text-destructive">{errors["phone"]}</p>
                        )}
                      </div>

                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="company">Empresa</label>
                        <input
                          id="company"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.trap}
                          onChange={(e) => update({ trap: e.target.value })}
                        />
                      </div>

                      <div>
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="consent"
                            checked={consent}
                            onCheckedChange={(v) => {
                              timed().input("consent");
                              setConsent(v === true);
                              setErrors({});
                            }}
                            className="mt-1"
                          />
                          <Label htmlFor="consent" className="text-sm leading-snug font-normal">
                            Soy mayor de 18 años y autorizo a {BRAND} a contactarme por teléfono,
                            WhatsApp o correo sobre la apertura de mi cuenta. Entiendo que el
                            trading implica riesgo de pérdida.
                          </Label>
                        </div>
                        {errors["consent"] && (
                          <p className="mt-1 text-sm text-destructive">{errors["consent"]}</p>
                        )}
                      </div>
                    </div>

                    {errors["form"] && (
                      <p role="alert" className="mt-4 text-sm text-destructive">
                        {errors["form"]}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending || mutation.data?.ok === true}
                      className="btn-cta mt-6 w-full px-8 py-5 text-lg"
                    >
                      {mutation.isPending ? "Enviando…" : "Quiero abrir mi cuenta"}
                    </button>
                  </form>
                )}
              </div>

              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="size-4" /> Pregunta anterior
                </button>
              )}
            </>
          )}
        </div>
      </main>

      <RiskFooter />
    </div>
  );
}
