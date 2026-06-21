"use client";
import { useStore } from "@/lib/store";
import { Card } from "@/components/ui";

export default function Alerts() {
  const { alerts, flows } = useStore();
  const flowName = (id: string) => flows.find((f) => f.id === id)?.name ?? id;
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Alerts</h1>
        <p className="text-slate-500 text-sm mt-1">Get notified when a flow fails or success rate drops — so a broken automation never goes unnoticed. (Mock delivery in the demo.)</p>
      </div>
      <Card>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
            <tr><th className="px-4 py-2.5">Flow</th><th className="px-4 py-2.5">Condition</th><th className="px-4 py-2.5">Notify via</th></tr>
          </thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={a.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3 font-medium">{flowName(a.flowId)}</td>
                <td className="px-4 py-3 text-slate-600">{a.condition}</td>
                <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 capitalize">{a.channel}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="text-xs text-slate-400">In production: failures post to Slack/email instantly; thresholds evaluate on a rolling window.</p>
    </div>
  );
}
