import type { Job } from "../content";
import { PlusIcon } from "../icons";
import Tools, { iconSrc } from "./Tools";

// Rows that open to show the details.
// timeline: numbered, oldest first by start date, linked by a line, with the current role
// (or the most recent one) open. Without it: no numbers, the order in content.tsx, first row open.
export default function JobList({ jobs, timeline = false }: { jobs: Job[]; timeline?: boolean }) {
  const ordered = timeline ? [...jobs].sort((a, b) => a.start.localeCompare(b.start)) : jobs;
  const currentIndex = ordered.findIndex((j) => j.current);
  const openIndex = !timeline ? 0 : currentIndex >= 0 ? currentIndex : ordered.length - 1;

  return (
    <div className={timeline ? "timeline" : "unnumbered"}>
      {ordered.map((job, i) => (
        <details key={job.title} className="job" open={i === openIndex}>
          <summary>
            {timeline && (
              <span className="number" aria-label={job.current ? `${i + 1}, current role` : undefined}>
                {i + 1}
              </span>
            )}
            <img className="logo" src={`media/logos/${job.logo}.png`} alt="" />
            <span className="title">
              <strong>{job.title}</strong>
              {job.org}
            </span>
            <span className="job-icons">
              {job.icons.map((t) => (t.icon ? <img key={t.name} src={iconSrc(t.icon)} alt={t.name} /> : t.name))}
            </span>
            <span className="date">{job.date}</span>
            <PlusIcon />
          </summary>
          <div className="job-body">
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {job.tools.length > 0 && <Tools tools={job.tools} />}
            {job.links?.map((link) => (
              <p key={link.href}>
                <a href={link.href}>{link.label}</a>
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
