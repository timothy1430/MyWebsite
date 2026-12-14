import { ArrowUpRight } from 'lucide-react';

function statusClass(status = '') {
  const lower = status.toLowerCase();
  if (lower.includes('plan')) return 'planned';
  if (lower.includes('ongoing')) return 'ongoing';
  return '';
}

export default function Goals({ goals, callout, onOpenResume, onOpenContact }) {
  return (
    <>
      <section id="goals" className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Goals</h2>
            <span className="section-link" style={{ cursor: 'default' }}>
              Where I&apos;m headed
            </span>
          </div>

          <div className="grid-3">
            {goals.map((goal) => (
              <article key={goal.id} className="surface-card goal-card">
                <div className="card-top-row">
                  <span className="card-eyebrow">{goal.horizon}</span>
                  <span className="goal-status">
                    <span className={`status-dot ${statusClass(goal.status)}`} aria-hidden="true" />
                    {goal.status}
                  </span>
                </div>

                <h3 className="card-title">{goal.title}</h3>
                <p className="card-description">{goal.description}</p>

                {goal.milestones?.length > 0 && (
                  <ul className="goal-milestones">
                    {goal.milestones.map((item, idx) => (
                      <li key={idx}>
                        <span className="milestone-dash" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="section-divider" />
      </div>

      <section className="callout-section">
        <div className="container">
          <p className="callout-eyebrow">{callout.eyebrow}</p>
          <h2 className="callout-heading">{callout.heading}</h2>
          <p className="callout-desc">{callout.description}</p>

          <div className="callout-actions">
            <button type="button" className="btn-primary" onClick={onOpenResume}>
              <span>{callout.buttonLabel}</span>
              <ArrowUpRight size={15} className="arrow-icon" />
            </button>
            <button type="button" className="btn-ghost-link" onClick={onOpenContact}>
              <span>Send a note</span>
              <ArrowUpRight size={15} className="arrow-icon" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
