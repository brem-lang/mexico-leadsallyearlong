const KEY = "cn_tracking";

export interface Tracking {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
  click_id: string | null;
}

const EMPTY: Tracking = {
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
  utm_content: null,
  utm_term: null,
  click_id: null,
};

/** Browser only: remembers the ad tags of the first page the visitor landed on. */
export function captureTracking(): void {
  const p = new URLSearchParams(window.location.search);
  const clip = (name: string) => p.get(name)?.slice(0, 200) ?? null;
  const found: Tracking = {
    utm_source: clip("utm_source"),
    utm_medium: clip("utm_medium"),
    utm_campaign: clip("utm_campaign"),
    utm_content: clip("utm_content"),
    utm_term: clip("utm_term"),
    click_id: clip("click_id") ?? clip("clickid"),
  };
  if (Object.values(found).some((v) => v !== null)) {
    window.sessionStorage.setItem(KEY, JSON.stringify(found));
  }
}

export function readTracking(): Tracking {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Tracking>) } : EMPTY;
  } catch {
    return EMPTY;
  }
}
