import type { Connector, Flow, Run, Alert } from "./types";

export const SEED_CONNECTORS: Connector[] = [
  { type: "form", name: "Web Form", connected: true, note: "Capture submissions from your site" },
  { type: "webhook", name: "Webhook", connected: true, note: "Receive events from any system" },
  { type: "crm", name: "CRM", connected: true, note: "HubSpot / Salesforce / GHL" },
  { type: "sheet", name: "Google Sheet / Airtable", connected: true, note: "Append rows to a sheet or base" },
  { type: "slack", name: "Slack", connected: true, note: "Post to a channel" },
  { type: "email", name: "Email", connected: true, note: "Transactional + alerts" },
  { type: "sms", name: "SMS", connected: false, note: "Text notifications (not connected)" },
];

export const SEED_FLOWS: Flow[] = [
  {
    id: "flow-lead",
    name: "New lead → enrich → route → notify",
    triggerType: "form",
    triggerLabel: "When a new lead is submitted",
    status: "active",
    steps: [
      { id: "s1", type: "enrich", name: "Enrich company", detail: "Look up size & industry" },
      { id: "s2", type: "branch", name: "Branch on lead score", detail: "Hot ≥ 70, else nurture" },
      { id: "s3", type: "write_crm", name: "Create CRM contact", detail: "with score + tags" },
      { id: "s4", type: "write_sheet", name: "Append to Sheet", detail: "Leads master" },
      { id: "s5", type: "notify_slack", name: "Notify Slack", detail: "#sales for hot leads" },
      { id: "s6", type: "log", name: "Log run", detail: "audit + idempotency key" },
    ],
  },
  {
    id: "flow-verify",
    name: "Form → verify email → CRM",
    triggerType: "form",
    triggerLabel: "When the contact form is submitted",
    status: "active",
    steps: [
      { id: "s1", type: "transform", name: "Validate email", detail: "format + MX (mock)" },
      { id: "s2", type: "write_crm", name: "Create CRM contact", detail: "status: unverified" },
      { id: "s3", type: "notify_email", name: "Send verification email", detail: "double opt-in" },
    ],
  },
  {
    id: "flow-report",
    name: "Daily report → email",
    triggerType: "schedule",
    triggerLabel: "Every weekday at 8:00am",
    status: "paused",
    steps: [
      { id: "s1", type: "transform", name: "Roll up yesterday's leads", detail: "count by source" },
      { id: "s2", type: "notify_email", name: "Email the summary", detail: "to owner" },
    ],
  },
];

export const SEED_RUNS: Run[] = [
  {
    id: "run-0001", flowId: "flow-lead", flowName: "New lead → enrich → route → notify",
    status: "success", startedAt: "2026-06-20T17:42:11Z", ms: 1840,
    trigger: { name: "Dana Brooks", email: "dana@brightsmiledental.com", company: "Bright Smile Dental" },
    steps: [
      { stepId: "s1", name: "Enrich company", type: "enrich", status: "success", ms: 420, input: { company: "Bright Smile Dental" }, output: { employees: 14, industry: "Healthcare", score: 78 } },
      { stepId: "s2", name: "Branch on lead score", type: "branch", status: "success", ms: 8, input: { score: 78 }, output: { path: "hot" } },
      { stepId: "s3", name: "Create CRM contact", type: "write_crm", status: "success", ms: 360, input: { name: "Dana Brooks", score: 78, tag: "hot" }, output: { crmId: "cust_8821" } },
      { stepId: "s4", name: "Append to Sheet", type: "write_sheet", status: "success", ms: 290, input: { row: ["Dana Brooks", "Bright Smile Dental", 78] }, output: { sheet: "Leads master", row: 412 } },
      { stepId: "s5", name: "Notify Slack", type: "notify_slack", status: "success", ms: 240, input: { channel: "#sales", text: "🔥 Hot lead: Dana Brooks (78)" }, output: { posted: true, ts: "1718905331.0021" } },
      { stepId: "s6", name: "Log run", type: "log", status: "success", ms: 12, input: { key: "dana@brightsmiledental.com" }, output: { logged: true } },
    ],
  },
  {
    id: "run-0002", flowId: "flow-lead", flowName: "New lead → enrich → route → notify",
    status: "duplicate", startedAt: "2026-06-20T17:43:02Z", ms: 30,
    trigger: { name: "Dana Brooks", email: "dana@brightsmiledental.com", company: "Bright Smile Dental" },
    steps: [
      { stepId: "s6", name: "Idempotency check", type: "log", status: "duplicate", ms: 30, input: { key: "dana@brightsmiledental.com" }, output: { duplicate: true, note: "Same lead within 24h — skipped to prevent double-write" } },
    ],
  },
];

export const SEED_ALERTS: Alert[] = [
  { id: "a1", flowId: "flow-lead", condition: "Any step fails", channel: "slack" },
  { id: "a2", flowId: "flow-lead", condition: "Success rate < 90% over 1h", channel: "email" },
];
