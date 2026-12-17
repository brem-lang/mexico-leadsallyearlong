## Leads
- There is no database. The form posts to `/api/submit-lead` (`src/lib/lead-proxy.server.ts`, ported from the sibling project brasil-bullion), which adds the visitor IP and API key and sends the lead to the CRM, then copies accepted leads to the leads log. Why: the CRM key must never reach the browser.
- If the CRM does not accept a lead, the form must show an error, and Meta's `Lead` event must not fire. Why: undelivered leads are lost, and false events mislead the ads.
- Quiz questions, validation and lead scoring live in `src/lib/quiz.ts` and are shared by the form and the server. Why: one source for allowed answers.
