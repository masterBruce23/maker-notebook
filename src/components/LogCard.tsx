import Link from "next/link";
import Badge from "@/components/Badge";
import { Log } from "@/lib/types";

function statusTone(status: Log["status"]) {
  if (status === "Fixed") return "good";
  if (status === "Monitoring" || status === "Workaround") return "warn";
  return "bad";
}

export default function LogCard({ log }: { log: Log }) {
  return (
    <div className="card">
      <Link href={`/logs/${log.slug}`}>
        <h3 style={{ marginBottom: 6 }}>{log.title}</h3>
        <p className="muted">{log.symptom}</p>

        <div className="badges">
          <Badge text={log.category} />
          <Badge text={log.system} />
          <Badge text={log.difficulty} />
          <Badge text={log.status} tone={statusTone(log.status)} />
          <Badge text={`$${log.cost}`} />
          <Badge text={`${log.minutes} min`} />
        </div>
      </Link>
    </div>
  );
}
