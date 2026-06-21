"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card, RunStatusBadge } from "@/components/ui";

export default function Dashboard() {
  const { flows, runs } = useStore();
  const active = flows.filter((f) => f.status === "active").length;
  const today = runs; // demo: treat all as recent
  const ok = today.filter((r) => r.status === "success").length;
  const fail = today.filter((r) => r.status === "failed").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Connect your tools, build flows, and watch every run execute step by step — nothing fails silently.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4"><div className="text-2xl font-bold">{active}</div><div className="text-xs text-slate-500">Active flows</div></Card>
        <Card className="p-4"><div className="text-2xl font-bold">{runs.length}</div><div className="text-xs text-slate-500">Runs (recent)</div></Card>
        <Card className="p-4"><div className="text-2xl font-bold text-emerald-600">{ok}</div><div className="text-xs text-slate-500">Succeeded</div></Card>
        <Card className="p-4"><div className="text-2xl font-bold text-rose-600">{fail}</div><div className="text-xs text-slate-500">Failed</div></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-2"><h2 className="font-semibold">Flows</h2><Link href="/flows" className="text-sm text-violet-700 hover:underline">Manage →</Link></div>
          <div className="space-y-2">
            {flows.map((f) => (
              <Link key={f.id} href={`/flows/${f.id}`}>
                <Card className="p-3 flex items-center justify-between hover:border-violet-300">
                  <div><div className="font-medium text-sm">{f.name}</div><div className="text-xs text-slate-500">{f.triggerLabel} · {f.steps.length} steps</div></div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${f.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{f.status}</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2"><h2 className="font-semibold">Recent activity</h2><Link href="/runs" className="text-sm text-violet-700 hover:underline">Run log →</Link></div>
          <Card className="divide-y divide-slate-100">
            {runs.slice(0, 6).map((r) => (
              <div key={r.id} className="p-3 flex items-center justify-between">
                <div><div className="text-sm font-medium">{r.flowName}</div><div className="text-xs text-slate-500">{new Date(r.startedAt).toLocaleString()} · {r.ms}ms</div></div>
                <RunStatusBadge status={r.status} />
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
