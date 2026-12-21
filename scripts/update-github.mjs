// Saves public GitHub activity to public/data/github.json.
// Run by .github/workflows/deploy.yml before each build, which provides GITHUB_TOKEN.
// To run it locally: GITHUB_TOKEN=<a token> npm run github
import { readFile, writeFile } from 'node:fs/promises';

const LOGIN = 'sharvari-deshp';
const TIME_ZONE = 'America/Indianapolis';
const FILE = 'public/data/github.json';

const headers = {
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  'User-Agent': LOGIN,
};
const localDate = (date) => new Date(date).toLocaleDateString('en-CA', { timeZone: TIME_ZONE });

const today = localDate(Date.now());
const year = Number(today.slice(0, 4));

const query = `query ($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    recent: contributionsCollection {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
    thisYear: contributionsCollection(from: $from, to: $to) {
      contributionCalendar { totalContributions }
    }
  }
}`;

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers,
  body: JSON.stringify({
    query,
    variables: { login: LOGIN, from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
  }),
});
const result = await response.json();
if (!response.ok || result.errors) throw new Error(JSON.stringify(result.errors ?? result));

const { recent, thisYear } = result.data.user;
const days = {};
for (const week of recent.contributionCalendar.weeks) {
  for (const day of week.contributionDays) {
    if (day.contributionCount > 0) days[day.date] = day.contributionCount;
  }
}

// The events feed only goes back a few weeks, so keep the last known push when it has none.
const previous = JSON.parse(await readFile(FILE, 'utf8'));
let lastPush = previous.lastPush;
const events = await fetch(`https://api.github.com/users/${LOGIN}/events/public?per_page=100`, { headers });
if (events.ok) {
  // The daily commit from this workflow belongs to github-actions[bot], so it is not in this feed.
  const push = (await events.json()).find((e) => e.type === 'PushEvent');
  if (push) {
    lastPush = {
      repo: push.repo.name.split('/')[1],
      url: `https://github.com/${push.repo.name}`,
      date: localDate(push.created_at),
    };
  }
}

const data = {
  updated: today,
  year,
  yearTotal: thisYear.contributionCalendar.totalContributions,
  lastPush,
  days,
};
await writeFile(FILE, JSON.stringify(data, null, 1) + '\n');
console.log(`${data.yearTotal} contributions in ${year}, last push: ${lastPush?.repo}`);
