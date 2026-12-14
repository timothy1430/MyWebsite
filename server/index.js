import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import profile from '../config/profile.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CLIENT_DIST = path.join(ROOT_DIR, 'client', 'dist');
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

/**
 * Health check endpoint
 */
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    stack: 'ERN (Express + React + Node.js)',
    timestamp: new Date().toISOString(),
  });
});

/**
 * Returns the full personal profile & résumé configuration
 */
app.get('/api/profile', (_req, res) => {
  res.json(profile);
});

/**
 * Lightweight search endpoint across projects, experience, skills, hobbies, and goals
 */
app.get('/api/search', (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const index = [
    ...profile.projects.map((p) => ({
      id: `project-${p.id}`,
      type: 'Project',
      title: p.title,
      subtitle: `${p.category} · ${p.year}`,
      description: p.summary,
      section: 'projects',
      itemId: p.id,
      searchText: `${p.title} ${p.category} ${p.summary} ${p.tech.join(' ')} ${p.year}`.toLowerCase(),
    })),
    ...profile.experience.map((e) => ({
      id: `exp-${e.id}`,
      type: 'Experience',
      title: `${e.role} — ${e.company}`,
      subtitle: e.period,
      description: e.summary,
      section: 'experience',
      itemId: e.id,
      searchText: `${e.role} ${e.company} ${e.summary} ${e.highlights.join(' ')} ${e.period}`.toLowerCase(),
    })),
    ...profile.education.map((ed) => ({
      id: `edu-${ed.id}`,
      type: 'Education',
      title: ed.degree,
      subtitle: `${ed.school} · ${ed.period}`,
      description: ed.notes,
      section: 'experience',
      itemId: ed.id,
      searchText: `${ed.degree} ${ed.school} ${ed.notes} ${ed.period}`.toLowerCase(),
    })),
    ...profile.skills.map((s) => ({
      id: `skill-${s.index}`,
      type: 'Skills',
      title: s.category,
      subtitle: s.items.slice(0, 4).join(', '),
      description: s.description,
      section: 'skills',
      itemId: s.index,
      searchText: `${s.category} ${s.description} ${s.items.join(' ')}`.toLowerCase(),
    })),
    ...profile.hobbies.map((h) => ({
      id: `hobby-${h.id}`,
      type: 'Hobby',
      title: h.title,
      subtitle: h.tag,
      description: h.description,
      section: 'hobbies',
      itemId: h.id,
      searchText: `${h.title} ${h.tag} ${h.description} ${h.current}`.toLowerCase(),
    })),
    ...profile.goals.map((g) => ({
      id: `goal-${g.id}`,
      type: 'Goal',
      title: g.title,
      subtitle: `${g.horizon} · ${g.status}`,
      description: g.description,
      section: 'goals',
      itemId: g.id,
      searchText: `${g.title} ${g.horizon} ${g.status} ${g.description} ${g.milestones.join(' ')}`.toLowerCase(),
    })),
  ];

  const results = rawQuery
    ? index.filter((entry) => entry.searchText.includes(rawQuery))
    : index.slice(0, 8);

  res.json({
    query: rawQuery,
    count: results.length,
    results: results.map(({ searchText: _omit, ...item }) => item),
  });
});

/**
 * Contact message submission endpoint (stores locally to server/messages.json)
 */
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (!cleanName || cleanName.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  }
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (!cleanMessage || cleanMessage.length < 5) {
    return res.status(400).json({ ok: false, error: 'Please write a short message (at least 5 characters).' });
  }

  const entry = {
    id: `msg_${Date.now()}`,
    name: cleanName.slice(0, 120),
    email: cleanEmail.slice(0, 160),
    message: cleanMessage.slice(0, 2000),
    receivedAt: new Date().toISOString(),
  };

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.unshift(entry);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
  } catch (err) {
    console.error('[contact] Failed to persist message:', err.message);
  }

  return res.status(201).json({
    ok: true,
    message: `Thanks, ${entry.name}! Your note has been received.`,
    id: entry.id,
  });
});

/**
 * Serve built React client in production if client/dist exists
 * (Synchronous setup avoids top-level await so LiteSpeed lsnode.js can load ESM cleanly)
 */
if (existsSync(path.join(CLIENT_DIST, 'index.html'))) {
  app.use(express.static(CLIENT_DIST));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    }
    return next();
  });
} else {
  // In development, Vite serves the React frontend on port 5173
  app.get('/', (_req, res) => {
    res.json({
      message: 'Personal Website Express API is running.',
      endpoints: ['/api/health', '/api/profile', '/api/search?q=react', 'POST /api/contact'],
      frontendDevUrl: 'http://localhost:5173',
    });
  });
}

app.listen(PORT, () => {
  console.log(`[API] Express server listening on http://localhost:${PORT}`);
});
