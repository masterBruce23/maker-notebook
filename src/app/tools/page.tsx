import Badge from "@/components/Badge";
import { getTools, unique } from "@/lib/data";

export default function ToolsPage() {
  const tools = getTools();
  const categories = unique(tools.map((t) => t.category)).sort();

  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Tools</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        The stuff that makes the “I fixed it” moment possible.
      </p>

      {categories.map((cat) => (
        <section key={cat} style={{ marginTop: 14 }}>
          <h2 style={{ margin: 0 }}>{cat}</h2>
          <div className="grid" style={{ marginTop: 14 }}>
            {tools
              .filter((t) => t.category === cat)
              .map((t) => (
                <div className="col-4" key={t.name}>
                  <div className="card">
                    <h3>{t.name}</h3>
                    <p className="muted">{t.why}</p>
                    <div className="badges">
                      <Badge text={t.wouldBuyAgain ? "Would buy again" : "Would NOT buy again"} tone={t.wouldBuyAgain ? "good" : "bad"} />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
