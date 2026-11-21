import type { ProjectSummary } from './api'

/** A project's latest activity: its last search or the last sync of any of its folders (ms; 0 = never). */
export function lastActive(p: ProjectSummary): number {
  let t = p.last_query_at ? Date.parse(p.last_query_at) || 0 : 0
  for (const s of p.sources || []) {
    if (s.last_sync) t = Math.max(t, Date.parse(s.last_sync) || 0)
  }
  return t
}

/** Most recently active first; projects with no activity keep the server's order at the end. */
export function byRecentActivity(projects: ProjectSummary[]): ProjectSummary[] {
  return [...projects].sort((a, b) => lastActive(b) - lastActive(a))
}
