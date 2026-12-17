import { describe, expect, it } from "vitest";

import { isRejected, leadSchema, normalizeMxPhone, scoreLead } from "@/lib/quiz";

describe("lead quality score", () => {
  it("rates a visitor with a large deposit who starts this week as hot", () => {
    expect(
      scoreLead({
        experience: "some",
        savings: "20k_100k",
        starting_capital: "gt_1000",
        start_when: "this_week",
        risk_ack: "yes",
        decision_maker: "self",
        funding_method: "card",
      }),
    ).toEqual({ score: 13, tier: "hot" });
  });

  it("rates a minimum-deposit visitor who is only researching as cold", () => {
    expect(
      scoreLead({
        experience: "none",
        savings: "lt_20k",
        starting_capital: "250_500",
        start_when: "researching",
        risk_ack: "explain",
        decision_maker: "other",
        funding_method: "none",
      }),
    ).toEqual({ score: 3, tier: "cold" });
  });

  it("gives a point for deciding alone and a point for having a payment method ready", () => {
    const base = {
      experience: "none",
      savings: "lt_20k",
      starting_capital: "250_500",
      start_when: "this_month",
      risk_ack: "yes",
    };
    const without = scoreLead({ ...base, decision_maker: "partner", funding_method: "none" });
    const withBoth = scoreLead({ ...base, decision_maker: "self", funding_method: "spei" });
    expect(without).toEqual({ score: 6, tier: "warm" });
    expect(withBoth.score).toBe(8);
  });
});

describe("who is turned away", () => {
  it("lets visitors under 30 continue, but not minors", () => {
    expect(isRejected("age_range", "18_29")).toBe(false);
    expect(leadSchema.shape.age_range.safeParse("18_29").success).toBe(true);
    expect(isRejected("age_range", "under_18")).toBe(true);
  });

  it("stops visitors with no work", () => {
    expect(isRejected("employment", "none")).toBe(true);
    expect(leadSchema.shape.employment.safeParse("none").success).toBe(false);
  });

  it("stops visitors with no savings", () => {
    expect(isRejected("savings", "none")).toBe(true);
    expect(leadSchema.shape.savings.safeParse("none").success).toBe(false);
  });

  it("stops visitors who cannot deposit $250", () => {
    expect(isRejected("starting_capital", "no")).toBe(true);
    expect(isRejected("starting_capital", "250_500")).toBe(false);
    expect(leadSchema.shape.starting_capital.safeParse("no").success).toBe(false);
  });
});

describe("lead form rules", () => {
  it("accepts 10-digit Mexican numbers with or without the country code", () => {
    expect(normalizeMxPhone("55 1234 5678")).toBe("+525512345678");
    expect(normalizeMxPhone("+52 1 55 1234 5678")).toBe("+525512345678");
    expect(normalizeMxPhone("12345")).toBeNull();
  });
});
