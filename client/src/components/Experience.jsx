import { ArrowUpRight } from 'lucide-react';

export default function Experience({ experience, education, onOpenResume }) {
  return (
    <section id="experience" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <button type="button" className="section-link" onClick={onOpenResume}>
            <span>Full résumé</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="timeline-list">
          {experience.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-meta">
                <div className="timeline-period">{item.period}</div>
                {item.location && <div className="timeline-location">{item.location}</div>}
              </div>

              <div>
                <h3 className="timeline-role">
                  {item.role} <span className="timeline-company">· {item.company}</span>
                </h3>
                {item.summary && <p className="timeline-summary">{item.summary}</p>}
                {item.highlights?.length > 0 && (
                  <ul className="timeline-bullets">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        {education?.length > 0 && (
          <div className="education-subblock">
            <h3 className="subsection-label">Education</h3>
            <div className="timeline-list">
              {education.map((edu) => (
                <article key={edu.id} className="timeline-item">
                  <div className="timeline-meta">
                    <div className="timeline-period">{edu.period}</div>
                  </div>
                  <div>
                    <h4 className="timeline-role">
                      {edu.degree} <span className="timeline-company">· {edu.school}</span>
                    </h4>
                    {edu.notes && <p className="timeline-summary">{edu.notes}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
