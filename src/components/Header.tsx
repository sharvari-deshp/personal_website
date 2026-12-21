import { profile } from "../content";

export const sections = ["home", "work", "clubs", "projects"] as const;
export type Section = (typeof sections)[number];

const labels: Record<Section, string> = { home: "Home", work: "Work", clubs: "Clubs", projects: "Projects" };

export default function Header({ current }: { current: Section }) {
  return (
    <header className="site-header">
      <a className="name" href="#home">
        {profile.name}
      </a>
      <nav aria-label="Sections">
        {sections.map((id) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "page" : undefined}>
            {labels[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
