# Training Logbook — Hosting Guide

Static React app (Vite). No server or database — deploy anywhere that serves static files.

## GitHub Pages (recommended — already on chintan-za)

1. **Create a new repo** on GitHub named `training-logbook`
   (github.com/chintan-za → New repository → Name: `training-logbook`)

2. **Push this project:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/chintan-za/training-logbook.git
   git push -u origin main
   ```
   When prompted for a password, use your GitHub Personal Access Token.

3. **Deploy:**
   ```bash
   npm run deploy
   ```
   This runs `npm run build` then pushes the `dist` folder to a `gh-pages` branch.

4. **Enable Pages:** GitHub repo → Settings → Pages → Source: `gh-pages` branch → Save.

5. Live at **https://chintan-za.github.io/training-logbook/** within a minute or two.

**To update later:** edit files, then run `npm run deploy` again.

---

## Quick alternatives

**Netlify (drag and drop):**
1. `npm run build` — creates a `dist` folder
2. Go to app.netlify.com → drag the `dist` folder onto the page
3. Live immediately, no git needed

**Vercel:**
```bash
npx vercel
```
Follow the prompts — it auto-detects Vite.

---

## Editing the plan content

All content lives in `src/App.jsx`. The data arrays near the top of the file
(`carryPhases`, `raceCalendar`, `swimWeeks`, etc.) are where you'd change
exercises, weeks, notes, or race dates — no need to touch the UI code.
