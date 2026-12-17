import { BRAND } from "./quiz";

/** Digits with country code (e.g. 5215512345678). Empty = the form opens no WhatsApp tab. */
const WHATSAPP_NUMBER = String(import.meta.env["VITE_WHATSAPP_NUMBER"] ?? "").replace(/\D/g, "");

const MESSAGE = `¡Hola! Acabo de registrarme en ${BRAND} y quiero abrir mi cuenta.`;

export const WHATSAPP_URL: string | null = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`
  : null;

/**
 * Opens a blank tab during the submit click, so the browser doesn't block it as a popup; it
 * gets WhatsApp once the lead is accepted. Null when blocked anyway (in-app browsers).
 */
export function openPlaceholderTab(): Window | null {
  let win: Window | null = null;
  try {
    win = window.open("", "_blank");
    if (!win) return null;
    // Not "noopener": that makes window.open return null, leaving nothing to navigate later.
    win.opener = null;
    win.document.title = "Abriendo WhatsApp…";
    win.document.body.textContent = "Abriendo WhatsApp…";
  } catch {
    // The tab still works without the message.
  }
  return win;
}
