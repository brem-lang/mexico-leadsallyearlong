import { describe, expect, it } from "vitest";

import { msUntilMexicoMidnight, splitClock } from "@/lib/deadline";

describe("daily cutoff countdown", () => {
  it("counts down to midnight in Mexico City (UTC-6)", () => {
    // 21:33 UTC is 15:33 in Mexico City: 8h 27m left.
    const left = msUntilMexicoMidnight(Date.UTC(2026, 11, 16, 21, 33, 0));
    expect(splitClock(left)).toEqual({ hours: "08", minutes: "27", seconds: "00" });
  });

  it("starts a full new day right at Mexico City midnight", () => {
    const left = msUntilMexicoMidnight(Date.UTC(2026, 11, 17, 6, 0, 0));
    expect(splitClock(left)).toEqual({ hours: "24", minutes: "00", seconds: "00" });
  });
});
