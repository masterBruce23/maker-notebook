import Link from "next/link";
import Badge from "@/components/Badge";
import { getProjects } from "@/lib/data";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>Projects</h1>
      <p className="muted" style={{ marginTop: 6 }}>
        Bigger builds with multiple logs. AKA: long-term chaos with a budget.
      </p>

      <div className="grid" style={{ marginTop: 14 }}>
        {projects.map((p) => (
          <div className="col-6" key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="card">
              <h3>{p.title}</h3>
              <p className="muted">{p.description}</p>
              <div className="badges">
                <Badge text={p.phase} />
                <Badge text={`Budget: $${p.budget}`} />
                <Badge text={`Started: ${new Date(p.started).toLocaleDateString()}`} />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
