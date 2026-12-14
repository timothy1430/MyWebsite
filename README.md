# Personal Website & Résumé (ERN Stack)

A calm, warm-minimalist personal website and printable résumé built with the **ERN stack** (**E**xpress + **R**eact + **N**ode.js).

## Features

- **Single editable config file** — Update [`config/profile.js`](./config/profile.js) to edit your bio, projects, experience, education, skills, hobbies, goals, and contact details across both the website and the printable résumé.
- **Minimalist editorial layout** — Clean warm alabaster light theme, refined charcoal dark theme, subtle borders, and uncluttered typography.
- **Light / Dark mode toggle** — Persisted in `localStorage` with zero flash on reload.
- **Quick Search (`Ctrl+K` / `⌘K`)** — Keyboard-navigable command palette for jumping to sections, opening projects, toggling theme, or opening the résumé.
- **Print-friendly Résumé view** — Dedicated résumé layout with a **Print / Save as PDF** button and dedicated `@media print` stylesheet.
- **Express API backend** — Serves `/api/profile`, `/api/search`, `/api/health`, and `POST /api/contact` (saves submitted messages locally to `server/messages.json`).

## Getting Started

```bash
# 1. Install root (Express) and client (React/Vite) dependencies
npm run install:all

# 2. Start Express API (port 5000) + React dev server (port 5173)
npm run dev
```

Open **http://localhost:5173** in your browser.

> **Windows PowerShell tip:** If PowerShell blocks `npm` scripts, use `npm.cmd run dev` (or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).

## Production Build

```bash
npm run build
npm start
```

Express automatically serves the built React app from `client/dist` alongside the `/api/*` endpoints on `http://localhost:5000`.

## Customizing Your Info

Open [`config/profile.js`](./config/profile.js) and replace the placeholder entries:

- `basics` — Name, handle, greeting, headline, bio, location, email
- `socials` — GitHub, LinkedIn, X / Twitter links
- `projects` — Selected work cards and case study modal details
- `experience` & `education` — Timeline entries and bullet highlights
- `skills` — Categorized toolkit groups
- `hobbies` — "Outside the desk" cards with current activity notes
- `goals` — Short-term, mid-term, and long-term milestones
