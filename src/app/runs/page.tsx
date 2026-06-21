"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Card, RunStatusBadge, StepIcon, Payload } from "@/components/ui";

export default function RunLog() {
  const { runs } = useStore();
  const [open, setOpen] = useState<string | null>(runs[0]?.id ?? null);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Run log</h1>
        <p className="text-slate-500 text-sm mt-1">Every execution with status, timing, and the exact input/output payload per step — so nothing fails silently. Duplicate triggers are caught by the idempotency key.</p>
      </div>
      <div className="space-y-2">
        {runs.map((r) => (
          <Card key={r.id}>
            <button onClick={() => setOpen(open === r.id ? null : r.id)} className="w-full p-3 flex items-center gap-3 text-left">
              <RunStatusBadge status={r.status} />
              <div className="flex-1"><div className="font-medium text-sm">{r.flowName}</div><div className="text-xs text-slate-500">{new Date(r.startedAt).toLocaleString()} · {r.ms}ms · {r.steps.length} steps</div></div>
              <span className="text-xs text-slate-400">{open === r.id ? "▲" : "▼"}</span>
            </button>
            {open === r.id && (
              <div className="border-t border-slate-100 p-3 space-y-2 bg-slate-50/60">
                <div><div className="text-[10px] uppercase text-slate-400 mb-1">Trigger</div><Payload data={r.trigger} /></div>
                {r.steps.map((rs) => (
                  <div key={rs.stepId} className="bg-white border border-slate-200 rounded-lg p-2.5">
                    <div className="flex items-center gap-2"><StepIcon type={rs.type} /><div className="font-medium text-sm flex-1">{rs.name}</div><span className="text-xs text-slate-400">{rs.ms}ms</span><RunStatusBadge status={rs.status} /></div>
                    {(rs.input != null || rs.output != null) && (
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div><div className="text-[10px] uppercase text-slate-400 mb-1">in</div><Payload data={rs.input} /></div>
                        <div><div className="text-[10px] uppercase text-slate-400 mb-1">out</div><Payload data={rs.output} /></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
