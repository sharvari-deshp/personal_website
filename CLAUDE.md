# Sharvari's personal website, v2

React and TypeScript, built with Vite. The site was ported from plain HTML, CSS and JavaScript at the owner's request; it must still look exactly like that version.

Preview: `npm run dev`, then http://localhost:5173. Build: `npm run build` (output in `dist/`).

## Files

- `src/content.tsx`: all the text. Work, Clubs and Projects are lists of objects
- `src/App.tsx`: shows one section at a time from the URL hash (`#home`, `#work`, `#clubs`, `#projects`)
- `src/components/GitHubActivity.tsx`: draws the GitHub grid from `public/data/github.json`
- `src/icons.tsx`: the line icons (pin, cap, mail, and so on)
- `src/styles.css`: colors are variables at the top
- `scripts/update-github.mjs`: writes `public/data/github.json`; needs `GITHUB_TOKEN`
- `.github/workflows/deploy.yml`: refreshes the GitHub data, builds, and deploys to GitHub Pages on every push to main and once a day
- `public/resume/resume_sharvari_deshpande.pdf`: the Resume button opens this

## Design decisions already made

- Simple and straightforward. It must not look AI-generated or "vibe coded".
- Pure black background, Sora font, sage accent (`#a9d1a3`, with `#2a452b` behind the round link buttons).
- The home page holds only the intro, link buttons, GitHub grid, skills and education. Work, Clubs and Projects show only when their header is clicked. There is no Education header.
- GitHub grid uses GitHub's own greens. Under it: the last push and the yearly count, with no title.
- Skills are icons with the name underneath.
- Education has exactly five items: Purdue University, Computer Engineering, Math minor, Entrepreneurship and Innovation certificate, ENGR 132 teaching assistant. No statistics minor and no Dean's List.
- ML Researcher belongs under Work, not Clubs.
- Work and Clubs rows are numbered, expandable, and show skill icons.
- No gradients, glows, scroll animations, carousels, custom cursors or slogans.

## Still to do

- GitHub Pages: set Settings > Pages > Source to "GitHub Actions" before this reaches main.
- Replace the resume PDF: the current one lists the statistics minor and is missing OceanFirst Bank.
- Check three dates that differ between the v1 site (used here) and the resume: SEARCH ended Jan 2025 or is ongoing, EWI started Jan or Mar 2026, Viasat ended Dec 2024 or Jan 2025.
- Optional: add links or photos for EWI and the audio amplifier, and decide whether to list Chess_Lab or JobRec as projects.
