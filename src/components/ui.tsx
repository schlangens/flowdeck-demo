import type { RunStatus, StepType } from "@/lib/types";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white border border-slate-200 rounded-xl ${className}`}>{children}</div>;
}

export function RunStatusBadge({ status }: { status: RunStatus }) {
  const map: Record<RunStatus, string> = {
    success: "bg-emerald-100 text-emerald-700",
    failed: "bg-rose-100 text-rose-700",
    running: "bg-violet-100 text-violet-700 animate-pulse",
    duplicate: "bg-slate-100 text-slate-600",
    skipped: "bg-slate-100 text-slate-500",
    pending: "bg-slate-100 text-slate-400",
  };
  return <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${map[status]}`}>{status}</span>;
}

const ICONS: Record<StepType, string> = {
  trigger: "▶", enrich: "✨", branch: "⑂", transform: "≡", write_crm: "👥", write_sheet: "▦", notify_slack: "💬", notify_email: "✉", log: "🗒",
};
export function StepIcon({ type }: { type: StepType }) {
  return <span className="grid place-items-center w-7 h-7 rounded-lg bg-slate-100 text-slate-600 text-sm shrink-0">{ICONS[type] ?? "•"}</span>;
}

export function Payload({ data }: { data: unknown }) {
  if (data == null) return null;
  return <pre className="text-[11px] bg-slate-900 text-slate-100 rounded-md p-2 overflow-auto leading-relaxed">{JSON.stringify(data, null, 2)}</pre>;
}
