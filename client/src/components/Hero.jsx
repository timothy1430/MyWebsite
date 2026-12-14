import { Fragment } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ basics, onSeeWork, onSayHello }) {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <p className="hero-greeting">{basics.greeting}</p>
        <p className="hero-handle">{basics.handle}</p>

        <h1 className="hero-headline">
          {basics.headlineLines.map((line, i) => (
            <span key={i} className="hero-headline-line">
              {line}
            </span>
          ))}
        </h1>

        <p className="hero-bio">{basics.bio}</p>

        <div className="hero-actions">
          <button type="button" className="btn-primary" onClick={onSeeWork}>
            <span>{basics.primaryCta}</span>
            <ArrowUpRight size={15} className="arrow-icon" />
          </button>

          <button type="button" className="btn-ghost-link" onClick={onSayHello}>
            <span>{basics.secondaryCta}</span>
            <ArrowUpRight size={15} className="arrow-icon" />
          </button>
        </div>

        <div className="hero-roles" aria-label="Core roles">
          {basics.roles.map((role, idx) => (
            <Fragment key={role}>
              {idx > 0 && (
                <span className="hero-role-dot" aria-hidden="true">
                  ·
                </span>
              )}
              <span>{role}</span>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
