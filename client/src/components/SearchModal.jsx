import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchModal({
  open,
  profile,
  theme,
  onClose,
  onNavigate,
  onSelectProject,
  onToggleTheme,
  onOpenContact,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo(() => {
    if (!profile) return [];

    const actions = [
      {
        id: 'act-resume',
        group: 'Quick actions',
        type: 'Action',
        title: 'Open Printable Résumé',
        subtitle: 'View and save a clean PDF résumé',
        searchText: 'resume cv pdf print download',
        run: () => onNavigate('resume'),
      },
      {
        id: 'act-theme',
        group: 'Quick actions',
        type: 'Action',
        title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`,
        subtitle: 'Toggle color theme',
        searchText: 'theme dark light mode toggle appearance',
        run: () => onToggleTheme(),
      },
      {
        id: 'act-contact',
        group: 'Quick actions',
        type: 'Action',
        title: 'Send a note / Contact',
        subtitle: profile.basics.email,
        searchText: `contact email message hello ${profile.basics.email}`,
        run: () => onOpenContact(),
      },
    ];

    const sections = [
      { id: 'sec-home', title: 'Home', subtitle: 'Intro & overview', target: 'home' },
      { id: 'sec-projects', title: 'Projects', subtitle: 'Selected work & case studies', target: 'projects' },
      { id: 'sec-experience', title: 'Experience & Education', subtitle: 'Work timeline and background', target: 'experience' },
      { id: 'sec-skills', title: 'Skills', subtitle: 'Technical stack & core strengths', target: 'skills' },
      { id: 'sec-hobbies', title: 'Hobbies', subtitle: 'Outside the desk', target: 'hobbies' },
      { id: 'sec-goals', title: 'Goals', subtitle: 'Short-term, mid-term & long-term vision', target: 'goals' },
    ].map((s) => ({
      ...s,
      group: 'Sections',
      type: 'Section',
      searchText: `${s.title} ${s.subtitle}`.toLowerCase(),
      run: () => onNavigate(s.target),
    }));

    const content = [
      ...profile.projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Content',
        type: 'Project',
        title: p.title,
        subtitle: `${p.category} · ${p.tech.join(', ')}`,
        searchText: `${p.title} ${p.category} ${p.summary} ${p.tech.join(' ')} ${p.year}`.toLowerCase(),
        run: () => {
          onNavigate('projects');
          onSelectProject(p);
        },
      })),
      ...profile.experience.map((e) => ({
        id: `exp-${e.id}`,
        group: 'Content',
        type: 'Experience',
        title: `${e.role} · ${e.company}`,
        subtitle: e.period,
        searchText: `${e.role} ${e.company} ${e.summary} ${e.highlights.join(' ')} ${e.period}`.toLowerCase(),
        run: () => onNavigate('experience'),
      })),
      ...profile.skills.map((s) => ({
        id: `skill-${s.index}`,
        group: 'Content',
        type: 'Skills',
        title: s.category,
        subtitle: s.items.join(', '),
        searchText: `${s.category} ${s.description} ${s.items.join(' ')}`.toLowerCase(),
        run: () => onNavigate('skills'),
      })),
      ...profile.hobbies.map((h) => ({
        id: `hobby-${h.id}`,
        group: 'Content',
        type: 'Hobby',
        title: h.title,
        subtitle: `${h.tag} · ${h.current || h.description}`,
        searchText: `${h.title} ${h.tag} ${h.description} ${h.current || ''}`.toLowerCase(),
        run: () => onNavigate('hobbies'),
      })),
      ...profile.goals.map((g) => ({
        id: `goal-${g.id}`,
        group: 'Content',
        type: 'Goal',
        title: g.title,
        subtitle: `${g.horizon} · ${g.status}`,
        searchText: `${g.title} ${g.horizon} ${g.status} ${g.description} ${g.milestones.join(' ')}`.toLowerCase(),
        run: () => onNavigate('goals'),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) {
      return [...actions, ...sections, ...content.slice(0, 4)];
    }

    return [...actions, ...sections, ...content].filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.searchText.includes(q)
    );
  }, [profile, query, theme, onNavigate, onSelectProject, onToggleTheme, onOpenContact]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[selectedIndex]) {
        e.preventDefault();
        const chosen = items[selectedIndex];
        onClose();
        chosen.run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, items, selectedIndex, onClose]);

  if (!open) return null;

  let lastGroup = null;

  return (
    <div
      className="modal-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel search-panel">
        <div className="search-input-wrap">
          <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search projects, skills, experience, hobbies, goals..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="modal-close-btn"
            style={{ width: 26, height: 26 }}
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={14} />
          </button>
        </div>

        <div className="search-results-list" role="listbox">
          {items.length === 0 ? (
            <div className="search-empty">No matching results for &ldquo;{query}&rdquo;.</div>
          ) : (
            items.map((item, index) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <div key={item.id}>
                  {showGroup && <div className="search-group-label">{item.group}</div>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === selectedIndex}
                    className={`search-item${index === selectedIndex ? ' selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                  >
                    <div className="search-item-main">
                      <div className="search-item-title">{item.title}</div>
                      <div className="search-item-sub">{item.subtitle}</div>
                    </div>
                    <span className="search-item-type">{item.type}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="search-footer">
          <span>↑↓ Navigate · Enter Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
