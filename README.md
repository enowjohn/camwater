# CamAqua — Water & Sanitation Tracker for Cameroon

A community platform where residents report water access and sanitation
problems (broken boreholes, contaminated sources, missing toilets, flooding,
etc.), upvote issues that affect them, and track progress on a public
dashboard.

## Pages

1. **Home** — overview, live stats, problem context, how it works
2. **Report an issue** — submission form (title, type, region, town, description)
3. **Regional map** — clickable region tiles showing report density per region
4. **Resources** — water-safety tips, organisation directory, FAQ
5. **Community board** — browse, filter, sort, and upvote reports
6. **Dashboard** — charts (by region, by type, by status) + status management
7. **About** — project background, mission, sources

Data is stored in the browser's `localStorage`, seeded with example reports
so the site looks active immediately. No backend is required for this demo.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder containing the static site.

## Free hosting options

### Option A — Netlify (drag and drop, easiest)
1. Run `npm run build`.
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder onto the page. Netlify gives you a live URL instantly.
4. (Optional) Create a free Netlify account to get a custom subdomain and
   automatic redeploys from GitHub.

### Option B — Vercel
1. Push this project to a GitHub repository.
2. Go to https://vercel.com, sign in with GitHub, click "New Project", and
   import the repo.
3. Vercel auto-detects Vite. Build command: `npm run build`, output
   directory: `dist`. Click Deploy.

### Option C — GitHub Pages
1. Push this project to a GitHub repository.
2. In `vite.config.js`, set `base: '/your-repo-name/'`.
3. Run `npm run build`.
4. Install `gh-pages`: `npm install -D gh-pages`
5. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
6. Run `npm run build && npm run deploy`
7. In your repo Settings → Pages, set the source to the `gh-pages` branch.

### Option D — Cloudflare Pages
1. Push to GitHub.
2. Go to https://pages.cloudflare.com, connect the repo.
3. Build command: `npm run build`, output directory: `dist`. Deploy.

All four options are free for personal/small projects.

## Notes for a real-world deployment

- Replace `localStorage` in `src/data/store.js` with a real backend (e.g.
  Supabase, Firebase, or a small Express + database API) so reports are
  shared across all users.
- Add authentication for the dashboard's status-management controls so only
  verified coordinators can change report status.
- Connect to real organisation contact info and verify hotline numbers
  periodically.
