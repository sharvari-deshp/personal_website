// GET /api/github: live GitHub activity for the home page grid.
// Vercel's CDN keeps each answer for 15 minutes, so GitHub is asked at most a few times an hour.
// Optional: set GITHUB_TOKEN in the Vercel project's environment variables to use GitHub's API.
import { getActivity } from './_github.js';

export default async function handler(req, res) {
  try {
    const data = await getActivity();
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    res.status(200).json(data);
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: String(error.message ?? error) });
  }
}
