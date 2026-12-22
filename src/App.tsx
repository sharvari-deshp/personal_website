import { useEffect, useState } from "react";
import { clubs, work } from "./content";
import Header, { sections, type Section } from "./components/Header";
import Home from "./components/Home";
import JobList from "./components/JobList";
import Projects from "./components/Projects";

// Show one section at a time, based on the #hash in the address bar.
function readHash(): Section {
  const wanted = window.location.hash.slice(1);
  return (sections as readonly string[]).includes(wanted) ? (wanted as Section) : "home";
}

export default function App() {
  const [section, setSection] = useState(readHash);

  useEffect(() => {
    const onHash = () => {
      setSection(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="page">
      <Header current={section} />
      <main>
        {section === "home" && (
          <section id="home">
            <Home />
          </section>
        )}
        {section === "work" && (
          <section id="work">
            <h2>Work Experience</h2>
            <JobList jobs={work} timeline />
          </section>
        )}
        {section === "clubs" && (
          <section id="clubs">
            <h2>Clubs and Organizations</h2>
            <JobList jobs={clubs} />
          </section>
        )}
        {section === "projects" && (
          <section id="projects">
            <h2>Projects</h2>
            <Projects />
          </section>
        )}
      </main>
    </div>
  );
}
