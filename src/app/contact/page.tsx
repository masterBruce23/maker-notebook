export default function ContactPage() {
  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Contact</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        Want a guide added? Got a weird problem? Send it. If it’s interesting, it’s content.
      </p>

      <div className="row">
        <div className="card col-12">
          <p className="muted">
            For now, keep it simple: add a mailto link. Later we can build a real form + database.
          </p>
          <a
            href="mailto:you@example.com?subject=FixLog%20Request"
            style={{ color: "var(--accent)", fontWeight: 900 }}
          >
            Email me →
          </a>
        </div>
      </div>
    </main>
  );
}
