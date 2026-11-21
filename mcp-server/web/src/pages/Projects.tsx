import { Inbox, Plug, RefreshCw, Upload } from 'lucide-react'
import type { Page } from '../App'
import type { ProjectSummary } from '../lib/api'
import { formatNumber } from '../lib/format'
import { useTick } from '../lib/server'
import { ProjectsTable } from '../components/ProjectsTable'
import { Spinner } from '../components/ui'

interface ProjectsProps {
  /** Already sorted, most recently active first. */
  projects: ProjectSummary[] | null
  onRefreshProjects: () => void
  onNavigate: (p: Page) => void
  onOpenProject: (id: string) => void
}

export function Projects({ projects, onRefreshProjects, onNavigate, onOpenProject }: ProjectsProps) {
  const now = useTick(20000)
  const chunks = (projects || []).reduce((s, p) => s + p.chunk_count, 0)
  const files = (projects || []).reduce((s, p) => s + (p.file_count || 0), 0)

  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
        <span className="id mono">
          {projects ? `${formatNumber(projects.length)} projects · ${formatNumber(chunks)} chunks · ${formatNumber(files)} files` : ''}
        </span>
        <div className="head-actions">
          <button className="btn" onClick={onRefreshProjects} title="Reload projects">
            <RefreshCw size={14} strokeWidth={1.7} /> Refresh
          </button>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>All projects</h2>
          <span className="hint">most recently active first</span>
        </div>
        <div className="panel-body flush">
          {projects === null ? (
            <div className="pad"><Spinner /></div>
          ) : projects.length === 0 ? (
            <div className="empty-state">
              <Inbox size={28} />
              <div><b>No projects yet.</b> Connect a machine — its agent indexes a project the first time it searches it.</div>
              <div className="empty-actions">
                <button className="btn primary" onClick={() => onNavigate('connect')}><Plug size={14} /> Connect a machine</button>
                <button className="btn" onClick={() => onNavigate('import')}><Upload size={14} /> Import a rag.db</button>
              </div>
            </div>
          ) : (
            <ProjectsTable projects={projects} now={now} onOpenProject={onOpenProject} onChanged={onRefreshProjects} />
          )}
        </div>
      </section>
    </>
  )
}
