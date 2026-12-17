import { useEffect, useState } from "react";

import { msUntilMexicoMidnight, splitClock } from "@/lib/deadline";

/** Live countdown to today's cutoff (midnight, Mexico City). Renders dashes until the browser takes over. */
export function Countdown({ compact = false }: { compact?: boolean }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(msUntilMexicoMidnight(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const clock = left === null ? { hours: "--", minutes: "--", seconds: "--" } : splitClock(left);

  if (compact) {
    return (
      <p className="text-sm font-bold text-foreground">
        Las solicitudes de hoy cierran en{" "}
        <span className="font-display text-lg tracking-wide text-destructive tabular-nums">
          {clock.hours}:{clock.minutes}:{clock.seconds}
        </span>
      </p>
    );
  }

  const cells = [
    { value: clock.hours, label: "Horas" },
    { value: clock.minutes, label: "Minutos" },
    { value: clock.seconds, label: "Segundos" },
  ];

  return (
    <div role="timer" aria-label="Tiempo restante para las solicitudes de hoy" className="flex gap-3">
      {cells.map((c) => (
        <div
          key={c.label}
          className="min-w-0 flex-1 rounded-lg border border-destructive/60 bg-card px-2 py-4 text-center sm:px-6"
        >
          <p
            data-testid={`timer-${c.label.toLowerCase()}`}
            className="font-display text-5xl leading-none text-foreground tabular-nums sm:text-7xl"
          >
            {c.value}
          </p>
          <p className="mt-2 font-mono text-xs font-bold tracking-widest text-muted-foreground uppercase">
            {c.label}
          </p>
        </div>
      ))}
    </div>
  );
}
