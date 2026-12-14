export default function Skills({ skills }) {
  return (
    <section id="skills" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <span className="section-link" style={{ cursor: 'default' }}>
            Core toolkit
          </span>
        </div>

        <div className="grid-2">
          {skills.map((group) => (
            <div key={group.index} className="surface-card">
              <div className="card-top-row">
                <span className="card-eyebrow">
                  {group.index} / {group.category}
                </span>
              </div>

              <h3 className="card-title">{group.category}</h3>
              {group.description && <p className="skill-card-desc">{group.description}</p>}

              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
