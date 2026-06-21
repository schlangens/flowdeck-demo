"use client";
import { useStore } from "@/lib/store";
import { Card } from "@/components/ui";

export default function Connectors() {
  const { connectors, toggleConnector } = useStore();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Connectors</h1>
        <p className="text-slate-500 text-sm mt-1">Your sources and destinations. Mock here — in production each is a real OAuth/API connection.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {connectors.map((c) => (
          <Card key={c.type} className="p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="font-medium">{c.name}</div>
              <span className={`w-2.5 h-2.5 rounded-full ${c.connected ? "bg-emerald-500" : "bg-slate-300"}`} />
            </div>
            <div className="text-xs text-slate-500 flex-1">{c.note}</div>
            <button onClick={() => toggleConnector(c.type)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg self-start ${c.connected ? "bg-slate-100 text-slate-600" : "bg-violet-600 text-white"}`}>
              {c.connected ? "Disconnect" : "Connect"}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
