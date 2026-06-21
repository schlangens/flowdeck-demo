"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card } from "@/components/ui";

export default function Flows() {
  const { flows, toggleFlow } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Flows</h1>
      <div className="space-y-2">
        {flows.map((f) => (
          <Card key={f.id} className="p-4 flex items-center justify-between">
            <Link href={`/flows/${f.id}`} className="flex-1">
              <div className="font-medium">{f.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">{f.triggerLabel} · {f.steps.length} steps</div>
            </Link>
            <button onClick={() => toggleFlow(f.id)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg ${f.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
              {f.status === "active" ? "Active" : "Paused"}
            </button>
            <Link href={`/flows/${f.id}`} className="ml-3 text-sm text-violet-700 hover:underline">Open →</Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
