"use client";

import { useMemo, useState } from "react";
import { Log } from "@/lib/types";
import { applyLogFilters, Filters } from "@/lib/filters";

export default function SearchFilterBar({
  logs,
  onFiltered,
  categories,
  systems,
  difficulties,
  statuses,
}: {
  logs: Log[];
  onFiltered: (filtered: Log[], active: Filters) => void;
  categories: string[];
  systems: string[];
  difficulties: string[];
  statuses: string[];
}) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [system, setSystem] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [status, setStatus] = useState("");

  const active: Filters = useMemo(
    () => ({ q, category, system, difficulty, status }),
    [q, category, system, difficulty, status]
  );

  function run() {
    const filtered = applyLogFilters(logs, active);
    onFiltered(filtered, active);
  }

  function reset() {
    setQ("");
    setCategory("");
    setSystem("");
    setDifficulty("");
    setStatus("");
    onFiltered(logs, { q: "", category: "", system: "", difficulty: "", status: "" });
  }

  return (
    <div className="card">
      <div className="toolbar">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: symptom, tool, part, title..."
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Category</option>
          {categories.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <select value={system} onChange={(e) => setSystem(e.target.value)}>
          <option value="">System</option>
          {systems.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="">Difficulty</option>
          {difficulties.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Status</option>
          {statuses.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <button type="button" onClick={run}>
          Apply
        </button>
        <button type="button" onClick={reset} style={{ background: "rgba(255,255,255,0.08)", color: "var(--text)" }}>
          Reset
        </button>
      </div>
      <p className="muted" style={{ marginTop: 10 }}>
        Tip: Keep it simple. Your future self will thank you.
      </p>
    </div>
  );
}
