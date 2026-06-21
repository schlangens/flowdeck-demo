"use client";
import { use } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card, RunStatusBadge, StepIcon, Payload } from "@/components/ui";

export default function FlowBuilder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { flows, runs, runFlow, running } = useStore();
  const flow = flows.find((f) => f.id === id);
  if (!flow) return <div className="text-slate-500">Flow not found. <Link href="/flows" className="text-violet-700 underline">All flows</Link></div>;

  const lastRun = runs.find((r) => r.flowId === flow.id);
  const isRunning = !!running && runs.find((r) => r.id === running)?.flowId === flow.id;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <Link href="/flows" className="text-sm text-slate-500 hover:text-slate-800">← Flows</Link>
        <h1 className="text-xl font-bold">{flow.name}</h1>
        <span className="text-xs text-slate-400">{flow.triggerLabel}</span>
        <button onClick={() => runFlow(flow.id)} disabled={isRunning}
          className="ml-auto text-sm font-medium bg-violet-600 text-white px-4 py-2 rounded-lg disabled:opacity-50">
          {isRunning ? "Running…" : "▶ Run flow"}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Builder: trigger -> ordered steps */}
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wide text-slate-400">Flow</div>
          <Card className="p-3 flex items-center gap-3 border-violet-200 bg-violet-50/40">
            <span className="grid place-items-center w-7 h-7 rounded-lg bg-violet-600 text-white text-sm shrink-0">▶</span>
            <div><div className="font-medium text-sm">Trigger</div><div className="text-xs text-slate-500">{flow.triggerLabel}</div></div>
          </Card>
          {flow.steps.map((s) => (
            <div key={s.id}>
              <div className="h-3 w-px bg-slate-300 ml-6.5" style={{ marginLeft: "1.65rem" }} />
              <Card className="p-3 flex items-center gap-3">
                <StepIcon type={s.type} />
                <div><div className="font-medium text-sm">{s.name}</div>{s.detail && <div className="text-xs text-slate-500">{s.detail}</div>}</div>
              </Card>
            </div>
          ))}
        </div>

        {/* Latest run, executing step by step */}
        <div className="space-y-2">
          <div className="flex items-center gap-2"><div className="text-xs uppercase tracking-wide text-slate-400">Latest run</div>{lastRun && <RunStatusBadge status={lastRun.status} />}</div>
          {!lastRun && <Card className="p-6 text-center text-slate-400 text-sm">Hit “Run flow” to execute it and watch each step.</Card>}
          {lastRun && (
            <div className="space-y-2">
              <Card className="p-3"><div className="text-xs text-slate-500 mb-1">Trigger payload</div><Payload data={lastRun.trigger} /></Card>
              {lastRun.steps.map((rs) => (
                <Card key={rs.stepId} className="p-3">
                  <div className="flex items-center gap-2"><StepIcon type={rs.type} /><div className="font-medium text-sm flex-1">{rs.name}</div><span className="text-xs text-slate-400">{rs.ms ? rs.ms + "ms" : ""}</span><RunStatusBadge status={rs.status} /></div>
                  {rs.status !== "pending" && (rs.input != null || rs.output != null) && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div><div className="text-[10px] uppercase text-slate-400 mb-1">in</div><Payload data={rs.input} /></div>
                      <div><div className="text-[10px] uppercase text-slate-400 mb-1">out</div><Payload data={rs.output} /></div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
