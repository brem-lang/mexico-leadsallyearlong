# Capital Norte MX — landing page

Landing page and lead quiz (brand: Trading Cuántico) for Mexico.

## Development

```sh
bun install
bun run dev    # http://localhost:8080
bun run test
bun run build  # Node server in .output/
bun run start  # runs that build with .env
```

## Environment variables

| Variable | Used for |
| --- | --- |
| `BASE_ENDPOINT`, `BASE_API_KEY` | CRM that receives each lead |
| `LEADS_LOG_ENDPOINT`, `LEADS_LOG_API_KEY` | Copy of every lead the CRM accepted |
| `LEAD_FUNNEL` | Optional. Funnel name in the CRM, default `trading-mx` |
| `LEAD_AUTOLOGIN_HOSTS` | Optional, comma list. Extra hosts visitors may be sent to after signing up |
| `DEV_IP_ADDRESS` | Optional. Visitor IP sent by `bun run dev`, default `127.0.0.1` |
| `VITE_WHATSAPP_NUMBER` | Optional, set before building. Digits with country code; opens WhatsApp after signing up |

`.env` holds real keys and is git-ignored. Submitting the form in `bun run dev` sends a real lead to the CRM.

There is no database. In production the server needs a proxy in front (nginx or Cloudflare) that sends the visitor's IP in `CF-Connecting-IP`, `X-Real-IP` or `X-Forwarded-For`; without it, leads are refused.

The Meta Pixel ID is in `src/lib/meta-pixel.ts`. It only loads in production builds.

## Built with

TanStack Start, TypeScript, React, Tailwind CSS
"# mexico-leadsallyearlong" 
