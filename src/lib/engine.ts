import type { Flow, RunStep, Step } from "./types";

const LEADS = [
  { name: "Jordan Avery", email: "jordan@nimbusroofing.com", company: "Nimbus Roofing" },
  { name: "Priya Shah", email: "priya@oakleafdental.com", company: "Oakleaf Dental" },
  { name: "Marcus Webb", email: "marcus@webbautobody.com", company: "Webb Auto Body" },
  { name: "Lena Ortiz", email: "lena@coastalcleaning.co", company: "Coastal Cleaning Co" },
];

export function sampleTrigger(flowId: string, n = 0): Record<string, unknown> {
  if (flowId === "flow-lead") return LEADS[n % LEADS.length];
  if (flowId === "flow-verify") return { name: "Taylor Kim", email: "taylor.kim@example.com" };
  if (flowId === "flow-report") return { window: "yesterday" };
  return { event: "triggered" };
}

function scoreFor(s: string): number { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1000; return 45 + (h % 55); } // 45..99 deterministic
const MS: Record<string, number> = { enrich: 420, branch: 8, write_crm: 360, write_sheet: 290, notify_slack: 240, notify_email: 300, transform: 120, log: 12 };

export function runStep(step: Step, trigger: Record<string, unknown>): RunStep {
  const base = { stepId: step.id, name: step.name, type: step.type, status: "success" as const, ms: MS[step.type] ?? 100 };
  const seed = String(trigger.company || trigger.email || "x");
  const score = scoreFor(seed);
  switch (step.type) {
    case "enrich":
      return { ...base, input: { company: trigger.company }, output: { employees: 6 + (score % 40), industry: "Professional services", leadScore: score } };
    case "branch":
      return { ...base, input: { leadScore: score }, output: { path: score >= 70 ? "hot" : "nurture" } };
    case "transform":
      return { ...base, input: { email: trigger.email }, output: { valid: true, normalized: String(trigger.email || "").toLowerCase() } };
    case "write_crm":
      return { ...base, input: { name: trigger.name, leadScore: score, tag: score >= 70 ? "hot" : "nurture" }, output: { crmId: "cust_" + (1000 + (score * 7) % 9000) } };
    case "write_sheet":
      return { ...base, input: { row: [trigger.name, trigger.company, score] }, output: { sheet: "Leads master", rowNumber: 400 + (score % 99) } };
    case "notify_slack":
      return { ...base, input: { channel: "#sales", text: `${score >= 70 ? "🔥 Hot" : "Lead"}: ${trigger.name} (${score})` }, output: { posted: true, ts: "1718900000." + (score % 9999) } };
    case "notify_email":
      return { ...base, input: { to: trigger.email }, output: { sent: true } };
    case "log":
      return { ...base, input: { idempotencyKey: trigger.email }, output: { logged: true } };
    default:
      return { ...base, input: trigger, output: {} };
  }
}

export function totalMs(steps: RunStep[]): number { return steps.reduce((a, s) => a + s.ms, 0); }
export function flowStatus(steps: RunStep[]): "success" | "failed" { return steps.some((s) => s.status === "failed") ? "failed" : "success"; }
export { type Flow };
