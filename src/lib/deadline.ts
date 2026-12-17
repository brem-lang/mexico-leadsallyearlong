const DAY_MS = 24 * 60 * 60 * 1000;
/** Mexico City is UTC-6 all year (no daylight saving since 2022). */
const MX_OFFSET_MS = 6 * 60 * 60 * 1000;

/** Milliseconds left until midnight in Mexico City, when today's applications close. */
export function msUntilMexicoMidnight(nowMs: number): number {
  const sinceMidnight = (((nowMs - MX_OFFSET_MS) % DAY_MS) + DAY_MS) % DAY_MS;
  return DAY_MS - sinceMidnight;
}

export function splitClock(ms: number): { hours: string; minutes: string; seconds: string } {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    hours: pad(Math.floor(total / 3600)),
    minutes: pad(Math.floor((total % 3600) / 60)),
    seconds: pad(total % 60),
  };
}

/** New clients the team can take per day (stated by the owner). */
export const DAILY_PLACES = 33;
