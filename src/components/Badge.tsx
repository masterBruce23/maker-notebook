export default function Badge({ text, tone }: { text: string; tone?: "good" | "warn" | "bad" }) {
  const cls = tone ? `badge ${tone}` : "badge";
  return <span className={cls}>{text}</span>;
}
