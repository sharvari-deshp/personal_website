// Saves a copy of the GitHub activity to public/data/github.json.
// The live site reads /api/github; this file is only the fallback if that request fails
// (and what `npm run dev` shows, since the API only runs on Vercel).
// Run: npm run github   (works without a token; set GITHUB_TOKEN to use GitHub's API instead)
import { writeFile } from 'node:fs/promises';
import { getActivity } from '../api/_github.js';

const data = await getActivity();
await writeFile('public/data/github.json', JSON.stringify(data, null, 1) + '\n');
console.log(`${data.yearTotal} contributions in ${data.year}, last push: ${data.lastPush?.repo}`);
