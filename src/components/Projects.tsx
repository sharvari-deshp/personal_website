import { projects } from "../content";
import { PlusIcon } from "../icons";
import Tools from "./Tools";

export default function Projects() {
  return (
    <>
      {projects.map((p) => (
        <article key={p.name} className="project">
          <img src={`media/logos/${p.logo}.png`} alt="" />
          <div>
            <header>
              <h3>{p.name}</h3>
              <span className="date">{p.date}</span>
            </header>
            <p>{p.summary}</p>
            <Tools tools={p.tools} />
            <details>
              <summary>
                <PlusIcon />
                How it works
              </summary>
              <ul>
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
            {p.links?.map((link) => (
              <p key={link.href}>
                <a href={link.href}>{link.label}</a>
              </p>
            ))}
          </div>
        </article>
      ))}
    </>
  );
}
