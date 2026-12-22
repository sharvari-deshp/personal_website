import type { Tool } from "../content";

// "python" means media/icons/python.svg; a name with an extension, like "excel.webp", is used as is.
export const iconSrc = (icon: string) => `media/icons/${icon.includes(".") ? icon : `${icon}.svg`}`;

// The row of small icons with names, under a job or project.
export default function Tools({ tools }: { tools: Tool[] | string }) {
  if (typeof tools === "string") return <p className="tools">{tools}</p>;
  return (
    <p className="tools">
      {tools.map((t) => (
        <span key={t.name}>
          {t.icon && <img src={iconSrc(t.icon)} alt="" />}
          {t.name}
        </span>
      ))}
    </p>
  );
}
