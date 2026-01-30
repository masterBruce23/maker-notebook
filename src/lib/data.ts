import logsRaw from "@/data/logs.json";
import projectsRaw from "@/data/projects.json";
import toolsRaw from "@/data/tools.json";
import { Log, Project, ToolItem } from "@/lib/types";

export function getLogs(): Log[] {
  // newest first
  return (logsRaw as Log[]).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLogBySlug(slug: string): Log | undefined {
  return getLogs().find((l) => l.slug === slug);
}

export function getProjects(): Project[] {
  return (projectsRaw as Project[]).slice().sort((a, b) => (a.started < b.started ? 1 : -1));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getTools(): ToolItem[] {
  return toolsRaw as ToolItem[];
}

export function getLogsForProject(projectSlug: string): Log[] {
  return getLogs().filter((l) => (l.projectSlugs ?? []).includes(projectSlug));
}

export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}
