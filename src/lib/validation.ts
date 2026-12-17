// Name and e-mail checks shared by the form and the server. They match or are stricter than
// the CRM's rules, so a lead that passes here is not rejected there for format reasons.

const NAME_RE = /^\p{L}[\p{L}\p{M}' .-]*$/u;

/** Error message for a first or last name, or null when it is fine. */
export function nameError(value: string, label: "nombre" | "apellido"): string | null {
  const Label = label === "nombre" ? "Nombre" : "Apellido";
  if (value.length < 2) return `Escribe tu ${label}`;
  if (value.length > 50) return `${Label} demasiado largo`;
  if (!NAME_RE.test(value)) return `${Label}: usa solo letras`;
  if (/(.)\1{3,}/iu.test(value)) return `${Label} no válido`;
  return null;
}

// Same pattern the CRM uses.
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const DISPOSABLE_ERROR = "Usa un correo personal (no aceptamos correos temporales)";
const DISPOSABLE = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "temp-mail.org",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
  "getnada.com",
  "throwawaymail.com",
  "maildrop.cc",
  "dispostable.com",
  "fakeinbox.com",
  "emailondeck.com",
  "mohmal.com",
]);

// Common typos → the intended domain.
const TYPOS = new Map([
  ["gmial.com", "gmail.com"],
  ["gmai.com", "gmail.com"],
  ["gmail.con", "gmail.com"],
  ["gmail.co", "gmail.com"],
  ["gmail.com.mx", "gmail.com"],
  ["gamil.com", "gmail.com"],
  ["gnail.com", "gmail.com"],
  ["gmaill.com", "gmail.com"],
  ["hotmal.com", "hotmail.com"],
  ["hotmial.com", "hotmail.com"],
  ["hotmail.con", "hotmail.com"],
  ["hotmai.com", "hotmail.com"],
  ["hotmail.co", "hotmail.com"],
  ["hotmil.com", "hotmail.com"],
  ["outlok.com", "outlook.com"],
  ["outlook.con", "outlook.com"],
  ["outllok.com", "outlook.com"],
  ["yahoo.con", "yahoo.com"],
  ["yaho.com", "yahoo.com"],
  ["yahoo.com.m", "yahoo.com.mx"],
  ["yaho.com.mx", "yahoo.com.mx"],
  ["icloud.con", "icloud.com"],
  ["iclod.com", "icloud.com"],
]);

/** Error message for a lower-case e-mail, or null when it is fine. */
export function emailError(value: string): string | null {
  if (!value) return "Escribe tu correo";
  if (value.length > 255 || !EMAIL_RE.test(value) || value.includes(".."))
    return "Correo no válido";
  const at = value.lastIndexOf("@");
  const domain = value.slice(at + 1);
  const fix = TYPOS.get(domain);
  if (fix) return `¿Quisiste decir ${value.slice(0, at)}@${fix}?`;
  return DISPOSABLE.has(domain) ? DISPOSABLE_ERROR : null;
}
