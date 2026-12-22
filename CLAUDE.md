# Sharvari's personal website, v2

React and TypeScript, built with Vite. The site was ported from plain HTML, CSS and JavaScript at the owner's request; it must still look exactly like that version.

Preview: `npm run dev`, then http://localhost:5173. Build: `npm run build` (output in `dist/`).

## Files

- `src/content.tsx`: all the text. Work, Clubs and Projects are lists of objects
- `src/App.tsx`: shows one section at a time from the URL hash (`#home`, `#work`, `#clubs`, `#projects`)
- `src/components/GitHubActivity.tsx`: draws the GitHub grid from `/api/github`, falling back to `public/data/github.json`
- `src/icons.tsx`: the line icons (pin, cap, mail, and so on)
- `src/styles.css`: colors are variables at the top
- `api/github.js`: Vercel function that returns live GitHub activity (cached 15 minutes); the fetching code is in `api/_github.js`
- `scripts/update-github.mjs`: saves the fallback copy in `public/data/github.json` (`npm run github`)
- `vercel.json`: tells Vercel to build with Vite and serve `dist/`. The site is hosted on Vercel
- `public/resume/resume_sharvari_deshpande.pdf`: the Resume button opens this

## Design decisions already made

- Simple and straightforward. It must not look AI-generated or "vibe coded".
- Pure black background, Sora font, sage accent (`#a9d1a3`, with `#2a452b` behind the round link buttons).
- The home page holds only the intro, link buttons, GitHub grid, skills, certifications and education. Skills, Certifications and Education sit side by side in three columns. Work, Clubs and Projects show only when their header is clicked. There is no Education header.
- GitHub grid uses GitHub's own greens. Under it: the last push and the yearly count, with no title.
- Skills are icons with the name underneath.
- Education has exactly five items: Purdue University, Computer Engineering, Math minor, Entrepreneurship and Innovation certificate, ENGR 132 teaching assistant. No statistics minor and no Dean's List.
- ML Researcher belongs under Work, not Clubs.
- Work and Clubs rows are numbered, expandable, and show skill icons.
- Dates decided by the owner (keep them even where the resume differs): SEARCH/JARVIS ended Jan 2025, EWI is Mar to May 2026, OceanFirst is "Summer 2026".
- No gradients, glows, scroll animations, carousels, custom cursors or slogans.

## Still to do

- Optional: add a `GITHUB_TOKEN` environment variable in Vercel (a fine-grained token with no extra permissions) so the API uses GitHub's GraphQL API instead of reading the public contributions page.
- Optional: add links or photos for EWI and the audio amplifier, and decide whether to list Chess_Lab or JobRec as projects.
