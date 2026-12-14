import { ArrowLeft, Printer } from 'lucide-react';

export default function ResumeView({ profile, onBack }) {
  const { basics, socials, experience, education, projects, skills, hobbies, goals } = profile;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="resume-wrapper">
      <div className="container">
        <div className="resume-toolbar no-print">
          <button type="button" className="btn-secondary" onClick={onBack}>
            <ArrowLeft size={15} />
            <span>Back to website</span>
          </button>

          <button type="button" className="btn-primary" onClick={handlePrint}>
            <Printer size={15} />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        <article className="resume-sheet" aria-label="Printable résumé">
          {/* Header */}
          <header className="resume-top">
            <div>
              <h1 className="resume-name">{basics.name}</h1>
              <p className="resume-subtitle">
                {basics.roles.join(' · ')} — {basics.location}
              </p>
            </div>

            <div className="resume-contact-list">
              <a href={`mailto:${basics.email}`}>{basics.email}</a>
              {basics.website && <span>{basics.website}</span>}
              {socials.slice(0, 2).map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.handle || s.label}
                </a>
              ))}
            </div>
          </header>

          {/* Summary */}
          <div className="resume-block">
            <h2 className="resume-block-title">Profile</h2>
            <p className="card-description" style={{ fontSize: '0.9rem' }}>
              {basics.bio}
            </p>
          </div>

          {/* Experience */}
          <div className="resume-block">
            <h2 className="resume-block-title">Experience</h2>
            {experience.map((item) => (
              <div key={item.id} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">
                    {item.role} — {item.company}
                  </h3>
                  <span className="resume-entry-date">
                    {item.period}
                    {item.location ? ` · ${item.location}` : ''}
                  </span>
                </div>
                {item.summary && <p className="resume-entry-sub">{item.summary}</p>}
                {item.highlights?.length > 0 && (
                  <ul className="resume-bullets">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Selected Projects */}
          <div className="resume-block">
            <h2 className="resume-block-title">Selected Projects</h2>
            {projects.map((p) => (
              <div key={p.id} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">
                    {p.title}{' '}
                    <span style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                      ({p.tech.join(', ')})
                    </span>
                  </h3>
                  <span className="resume-entry-date">{p.year}</span>
                </div>
                <p className="resume-entry-sub">{p.summary}</p>
                {p.impact && (
                  <ul className="resume-bullets">
                    <li>{p.impact}</li>
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="resume-block">
            <h2 className="resume-block-title">Skills</h2>
            <div className="resume-skills-list">
              {skills.map((group) => (
                <div key={group.index} className="resume-skill-row">
                  <strong>{group.category}:</strong> {group.items.join(', ')}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          {education?.length > 0 && (
            <div className="resume-block">
              <h2 className="resume-block-title">Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className="resume-entry">
                  <div className="resume-entry-head">
                    <h3 className="resume-entry-title">
                      {edu.degree} — {edu.school}
                    </h3>
                    <span className="resume-entry-date">{edu.period}</span>
                  </div>
                  {edu.notes && <p className="resume-entry-sub">{edu.notes}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Goals & Interests */}
          <div className="resume-block">
            <h2 className="resume-block-title">Goals &amp; Interests</h2>
            <div className="resume-skills-list">
              <div className="resume-skill-row">
                <strong>Current Focus:</strong> {goals.map((g) => g.title).join(' · ')}
              </div>
              <div className="resume-skill-row">
                <strong>Interests:</strong> {hobbies.map((h) => h.title).join(' · ')}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
