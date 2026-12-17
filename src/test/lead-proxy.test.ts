import { beforeEach, describe, expect, it, vi } from "vitest";

import { handleSubmitLead, LEAD_RATE_RULE, type CrmConfig } from "@/lib/lead-proxy.server";
import { resetRateLimit } from "@/lib/rate-limit";

const lead = {
  first_name: " José ",
  last_name: "García",
  email: "Jose@Gmail.com",
  phone: "55 1234 5678",
  consent: true,
  age_range: "30_39",
  employment: "employed",
  savings: "gt_100k",
  starting_capital: "gt_1000",
  experience: "active",
  goal: "full_time",
  start_when: "this_week",
  risk_ack: "yes",
  decision_maker: "self",
  funding_method: "spei",
  weekly_time: "gt_5",
  trap: "",
  fill_ms: 45_000,
  utm_source: "meta",
  utm_medium: null,
  utm_campaign: "mx-1",
  utm_content: null,
  utm_term: null,
  click_id: "abc_123",
};

const config: CrmConfig = {
  endpoint: "https://crm.example/submit-lead",
  apiKey: "secret-key",
  logEndpoint: "https://log.example/leads-logs",
  logApiKey: "log-key",
};

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://mx.example/api/submit-lead", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": "203.0.113.7", ...headers },
    body: JSON.stringify(body),
  });
}

const crmReplies = (status: number, body: unknown) =>
  vi.fn(
    async (_url: string | URL | Request, _init?: RequestInit) =>
      new Response(JSON.stringify(body), { status }),
  );

const send = (
  req: Request,
  crm = crmReplies(201, { success: true }),
  cfg = config,
  mailOk = true,
) => handleSubmitLead(req, cfg, crm as unknown as typeof fetch, async () => mailOk);

const sentBody = (crm: ReturnType<typeof crmReplies>, call = 0) =>
  JSON.parse(crm.mock.calls[call]![1]!.body as string);

beforeEach(() => resetRateLimit());

describe("sending a lead to the CRM", () => {
  it("adds the key, visitor IP and Mexico fields, and every quiz answer", async () => {
    const crm = crmReplies(201, { success: true });
    expect((await send(post(lead), crm)).status).toBe(200);

    expect(crm.mock.calls[0]![0]).toBe(config.endpoint);
    expect(crm.mock.calls[0]![1]!.headers).toMatchObject({ "x-api-key": "secret-key" });
    const body = sentBody(crm);
    expect(body).toMatchObject({
      firstname: "José",
      lastname: "García",
      email: "jose@gmail.com",
      mobile: "+525512345678",
      country_code: "MX",
      locale: "es-MX",
      ip_address: "203.0.113.7",
      offer_name: "capital-norte-mx",
      custom1: "meta",
      custom2: "mx-1",
      custom3: "high",
      click_id: "abc_123",
    });
    expect(body.questions).toHaveLength(14);
    expect(body.questions).toContainEqual({ key: "weekly_time", value: "Más de 5 horas" });
    expect(body.questions).toContainEqual({ key: "is_bot", value: "false" });
  });

  it("flags likely bots but still sends them", async () => {
    const crm = crmReplies(201, { success: true });
    await send(post({ ...lead, trap: "x", fill_ms: 900 }, { "cf-ipcountry": "US" }), crm);
    expect(sentBody(crm).questions).toContainEqual({
      key: "suspected_bot",
      value: "honeypot,fast_submit,non_mx_country",
    });
  });

  it("returns the account link only for the CRM's own host", async () => {
    const url = "https://crm.example/track-autologin?lead_id=1";
    const ok = await send(post(lead), crmReplies(201, { success: true, autologin_url: url }));
    expect((await ok.json()).autologin_url).toBe(url);
    const evil = crmReplies(201, { success: true, autologin_url: "https://evil.example/" });
    expect((await (await send(post(lead), evil)).json()).autologin_url).toBeUndefined();
  });
});

describe("refusing a lead", () => {
  it("does not call the CRM for bad input, a dead e-mail domain or a missing IP", async () => {
    const crm = crmReplies(201, { success: true });
    const typo = await send(post({ ...lead, email: "jose@gmial.com" }), crm);
    expect(await typo.json()).toMatchObject({
      field: "email",
      error: "¿Quisiste decir jose@gmail.com?",
    });
    expect((await send(post({ ...lead, savings: "none" }), crm)).status).toBe(422);
    expect((await send(post(lead), crm, config, false)).status).toBe(422);
    expect((await send(post(lead, { "cf-connecting-ip": "" }), crm)).status).toBe(400);
    expect(crm).not.toHaveBeenCalled();
  });

  it("never reports success when the CRM refuses, is down or is not configured", async () => {
    const dup = await send(post(lead), crmReplies(409, { success: false }));
    expect(dup.status).toBe(409);
    expect((await dup.json()).error).toContain("Ya estás registrado");
    const bad = crmReplies(422, { success: false, errors: { mobile: "bad" } });
    expect(await (await send(post(lead), bad)).json()).toMatchObject({ field: "phone" });
    expect((await send(post(lead), crmReplies(500, {}))).status).toBe(503);
    expect((await send(post(lead), undefined, {})).status).toBe(503);
  });

  it("limits submits per visitor", async () => {
    for (let i = 0; i < LEAD_RATE_RULE.limit; i++) await send(post(lead));
    expect((await send(post(lead))).status).toBe(429);
  });
});

describe("leads log", () => {
  const timing = {
    landed_at: "2026-12-17T10:00:00.000Z",
    submitted_at: "2026-12-17T10:01:30.000Z",
    submit_click_ms: 90_000,
    fields: { goal: { first_input_ms: 60_000, last_input_ms: 60_000, input_count: 1 } },
  };

  it("copies accepted leads with their timing, which the CRM does not get", async () => {
    const crm = crmReplies(201, { success: true });
    await send(post({ ...lead, timing }), crm);
    await vi.waitFor(() => expect(crm).toHaveBeenCalledTimes(2));
    expect(sentBody(crm)).not.toHaveProperty("timing");
    expect(crm.mock.calls[1]![0]).toBe(config.logEndpoint);
    expect(sentBody(crm, 1).data.timing.fields["Q6 Goal"]).toBe("answered at 1m 00s");
  });

  it("skips refused leads, and bad timing never blocks a lead", async () => {
    const refused = crmReplies(422, { success: false });
    await send(post(lead), refused);
    expect(refused).toHaveBeenCalledTimes(1);
    expect((await send(post({ ...lead, timing: { fields: 1 } }))).status).toBe(200);
  });
});
