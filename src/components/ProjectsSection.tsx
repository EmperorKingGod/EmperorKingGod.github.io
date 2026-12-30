import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem, SiteConfig } from '../types/site';
import { ProjectCover } from './ProjectCover';

interface ProjectsSectionProps {
  projects: SiteConfig['projects'];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.items.map((item) => item.category)));
    return ['全部', ...unique];
  }, [projects.items]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === '全部') return projects.items;
    return projects.items.filter((item) => item.category === selectedCategory);
  }, [projects.items, selectedCategory]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="section section-divider">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{projects.sectionLabel}</span>
          <h2 className="section-title">{projects.title}</h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="按项目类别筛选">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-btn${selectedCategory === category ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setActiveProject(project)}
              aria-label={`查看项目详情：${project.title}`}
            >
              <ProjectCover project={project} />

              <div className="project-body">
                <div className="project-top-meta">
                  <span>{project.role}</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{project.year}</span>
                </div>

                <h3 className="project-title">
                  <span>{project.title}</span>
                  <ArrowUpRight size={18} className="project-title-arrow" />
                </h3>

                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                <span className="section-label">
                  {activeProject.category} · {activeProject.year}
                </span>
                <h3 id="project-modal-title" style={{ margin: '2px 0 0', fontSize: '1.15rem' }}>
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveProject(null)}
                aria-label="关闭项目详情"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                <ProjectCover project={activeProject} />
              </div>

              <p style={{ marginTop: 18, marginBottom: 4, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                担任角色：{activeProject.role}
              </p>
              <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--text-primary)' }}>
                {activeProject.summary}
              </p>

              <div className="modal-metrics">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label} className="modal-metric-box">
                    <div className="modal-metric-val">{metric.value}</div>
                    <div className="modal-metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="case-section">
                <h4>01 / 问题与背景</h4>
                <p>{activeProject.challenge}</p>
              </div>

              <div className="case-section">
                <h4>02 / 核心方案</h4>
                <p>{activeProject.solution}</p>
              </div>

              <div className="case-section">
                <h4>03 / 成果与影响</h4>
                <p>{activeProject.impact}</p>
              </div>

              <div className="project-tags" style={{ marginBottom: 24 }}>
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="form-actions">
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <span>在线预览</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <Github size={15} />
                    <span>查看代码仓库</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
