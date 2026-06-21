# FlowDeck — Workflow Automation & Integration Hub

Connect your tools, automate the busywork, and **see every run step by step** — with the exact input/output payload per step, so nothing fails silently. The Make.com / n8n / Zapier idea, built as a clean app you own.

**Live demo:** https://flowdeck-demo.vercel.app
*(Demo uses mock connectors — deterministic, no real API keys or cost.)*

## What it demonstrates
- **Dashboard** — active flows, recent runs, success/fail counts.
- **Flow builder** — a trigger (form / webhook / new CRM record / schedule) → ordered steps (enrich, branch, transform, write, notify). Clean and readable, not node-soup.
- **Run, step by step** — trigger a flow and watch each step execute live, with its payload.
- **Run log** — every execution with status, timing, and **per-step input/output payloads**, plus **idempotency / duplicate-prevention**.
- **Connectors** — catalog of integrations (Form, Webhook, CRM, Sheet/Airtable, Email/SMS, Slack) with connected state.
- **Alerts** — notify on failure or low success rate (mock).

## Marquee flow
`New lead → enrich company → branch on lead score → write to CRM + Sheet → notify Slack → log` — open it under **Flows** and hit **Run flow**.

## Stack
Next.js (App Router) · TypeScript · Tailwind. **Production architecture:** Supabase (Postgres / Auth) with per-user row-level security; connectors are real OAuth/API integrations. In this demo, connectors are deterministic mocks so it runs with zero keys.

## Run locally
```bash
npm install
npm run dev
```
Demo state persists in the browser (localStorage); clear it to reset.

© 2026 No404 — portfolio demo, all rights reserved.
