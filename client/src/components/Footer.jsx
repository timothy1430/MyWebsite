import { useState, useEffect } from 'react';
import { ArrowUpRight, X, Check } from 'lucide-react';

export default function Footer({
  basics,
  footer,
  socials,
  onNavigate,
  contactOpen,
  onOpenContact,
  onCloseContact,
}) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseContact();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, onCloseContact]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(basics.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${basics.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ state: 'error', text: data.error || 'Could not send message.' });
        return;
      }
      setStatus({ state: 'success', text: data.message });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        text: 'Unable to reach the Express API. Please check that the server is running.',
      });
    }
  };

  const year = new Date().getFullYear();

  return (
    <>
      <footer className="site-footer no-print">
        <div className="container">
          <div className="footer-grid">
            <div>
              <p className="footer-eyebrow">{footer.eyebrow}</p>
              <h2 className="footer-heading">{footer.heading}</h2>

              <div className="footer-email-row">
                <button
                  type="button"
                  className="footer-email-btn"
                  onClick={handleCopyEmail}
                  title="Click to copy email address"
                >
                  {basics.email}
                </button>
                {copied ? (
                  <span className="copy-badge">
                    <Check size={13} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                    Copied
                  </span>
                ) : (
                  <button type="button" className="footer-note-link" onClick={onOpenContact}>
                    <span>or send a note</span>
                    <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="footer-links-columns">
              <div className="footer-col">
                <button type="button" className="footer-link" onClick={() => onNavigate('projects')}>
                  Projects
                </button>
                <button type="button" className="footer-link" onClick={() => onNavigate('experience')}>
                  Experience
                </button>
                <button type="button" className="footer-link" onClick={() => onNavigate('skills')}>
                  Skills
                </button>
                <button type="button" className="footer-link" onClick={() => onNavigate('hobbies')}>
                  Hobbies
                </button>
                <button type="button" className="footer-link" onClick={() => onNavigate('goals')}>
                  Goals
                </button>
              </div>

              <div className="footer-col">
                <button type="button" className="footer-link" onClick={() => onNavigate('resume')}>
                  Résumé
                </button>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                  >
                    {s.label}
                  </a>
                ))}
                <button type="button" className="footer-link" onClick={onOpenContact}>
                  Contact
                </button>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {year} {footer.copyrightName}. All rights reserved.
            </span>
            <span>{basics.location}</span>
          </div>
        </div>
      </footer>

      {contactOpen && (
        <div
          className="modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseContact();
          }}
        >
          <div className="modal-panel" style={{ maxWidth: 480 }}>
            <div className="modal-body">
              <div className="modal-header-row">
                <div>
                  <span className="card-eyebrow">Say hello</span>
                  <h3 id="contact-modal-title" className="card-title" style={{ marginTop: 4, marginBottom: 0 }}>
                    Send a quick note
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={onCloseContact}
                  aria-label="Close contact dialog"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="card-description">
                Or email directly at{' '}
                <a href={`mailto:${basics.email}`} style={{ textDecoration: 'underline' }}>
                  {basics.email}
                </a>
                .
              </p>

              <form className="form-stack" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="text-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="text-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    className="text-area"
                    placeholder="Tell me about what you're working on..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {status.state === 'error' && (
                  <div className="form-feedback error" role="alert">
                    {status.text}
                  </div>
                )}

                {status.state === 'success' && (
                  <div className="form-feedback success" role="status">
                    {status.text}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                  <button type="button" className="btn-secondary" onClick={onCloseContact}>
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={status.state === 'submitting'}
                  >
                    {status.state === 'submitting' ? 'Sending...' : 'Send message'}
                    <ArrowUpRight size={14} className="arrow-icon" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
