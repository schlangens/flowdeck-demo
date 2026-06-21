export type ConnectorType = "form" | "webhook" | "crm" | "sheet" | "email" | "sms" | "slack";
export interface Connector { type: ConnectorType; name: string; connected: boolean; note: string; }

export type StepType = "trigger" | "enrich" | "branch" | "transform" | "write_crm" | "write_sheet" | "notify_slack" | "notify_email" | "log";
export interface Step { id: string; type: StepType; name: string; detail?: string; }

export type RunStatus = "success" | "failed" | "running" | "skipped" | "duplicate" | "pending";
export interface RunStep { stepId: string; name: string; type: StepType; status: RunStatus; input: unknown; output: unknown; ms: number; }

export type TriggerType = "form" | "webhook" | "crm" | "schedule";
export interface Flow { id: string; name: string; triggerType: TriggerType; triggerLabel: string; status: "active" | "paused"; steps: Step[]; }

export interface Run { id: string; flowId: string; flowName: string; status: RunStatus; startedAt: string; ms: number; steps: RunStep[]; trigger: Record<string, unknown>; }

export interface Alert { id: string; flowId: string; condition: string; channel: "email" | "slack"; }
