"use client";

import { useMemo, useState } from "react";
import LogCard from "@/components/LogCard";
import SearchFilterBar from "@/components/SearchFilterBar";
import { getLogs, unique } from "@/lib/data";
import { Log } from "@/lib/types";
import { Filters } from "@/lib/filters";

export default function LogsClient() {
  // Using local data at build/runtime in client for simplicity
  const all = useMemo(() => getLogs(), []);
  const [filtered, setFiltered] = useState<Log[]>(all);
  const [active, setActive] = useState<Filters>({ q: "", category: "", system: "", difficulty: "", status: "" });

  const categories = useMemo(() => unique(all.map((l) => l.category)).sort(), [all]);
  const systems = useMemo(() => unique(all.map((l) => l.system)).sort(), [all]);
  const difficulties = useMemo(() => unique(all.map((l) => l.difficulty)).sort(), [all]);
  const statuses = useMemo(() => unique(all.map((l) => l.status)).sort(), [all]);

  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Build Logs</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        Search and filter your receipts. Future-you is going to be obsessed with you.
      </p>

      <div style={{ marginTop: 14 }}>
        <SearchFilterBar
          logs={all}
          onFiltered={(f, a) => {
            setFiltered(f);
            setActive(a);
          }}
          categories={categories}
          systems={systems}
          difficulties={difficulties}
          statuses={statuses}
        />
      </div>

      <div className="row">
        <div className="card col-12">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontWeight: 900 }}>Results</div>
              <div className="muted">
                Showing {filtered.length} of {all.length}
              </div>
            </div>
            <div className="muted" style={{ alignSelf: "center" }}>
              Active filters:{" "}
              {[active.q && `q="${active.q}"`, active.category, active.system, active.difficulty, active.status]
                .filter(Boolean)
                .join(" • ") || "none"}
            </div>
          </div>
        </div>
      </div>

      <div className="grid" style={{ marginTop: 14 }}>
        {filtered.map((log) => (
          <div className="col-4" key={log.slug}>
            <LogCard log={log} />
          </div>
        ))}
      </div>
    </main>
  );
}
