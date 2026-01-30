export default function FailuresPage() {
  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Failures</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        The spicy stuff. Mistakes documented so they don’t become personality traits.
      </p>

      <div className="row">
        <div className="card col-12">
          <h3>How this page works</h3>
          <p className="muted">
            Add “failure logs” when you misdiagnose, buy the wrong part, strip a bolt, or fix something…
            and it breaks again. These get the most views because they’re real.
          </p>
          <ul>
            <li className="muted">What I assumed (wrong)</li>
            <li className="muted">What actually happened</li>
            <li className="muted">What I learned</li>
            <li className="muted">The correct fix (if found)</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
