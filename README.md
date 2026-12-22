# Personal website

React and TypeScript, built with Vite, hosted on Vercel.

- `src/content.tsx`: all the text: intro, skills, Work, Clubs and Projects
- `src/components/`: one file per part of the page (Header, Home, GitHubActivity, JobList, Projects)
- `src/styles.css`: styles. The two accent colors are at the top
- `public/media/`: the portrait, logos and skill icons
- `api/github.js`: Vercel function that serves live GitHub activity to the grid
- `public/data/github.json`: fallback copy of that activity (`npm run github` refreshes it)
- `public/resume/`: replace the PDF and keep the same file name

Website Link: [sharvarid.vercel.app](https://sharvarid.vercel.app)

To run it locally: `npm install`, then `npm run dev` and open http://localhost:5173.
