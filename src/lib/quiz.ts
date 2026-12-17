import { z } from "zod";

import { timingSchema } from "./form-timing";
import { emailError, nameError } from "./validation";

export const BRAND = "Trading Cuántico";

export type QuizKey =
  | "age_range"
  | "employment"
  | "savings"
  | "starting_capital"
  | "experience"
  | "goal"
  | "start_when"
  | "risk_ack"
  | "decision_maker"
  | "funding_method"
  | "weekly_time";

export interface QuizOption {
  value: string;
  label: string;
  /** Picking this answer ends the evaluation: the visitor does not qualify. */
  rejects?: true;
}

export interface QuizQuestion {
  key: QuizKey;
  title: string;
  hint: string;
  options: QuizOption[];
}

export const MIN_DEPOSIT_USD = 250;

export const QUESTIONS: QuizQuestion[] = [
  {
    key: "age_range",
    title: "¿Cuántos años tienes?",
    hint: "Solo abrimos cuentas a personas mayores de edad.",
    options: [
      { value: "under_18", label: "Menos de 18", rejects: true },
      { value: "18_29", label: "18 a 29" },
      { value: "30_39", label: "30 a 39" },
      { value: "40_49", label: "40 a 49" },
      { value: "50_59", label: "50 a 59" },
      { value: "60_plus", label: "60 o más" },
    ],
  },
  {
    key: "employment",
    title: "¿De dónde vienen tus ingresos hoy?",
    hint: "Sin ingresos estables no hay cuenta. Así de simple.",
    options: [
      { value: "employed", label: "Tengo empleo fijo" },
      { value: "business", label: "Tengo negocio propio o soy independiente" },
      { value: "pension", label: "Estoy jubilado y recibo pensión" },
      { value: "none", label: "No tengo trabajo ni ingresos", rejects: true },
    ],
  },
  {
    key: "savings",
    title: "¿Cuánto tienes ahorrado hoy?",
    hint: "Dinero tuyo, disponible, que no es para la renta ni la comida.",
    options: [
      { value: "none", label: "No tengo ahorros", rejects: true },
      { value: "lt_20k", label: "Menos de $20,000 MXN" },
      { value: "20k_100k", label: "$20,000 a $100,000 MXN" },
      { value: "gt_100k", label: "Más de $100,000 MXN" },
    ],
  },
  {
    key: "starting_capital",
    title: "¿Puedes fondear tu cuenta con al menos $250 USD?",
    hint: "Es el depósito mínimo para abrir. Sin excepciones.",
    options: [
      { value: "no", label: "No, no puedo depositar $250 USD", rejects: true },
      { value: "250_500", label: "Sí, entre $250 y $500 USD" },
      { value: "500_1000", label: "Sí, entre $500 y $1,000 USD" },
      { value: "gt_1000", label: "Sí, más de $1,000 USD" },
    ],
  },
  {
    key: "experience",
    title: "¿Cuál es tu experiencia invirtiendo?",
    hint: "No hay respuesta mala. Nos dice desde dónde empezar contigo.",
    options: [
      { value: "none", label: "Ninguna, sería mi primera vez" },
      { value: "some", label: "He invertido un poco (CETES, fondos, cripto)" },
      { value: "active", label: "Ya opero en los mercados" },
    ],
  },
  {
    key: "goal",
    title: "¿Qué quieres lograr con tu dinero?",
    hint: "Elige lo que más pesa para ti hoy.",
    options: [
      { value: "extra_income", label: "Generar un ingreso adicional" },
      { value: "grow_savings", label: "Que mis ahorros dejen de perder valor" },
      { value: "retirement", label: "Construir patrimonio para mi retiro" },
      { value: "full_time", label: "Dedicarme al trading en serio" },
    ],
  },
  {
    key: "start_when",
    title: "¿Cuándo vas a abrir tu cuenta?",
    hint: "Los lugares se asignan a quien está listo para actuar.",
    options: [
      { value: "this_week", label: "Esta misma semana" },
      { value: "this_month", label: "Este mes" },
      { value: "researching", label: "Solo estoy investigando" },
    ],
  },
  {
    key: "risk_ack",
    title: "¿Entiendes que en el trading puedes ganar y también perder dinero?",
    hint: "Nadie serio te promete ganancias seguras. Nosotros tampoco.",
    options: [
      { value: "yes", label: "Sí, lo entiendo y quiero avanzar" },
      { value: "explain", label: "Quiero que un especialista me lo explique" },
    ],
  },
  {
    key: "decision_maker",
    title: "¿Quién decide qué se hace con tu dinero?",
    hint: "Hablamos solo con quien puede tomar la decisión.",
    options: [
      { value: "self", label: "Yo. No le pido permiso a nadie" },
      { value: "partner", label: "Lo decido junto con mi pareja" },
      { value: "other", label: "Depende de otra persona" },
    ],
  },
  {
    key: "funding_method",
    title: "¿Con qué vas a fondear tu cuenta?",
    hint: "Tu depósito sale de un medio de pago a tu nombre.",
    options: [
      { value: "card", label: "Tarjeta de débito o crédito a mi nombre" },
      { value: "spei", label: "Transferencia SPEI desde mi banco" },
      { value: "none", label: "Todavía no tengo cómo depositar" },
    ],
  },
  {
    key: "weekly_time",
    title: "¿Cuántas horas a la semana le vas a dedicar?",
    hint: "Tu especialista te guía, pero el que opera eres tú.",
    options: [
      { value: "lt_2", label: "Menos de 2 horas" },
      { value: "2_5", label: "De 2 a 5 horas" },
      { value: "gt_5", label: "Más de 5 horas" },
    ],
  },
];

/** True when this answer means the visitor does not qualify. */
export function isRejected(key: QuizKey, value: string): boolean {
  const q = QUESTIONS.find((item) => item.key === key);
  return q?.options.find((o) => o.value === value)?.rejects === true;
}

export function optionLabel(key: QuizKey, value: string): string {
  const q = QUESTIONS.find((item) => item.key === key);
  return q?.options.find((o) => o.value === value)?.label ?? value;
}

function allowed(key: QuizKey) {
  const values = (QUESTIONS.find((q) => q.key === key)?.options ?? [])
    .filter((o) => o.rejects !== true)
    .map((o) => o.value);
  return z.string().refine((v) => values.includes(v), { message: "Respuesta no válida" });
}

/** Mexican mobile/landline: 10 digits, optionally prefixed by 52 or 521. Returns +52XXXXXXXXXX or null. */
export function normalizeMxPhone(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 13 && digits.startsWith("521")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("52")) digits = digits.slice(2);
  if (digits.length !== 10 || digits.startsWith("0")) return null;
  return `+52${digits}`;
}

// Runs a shared check as a zod refinement, so the form and the server show the same message.
const checked = (clean: (v: string) => string, check: (v: string) => string | null) =>
  z
    .string()
    .transform(clean)
    .superRefine((v, ctx) => {
      const message = check(v);
      if (message) ctx.addIssue({ code: "custom", message });
    });
const cleanName = (v: string) => v.trim().replace(/\s+/g, " ");

const tracking = z.string().trim().max(200).nullable();

export const leadSchema = z.object({
  first_name: checked(cleanName, (v) => nameError(v, "nombre")),
  last_name: checked(cleanName, (v) => nameError(v, "apellido")),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((v) => normalizeMxPhone(v) !== null, "Escribe un teléfono de 10 dígitos"),
  email: checked((v) => v.trim().toLowerCase(), emailError),
  consent: z.literal(true, { message: "Necesitamos tu autorización para contactarte" }),
  age_range: allowed("age_range"),
  employment: allowed("employment"),
  savings: allowed("savings"),
  experience: allowed("experience"),
  goal: allowed("goal"),
  starting_capital: allowed("starting_capital"),
  start_when: allowed("start_when"),
  risk_ack: allowed("risk_ack"),
  decision_maker: allowed("decision_maker"),
  funding_method: allowed("funding_method"),
  weekly_time: allowed("weekly_time"),
  // Honeypot: hidden field real visitors never fill. Filled leads are flagged is_bot.
  trap: z.string().max(200),
  // Milliseconds from the quiz appearing to submit; very fast submits are flagged is_bot.
  fill_ms: z.number().int().min(0).optional(),
  // Page/field/click times, only for the leads log. Bad data is dropped, never rejects the lead.
  timing: timingSchema.optional().catch(undefined),
  utm_source: tracking,
  utm_medium: tracking,
  utm_campaign: tracking,
  utm_content: tracking,
  utm_term: tracking,
  click_id: tracking,
});

export type LeadInput = z.infer<typeof leadSchema>;

export type LeadTier = "hot" | "warm" | "cold";

type ScoreInput = Pick<
  LeadInput,
  | "experience"
  | "savings"
  | "starting_capital"
  | "start_when"
  | "risk_ack"
  | "decision_maker"
  | "funding_method"
>;

const DEPOSIT_POINTS: Record<string, number> = { "250_500": 1, "500_1000": 2, gt_1000: 3 };
const SAVINGS_POINTS: Record<string, number> = { lt_20k: 1, "20k_100k": 2, gt_100k: 3 };
const START_POINTS: Record<string, number> = { this_week: 3, this_month: 2, researching: 0 };

export const MAX_SCORE = 14;

/** Lead quality: deposit size, savings and urgency weigh most; deciding alone and a payment method ready add a point each. hot >= 10, warm >= 6, else cold. */
export function scoreLead(a: ScoreInput): { score: number; tier: LeadTier } {
  const score =
    (DEPOSIT_POINTS[a.starting_capital] ?? 0) +
    (SAVINGS_POINTS[a.savings] ?? 0) +
    (START_POINTS[a.start_when] ?? 0) +
    (a.experience === "none" ? 1 : 2) +
    (a.risk_ack === "yes" ? 1 : 0) +
    (a.decision_maker === "self" ? 1 : 0) +
    (a.funding_method === "none" ? 0 : 1);
  const tier: LeadTier = score >= 10 ? "hot" : score >= 6 ? "warm" : "cold";
  return { score, tier };
}
