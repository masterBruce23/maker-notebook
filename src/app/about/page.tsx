export default function AboutPage() {
  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>About</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        FixLog is a living notebook: repairs, diagnostics, tools, and hard-earned lessons. Built to keep me busy
        and keep my brain sharp.
      </p>

      <div className="row">
        <div className="card col-12">
          <h3>Why this exists</h3>
          <ul>
            <li className="muted">To document what works (and what doesn’t).</li>
            <li className="muted">To build a portfolio of real troubleshooting.</li>
            <li className="muted">To turn random fixes into reusable systems.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
