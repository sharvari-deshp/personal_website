# Personal website

React and TypeScript, built with Vite.

- `src/content.tsx`: all the text: intro, skills, Work, Clubs and Projects
- `src/components/`: one file per part of the page (Header, Home, GitHubActivity, JobList, Projects)
- `src/styles.css`: styles. The two accent colors are at the top
- `public/media/`: the portrait, logos and skill icons
- `public/data/github.json`: GitHub activity, refreshed daily by `.github/workflows/deploy.yml`
- `public/resume/`: replace the PDF and keep the same file name

To run it locally: `npm install`, then `npm run dev` and open http://localhost:5173
