import type { LeadInput } from "./quiz";

const GENERIC_ERROR = "No pudimos guardar tus datos. Inténtalo de nuevo en unos minutos.";

export type SubmitResult =
  | { ok: true; autologinUrl?: string | undefined }
  | { ok: false; error: string; field?: string | undefined };

/** Only follow absolute https URLs, so a bad response can't run `javascript:` etc. */
function safeUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Sends a lead to our own server (lead-proxy.server.ts), which adds the visitor IP and the
 * CRM API key and forwards it. Never throws.
 */
export async function submitLead(lead: LeadInput): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/submit-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(20_000),
    });
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok && body["success"] === true) {
      return { ok: true, autologinUrl: safeUrl(body["autologin_url"]) };
    }
    console.error("lead submit failed", res.status);
    return {
      ok: false,
      error: typeof body["error"] === "string" ? body["error"] : GENERIC_ERROR,
      field: typeof body["field"] === "string" ? body["field"] : undefined,
    };
  } catch (err) {
    console.error("lead submit failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}
