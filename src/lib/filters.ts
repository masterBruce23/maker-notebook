import { Log } from "@/lib/types";

export type Filters = {
  q: string;
  category: string;
  system: string;
  difficulty: string;
  status: string;
};

export function applyLogFilters(logs: Log[], f: Filters): Log[] {
  const q = f.q.trim().toLowerCase();

  return logs.filter((l) => {
    if (f.category && l.category !== f.category) return false;
    if (f.system && l.system !== f.system) return false;
    if (f.difficulty && l.difficulty !== f.difficulty) return false;
    if (f.status && l.status !== f.status) return false;

    if (!q) return true;

    const hay = [
      l.title,
      l.symptom,
      l.device,
      l.fixSummary,
      l.rootCause ?? "",
      l.category,
      l.system,
      l.difficulty,
      l.status,
      ...l.tools,
      ...l.parts.map((p) => `${p.name} ${p.partNumber ?? ""} ${p.source ?? ""}`),
      ...l.steps,
      ...l.safety,
      ...l.diagnostics.checks,
      ...(l.diagnostics.readings ?? []),
      ...(l.diagnostics.ruledOut ?? []),
      ...l.lessons,
    ]
      .join(" ")
      .toLowerCase();

    return hay.includes(q);
  });
}
