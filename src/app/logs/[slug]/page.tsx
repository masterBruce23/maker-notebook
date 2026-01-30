import Badge from "@/components/Badge";
import { getLogBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

export default function LogDetailPage({ params }: { params: { slug: string } }) {
  const log = getLogBySlug(params.slug);
  if (!log) return notFound();

  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>{log.title}</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        {new Date(log.date).toLocaleDateString()} • {log.device}
      </p>

      <div className="badges">
        <Badge text={log.category} />
        <Badge text={log.system} />
        <Badge text={log.difficulty} />
        <Badge text={log.status} tone={log.status === "Fixed" ? "good" : log.status === "Not fixed" ? "bad" : "warn"} />
        <Badge text={`$${log.cost}`} />
        <Badge text={`${log.minutes} min`} />
      </div>

      <div className="row">
        <section className="card col-8">
          <h3>Quick Summary</h3>
          <p className="muted"><b>Symptom:</b> {log.symptom}</p>
          <p className="muted"><b>Fix:</b> {log.fixSummary}</p>
          {log.rootCause ? <p className="muted"><b>Root cause:</b> {log.rootCause}</p> : null}

          <hr className="hr" />

          <h3>Safety</h3>
          <ul>
            {log.safety.map((s) => <li key={s} className="muted">{s}</li>)}
          </ul>

          <h3>Steps</h3>
          <ol>
            {log.steps.map((s) => <li key={s} className="muted">{s}</li>)}
          </ol>

          <h3>Diagnostics</h3>
          <ul>
            {log.diagnostics.checks.map((c) => <li key={c} className="muted">{c}</li>)}
          </ul>
          {log.diagnostics.readings?.length ? (
            <>
              <h4 style={{ marginBottom: 6 }}>Readings</h4>
              <ul>
                {log.diagnostics.readings.map((r) => <li key={r} className="muted">{r}</li>)}
              </ul>
            </>
          ) : null}

          {log.diagnostics.ruledOut?.length ? (
            <>
              <h4 style={{ marginBottom: 6 }}>Ruled Out</h4>
              <ul>
                {log.diagnostics.ruledOut.map((r) => <li key={r} className="muted">{r}</li>)}
              </ul>
            </>
          ) : null}

          <hr className="hr" />

          <h3>Lessons</h3>
          <ul>
            {log.lessons.map((l) => <li key={l} className="muted">{l}</li>)}
          </ul>
        </section>

        <aside className="card col-4">
          <h3>Tools Used</h3>
          <ul>
            {log.tools.map((t) => <li key={t} className="muted">{t}</li>)}
          </ul>

          <h3>Parts Used</h3>
          {log.parts.length ? (
            <ul>
              {log.parts.map((p) => (
                <li key={`${p.name}-${p.partNumber ?? ""}`} className="muted">
                  <b>{p.name}</b>
                  {p.partNumber ? <div className="muted">Part #: {p.partNumber}</div> : null}
                  {p.source ? <div className="muted">Source: {p.source}</div> : null}
                  {typeof p.cost === "number" ? <div className="muted">Cost: ${p.cost}</div> : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No parts (diagnostics / plan log).</p>
          )}
        </aside>
      </div>
    </main>
  );
}
