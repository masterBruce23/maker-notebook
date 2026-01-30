export default function LessonsPage() {
  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Lessons</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        Short, sharp principles. The stuff you forget… until it hurts.
      </p>

      <div className="row">
        <div className="card col-12">
          <h3>Starter Lessons (add more anytime)</h3>
          <ul>
            <li className="muted">Test first. Replace second. Cry never.</li>
            <li className="muted">Take wiring photos before pulling anything. Your memory is not trustworthy.</li>
            <li className="muted">If multiple devices fail: it’s probably the network/ISP, not your phone.</li>
            <li className="muted">A plan is a tool. Especially for vehicles with no spare.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
