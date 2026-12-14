import { useState, useMemo, useEffect } from 'react';
import { ArrowUpRight, X, ExternalLink, Code2 } from 'lucide-react';

export default function Projects({ projects, selectedProject, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Selected work</h2>

          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="surface-card card-interactive"
              onClick={() => onSelectProject(project)}
            >
              <div className="card-top-row">
                <span className="card-eyebrow">
                  {project.category} / {project.index}
                </span>
                <ArrowUpRight size={16} className="card-arrow" />
              </div>

              <h3 className="card-title">{project.title}</h3>
              <p className="card-description">{project.summary}</p>

              <div className="tag-row">
                {project.tech.map((item) => (
                  <span key={item} className="tag-chip">
                    {item}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-body">
              <div className="modal-header-row">
                <div>
                  <span className="card-eyebrow">
                    {selectedProject.category} / {selectedProject.index} · {selectedProject.year}
                  </span>
                  <h3 id="project-modal-title" className="card-title" style={{ marginTop: 6, marginBottom: 0 }}>
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="card-description">{selectedProject.summary}</p>

              {selectedProject.problem && (
                <div className="project-detail-block">
                  <h4 className="project-detail-label">Problem</h4>
                  <p className="project-detail-text">{selectedProject.problem}</p>
                </div>
              )}

              {selectedProject.approach && (
                <div className="project-detail-block">
                  <h4 className="project-detail-label">Approach</h4>
                  <p className="project-detail-text">{selectedProject.approach}</p>
                </div>
              )}

              {selectedProject.impact && (
                <div className="project-detail-block">
                  <h4 className="project-detail-label">Outcome</h4>
                  <p className="project-detail-text">{selectedProject.impact}</p>
                </div>
              )}

              <div className="tag-row" style={{ paddingTop: 18 }}>
                {selectedProject.tech.map((t) => (
                  <span key={t} className="tag-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-modal-links">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink size={14} />
                    <span>Live preview</span>
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Code2 size={14} />
                    <span>Source code</span>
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
