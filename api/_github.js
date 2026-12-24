// Fetches public GitHub activity in the shape the site's grid expects:
//   { updated, year, yearTotal, lastPush: { repo, url, date } | null, days: { "YYYY-MM-DD": count } }
// Used by api/github.js (live, on Vercel) and scripts/update-github.mjs (saves a fallback copy).
// Files in api/ that start with "_" are not deployed as functions.

export const LOGIN = 'sharvari-deshp';
const TIME_ZONE = 'America/Indianapolis';

const localDate = (date) => new Date(date).toLocaleDateString('en-CA', { timeZone: TIME_ZONE });

function headers(token) {
  return { 'User-Agent': 'personal-website', ...(token && { Authorization: `Bearer ${token}` }) };
}

// With a token: GitHub's GraphQL API.
async function calendarFromApi(token) {
  const query = `query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar { weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: LOGIN } }),
  });
  const result = await response.json();
  if (!response.ok || result.errors) throw new Error(`GraphQL: ${JSON.stringify(result.errors ?? response.status)}`);
  const days = {};
  for (const week of result.data.user.contributionsCollection.contributionCalendar.weeks) {
    for (const day of week.contributionDays) days[day.date] = day.contributionCount;
  }
  return days;
}

// Without a token: the public contributions page that github.com/<user> shows.
// Each day is a <td data-date="..." id="..."> and its count is in a <tool-tip for="that id">.
async function calendarFromPage() {
  const response = await fetch(`https://github.com/users/${LOGIN}/contributions`, { headers: headers() });
  if (!response.ok) throw new Error(`contributions page: ${response.status}`);
  const html = await response.text();

  const counts = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d+)/);
    counts.set(m[1], n ? Number(n[1]) : 0);
  }
  const days = {};
  for (const m of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const date = m[0].match(/data-date="([^"]+)"/)?.[1];
    const id = m[0].match(/id="([^"]+)"/)?.[1];
    if (date) days[date] = counts.get(id) ?? 0;
  }
  if (Object.keys(days).length < 300) throw new Error('contributions page: could not read the calendar');
  return days;
}

// The repo pushed to most recently (any branch). Updates right away, unlike the events feed.
async function lastPush(token) {
  const url = `https://api.github.com/users/${LOGIN}/repos?sort=pushed&per_page=1`;
  let response = await fetch(url, { headers: headers(token) });
  // An expired or revoked token gets a 401; this endpoint is public, so ask again without it.
  if (response.status === 401 && token) response = await fetch(url, { headers: headers() });
  if (!response.ok) return null;
  const [repo] = await response.json();
  return repo ? { repo: repo.name, url: repo.html_url, date: localDate(repo.pushed_at) } : null;
}

// Uses the API when a token is set. If the token has expired or the API call fails for any
// other reason, falls back to reading the public contributions page.
async function calendar(token) {
  if (!token) return calendarFromPage();
  try {
    return await calendarFromApi(token);
  } catch (error) {
    console.warn(`GitHub API failed, reading the contributions page instead. ${error.message}`);
    return calendarFromPage();
  }
}

export async function getActivity(token = process.env.GITHUB_TOKEN) {
  const [days, push] = await Promise.all([calendar(token), lastPush(token)]);
  const today = localDate(Date.now());
  const year = Number(today.slice(0, 4));
  const yearTotal = Object.entries(days)
    .filter(([date]) => date.startsWith(`${year}-`))
    .reduce((sum, [, count]) => sum + count, 0);
  return { updated: today, year, yearTotal, lastPush: push, days };
}
