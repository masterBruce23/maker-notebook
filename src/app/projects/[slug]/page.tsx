import Badge from "@/components/Badge";
import LogCard from "@/components/LogCard";
import { getProjectBySlug, getLogsForProject } from "@/lib/data";
import { notFound } from "next/navigation";

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  const logs = getLogsForProject(project.slug);

  return (
    <main style={{ paddingTop: 18 }}>
      <h1 style={{ margin: 0 }}>{project.title}</h1>
      <p className="muted" style={{ marginTop: 6 }}>{project.goal}</p>

      <div className="badges">
        <Badge text={project.phase} />
        <Badge text={`Budget: $${project.budget}`} />
        <Badge text={`Started: ${new Date(project.started).toLocaleDateString()}`} />
        <Badge text={`Logs: ${logs.length}`} />
      </div>

      <div className="row">
        <section className="card col-12">
          <h3>Project Description</h3>
          <p className="muted">{project.description}</p>
        </section>
      </div>

      <h2 style={{ marginTop: 14, marginBottom: 0 }}>Related Logs</h2>
      <div className="grid" style={{ marginTop: 14 }}>
        {logs.map((log) => (
          <div className="col-4" key={log.slug}>
            <LogCard log={log} />
          </div>
        ))}
      </div>
    </main>
  );
}
