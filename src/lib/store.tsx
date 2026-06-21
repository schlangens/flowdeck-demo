"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Connector, Flow, Run, Alert } from "./types";
import { SEED_CONNECTORS, SEED_FLOWS, SEED_RUNS, SEED_ALERTS } from "./seed";
import { sampleTrigger, runStep, totalMs, flowStatus } from "./engine";

const KEY = "flowdeck-state-v1";
interface State { connectors: Connector[]; flows: Flow[]; runs: Run[]; alerts: Alert[]; runCount: number; }
interface Ctx extends State {
  toggleConnector: (type: string) => void;
  toggleFlow: (id: string) => void;
  runFlow: (id: string) => void;   // executes step by step, updating the run live
  running: string | null;          // run id currently animating
}
const C = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>({ connectors: SEED_CONNECTORS, flows: SEED_FLOWS, runs: SEED_RUNS, alerts: SEED_ALERTS, runCount: 0 });
  const [hydrated, setHydrated] = useState(false);
  const [running, setRunning] = useState<string | null>(null);

  useEffect(() => { try { const r = localStorage.getItem(KEY); if (r) setS(JSON.parse(r)); } catch {} setHydrated(true); }, []);
  useEffect(() => { if (hydrated) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }, [s, hydrated]);

  const toggleConnector = useCallback((type: string) => setS((st) => ({ ...st, connectors: st.connectors.map((c) => c.type === type ? { ...c, connected: !c.connected } : c) })), []);
  const toggleFlow = useCallback((id: string) => setS((st) => ({ ...st, flows: st.flows.map((f) => f.id === id ? { ...f, status: f.status === "active" ? "paused" : "active" } : f) })), []);

  const runFlow = useCallback((id: string) => {
    setS((st) => {
      const flow = st.flows.find((f) => f.id === id);
      if (!flow) return st;
      const n = st.runCount;
      const trigger = sampleTrigger(flow.id, n);
      const runId = "run-" + Date.now();
      const run: Run = {
        id: runId, flowId: flow.id, flowName: flow.name, status: "running",
        startedAt: new Date().toISOString(), ms: 0, trigger,
        steps: flow.steps.map((step) => ({ stepId: step.id, name: step.name, type: step.type, status: "pending", input: null, output: null, ms: 0 })),
      };
      setRunning(runId);
      // reveal steps one at a time
      flow.steps.forEach((step, i) => {
        setTimeout(() => {
          const computed = runStep(step, trigger);
          setS((cur) => ({
            ...cur,
            runs: cur.runs.map((r) => r.id !== runId ? r : { ...r, steps: r.steps.map((rs) => rs.stepId === step.id ? computed : rs) }),
          }));
          if (i === flow.steps.length - 1) {
            setTimeout(() => {
              setS((cur) => ({ ...cur, runs: cur.runs.map((r) => r.id !== runId ? r : { ...r, status: flowStatus(r.steps), ms: totalMs(r.steps) }) }));
              setRunning(null);
            }, 250);
          }
        }, 650 * (i + 1));
      });
      return { ...st, runCount: n + 1, runs: [run, ...st.runs] };
    });
  }, []);

  return <C.Provider value={{ ...s, toggleConnector, toggleFlow, runFlow, running }}>{children}</C.Provider>;
}

export function useStore() { const c = useContext(C); if (!c) throw new Error("useStore outside provider"); return c; }
