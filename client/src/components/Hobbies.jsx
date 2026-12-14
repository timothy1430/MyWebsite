import { Camera, Compass, Coffee, BookOpen, Music, Dumbbell, Gamepad2, Sparkles } from 'lucide-react';

const ICON_MAP = {
  camera: Camera,
  compass: Compass,
  coffee: Coffee,
  book: BookOpen,
  music: Music,
  fitness: Dumbbell,
  gaming: Gamepad2,
};

export default function Hobbies({ hobbies }) {
  return (
    <section id="hobbies" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Outside the desk</h2>
          <span className="section-link" style={{ cursor: 'default' }}>
            Hobbies &amp; interests
          </span>
        </div>

        <div className="grid-2">
          {hobbies.map((hobby) => {
            const Icon = ICON_MAP[hobby.icon] || Sparkles;
            return (
              <article key={hobby.id} className="surface-card">
                <div className="hobby-header">
                  <span className="hobby-icon-wrap" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.7} />
                  </span>
                  <span className="card-eyebrow">{hobby.tag}</span>
                </div>

                <h3 className="card-title">{hobby.title}</h3>
                <p className="card-description">{hobby.description}</p>

                {hobby.current && (
                  <div className="hobby-current">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{hobby.current}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
