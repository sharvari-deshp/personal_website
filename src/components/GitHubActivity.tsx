import { useEffect, useState, type ReactNode } from "react";

// Live from /api/github (a Vercel function, see api/github.js). If that fails, or when running
// locally with `npm run dev`, the saved copy in public/data/github.json is used instead.
type Activity = {
  updated: string;
  year: number;
  yearTotal: number;
  lastPush: { repo: string; url: string; date: string } | null;
  days: Record<string, number>;
};

const GREENS = ["#1a1f26", "#0e4429", "#006d32", "#26a641", "#39d353"];
const WEEKS = 26;
const CELL = 8;
const STEP = 10.2;

function shade(count: number) {
  if (count === 0) return GREENS[0];
  if (count < 5) return GREENS[1];
  if (count < 10) return GREENS[2];
  if (count < 16) return GREENS[3];
  return GREENS[4];
}

function Contributions({ data }: { data: Activity }) {
  const end = new Date(data.updated + "T00:00:00Z");
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - end.getUTCDay() - (WEEKS - 1) * 7);

  const cells: ReactNode[] = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + i);
    if (day > end) break;

    const x = Math.floor(i / 7) * STEP;
    const y = 18 + (i % 7) * STEP;

    // Label a month above the first full week that starts in it.
    if (i % 7 === 0 && day.getUTCDate() <= 7 && i / 7 < WEEKS - 1) {
      const month = day.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
      cells.push(
        <text key={`m${i}`} x={x} y={10}>
          {month}
        </text>,
      );
    }

    const count = data.days[day.toISOString().slice(0, 10)] || 0;
    cells.push(<rect key={i} x={x} y={y} width={CELL} height={CELL} rx={2} fill={shade(count)} />);
  }

  return (
    <svg
      role="img"
      aria-label="Daily GitHub contributions for the last six months"
      viewBox={`0 0 ${WEEKS * STEP - 2.2} ${18 + 7 * STEP - 2.2}`}
    >
      {cells}
    </svg>
  );
}

export default function GitHubActivity() {
  const [data, setData] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const load = (url: string) =>
      fetch(url).then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<Activity>;
      });
    load("/api/github")
      .catch(() => load("data/github.json"))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  if (failed) return null;

  const pushDate =
    data?.lastPush &&
    new Date(data.lastPush.date + "T00:00:00Z").toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });

  return (
    <aside className="github" aria-label="GitHub activity">
      {data && <Contributions data={data} />}
      <p>
        {data?.lastPush && (
          <>
            Pushed to <a href={data.lastPush.url}>{data.lastPush.repo}</a> on {pushDate}.
            <br />
          </>
        )}
        {data && `${data.yearTotal} contributions so far in ${data.year}.`}
      </p>
    </aside>
  );
}
