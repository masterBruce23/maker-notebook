import Link from "next/link";
import LogCard from "@/components/LogCard";
import Badge from "@/components/Badge";
import { getLogs, getProjects } from "@/lib/data";

export default function HomePage() {
  const logs = getLogs();
  const projects = getProjects();

  const latest = logs.slice(0, 6);
  const featured = logs.find((l) => l.status === "Fixed") ?? logs[0];

  const totalMinutes = logs.reduce((sum, l) => sum + l.minutes, 0);
  const totalCost = logs.reduce((sum, l) => sum + l.cost, 0);

  return (
    <main style={{ paddingTop: 18 }}>
      <section className="hero">
        <h1>I break it. I fix it. I document it.</h1>
        <p>
          This is a living notebook of real-world repairs, diagnostics, and “why did I do it like that?”
          moments. If it’s messy, it’s honest.
        </p>

        <div className="row">
          <div className="card col-4 kpi">
            <div className="label">Total Logs</div>
            <div className="value">{logs.length}</div>
          </div>
          <div className="card col-4 kpi">
            <div className="label">Hours Documented</div>
            <div className="value">{Math.round((totalMinutes / 60) * 10) / 10}</div>
          </div>
          <div className="card col-4 kpi">
            <div className="label">Total Spend (logged)</div>
            <div className="value">${totalCost}</div>
          </div>
        </div>
      </section>

      <div className="row">
        <section className="card col-6">
          <h3>Featured Fix</h3>
          <p className="muted">{featured?.symptom}</p>
          <div className="badges">
            <Badge text={featured?.category ?? ""} />
            <Badge text={featured?.system ?? ""} />
            <Badge text={featured?.status ?? ""} tone={featured?.status === "Fixed" ? "good" : "warn"} />
          </div>
          <hr className="hr" />
          <Link href={`/logs/${featured?.slug}`} style={{ color: "var(--accent)", fontWeight: 900 }}>
            Read the full log →
          </Link>
        </section>

        <section className="card col-6">
          <h3>Now Working On</h3>
          <p className="muted">Projects that keep the hands busy and the brain quiet.</p>
          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {projects.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="card" style={{ padding: 12 }}>
                <div style={{ fontWeight: 900 }}>{p.title}</div>
                <div className="muted" style={{ marginTop: 4 }}>
                  {p.goal}
                </div>
                <div className="badges">
                  <Badge text={p.phase} />
                  <Badge text={`Budget: $${p.budget}`} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section style={{ marginTop: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
          <h2 style={{ margin: 0 }}>Latest Build Logs</h2>
          <Link href="/logs" style={{ color: "var(--accent)", fontWeight: 900 }}>
            View all →
          </Link>
        </div>

        <div className="grid" style={{ marginTop: 14 }}>
          {latest.map((log) => (
            <div className="col-4" key={log.slug}>
              <LogCard log={log} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
