import type { Job } from "../content";
import { PlusIcon } from "../icons";
import Tools, { iconSrc } from "./Tools";

// Numbered rows that open to show the details. The first one starts open.
export default function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <>
      {jobs.map((job, i) => (
        <details key={job.title} className="job" open={i === 0}>
          <summary>
            <span className="number">{i + 1}</span>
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
            {job.link && (
              <p>
                <a href={job.link.href}>{job.link.label}</a>
              </p>
            )}
          </div>
        </details>
      ))}
    </>
  );
}
