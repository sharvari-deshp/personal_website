// Everything the site says. Edit here to change the text.
import type { ReactNode } from "react";

// A tool shows as an icon from media/icons/, or as plain text when it has no icon.
export type Tool = { name: string; icon?: string };

const python = { name: "Python", icon: "python" };
const matlab = { name: "MATLAB", icon: "matlab" };
const spark = { name: "Spark", icon: "apachespark" };
const databricks = { name: "Databricks", icon: "databricks" };
const azureDevOps = { name: "Azure DevOps", icon: "azuredevops" };
const sql = { name: "SQL", icon: "sql" };
const unity = { name: "Unity", icon: "unity" };
const csharp = { name: "C#", icon: "csharp" };
const r = { name: "R", icon: "r" };

export const profile = {
  name: "Sharvari Deshpande",
  intro:
    "Computer engineering student in Purdue\u2019s Honors College. I work on data pipelines, machine learning and circuits, and I\u2019m interested in software development and entrepreneurship.",
  location: "West Lafayette, Indiana",
  graduation: "Graduating May 2027",
  email: "deshpa52@purdue.edu",
  github: "https://github.com/sharvari-deshp",
  linkedin: "https://www.linkedin.com/in/sharvarimdeshpande/",
  resume: "resume/resume_sharvari_deshpande.pdf",
};

export const skills: Tool[] = [
  python,
  { name: "JavaScript", icon: "javascript" },
  { name: "C", icon: "c" },
  { name: "C++", icon: "cplusplus" },
  csharp,
  r,
  sql,
  matlab,
  databricks,
  spark,
  azureDevOps,
  { name: "scikit-learn", icon: "scikitlearn" },
  unity,
  { name: "Git", icon: "git" },
];

export type Job = {
  logo: string;
  title: string;
  org: string;
  date: string;
  // icons: shown in the row. tools: shown under the bullets (leave empty to hide).
  icons: Tool[];
  tools: Tool[];
  points: string[];
  link?: { href: string; label: string };
};

export const work: Job[] = [
  {
    logo: "purdue",
    title: "Undergraduate ML Researcher",
    org: "Purdue University",
    date: "Jan 2026 to now",
    icons: [python, matlab],
    tools: [python, matlab],
    points: [
      "Developed step detection algorithms in Python and MATLAB using Fourier analysis, signal filtering and ML feature engineering, on 1M+ sensor data points across experimental cycles.",
      "Reviewed academic literature on computational gait analysis to guide the algorithm design.",
      "Present weekly findings to mentors and fellow researchers.",
    ],
    link: { href: "https://www.purdue.edu", label: "Purdue University website" },
  },
  {
    logo: "oceanfirst",
    title: "Data Engineering Intern",
    org: "OceanFirst Bank",
    date: "Summer 2026",
    icons: [python, spark, databricks, azureDevOps, sql],
    tools: [python, spark, databricks, azureDevOps, sql],
    points: [
      "Built Databricks pipelines and scheduled jobs in Python and PySpark to run ETL on Azure DevOps user health-check data and datasets ingested through Azure Data Factory.",
      "Added fail-safe data-quality and monitoring alerts with YAML pipeline configurations and SQL validation logic, so failed or incomplete daily data is caught before downstream use.",
      "Shared progress and findings with the Data and Engineering teams every week.",
    ],
    link: { href: "https://oceanfirst.com", label: "OceanFirst Bank website" },
  },
  {
    logo: "hawaiianelectric",
    title: "Engineering Intern",
    org: "Hawaiian Electric",
    date: "Summer 2025",
    icons: [python, sql, spark, databricks],
    tools: [python, sql, spark, databricks],
    points: [
      "Applied Ward\u2019s linkage clustering and Dynamic Time Warping in Python, SQL and Apache Spark to raw voltage data, uncovering overvoltage trends to improve monitoring.",
      "Led RTU replacement efforts at Kawailani Electrical Substation, doing circuit analysis and editing CAD wiring diagrams.",
      "Worked with engineers and contractors to track progress and manage timelines.",
    ],
    link: { href: "https://www.hawaiianelectric.com", label: "Hawaiian Electric website" },
  },
  {
    logo: "purdue",
    title: "Undergraduate Data Analyst",
    org: "Purdue University",
    date: "Oct 2023 to May 2025",
    icons: [{ name: "Excel" }],
    tools: [],
    points: [
      "Ran ETL in Excel to keep Purdue\u2019s student admissions datasets accurate for college ranking platforms such as U.S. News.",
      "Used PivotTables and advanced formulas to pull out insights.",
      "Reviewed findings with Purdue\u2019s Director of Data Analytics and Information.",
    ],
    link: { href: "https://www.purdue.edu", label: "Purdue University website" },
  },
];

export const clubs: Job[] = [
  {
    logo: "nasa",
    title: "Frontend Software Developer, Team JARVIS",
    org: "SEARCH of Purdue",
    date: "Aug 2023 to Jan 2025",
    icons: [unity, csharp, python],
    tools: [unity, csharp, python],
    points: [
      "Built an interactive task list in Unity with C# and Python that manages and simulates an astronaut\u2019s command system during the Artemis missions.",
      "Co-authored the proposal for an autonomous rover and AR astronaut interface, contributing to optimal pathfinding and camera- and LiDAR-based localization.",
      "Team JARVIS received the \u201cPay It Forward\u201d award for its contributions and STEM outreach, and a mission flag that orbited the Moon aboard Artemis I.",
    ],
  },
  {
    logo: "purduedatamine",
    title: "Data Science Researcher, Viasat",
    org: "Purdue Data Mine",
    date: "Aug to Dec 2024",
    icons: [python, r],
    tools: [python, r],
    points: [
      "Co-developed and automated a pipeline in Python and R to collect and clean satellite data from the DiscosWeb API for geospatial analysis.",
      "Co-presented the findings to Viasat representatives.",
    ],
    link: { href: "https://datamine.purdue.edu", label: "Purdue Data Mine website" },
  },
];

export type Project = {
  logo: string;
  name: string;
  date: string;
  summary: ReactNode;
  // A list of tools with icons, or one line of plain text.
  tools: Tool[] | string;
  points: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    logo: "truthdrift",
    name: "TruthDrift",
    date: "Apr to May 2026",
    summary:
      "Paste in AI-generated text and it tells you, sentence by sentence, which claims look made up and how confident it is.",
    tools: [python, { name: "scikit-learn", icon: "scikitlearn" }, { name: "NumPy", icon: "numpy" }, { name: "Streamlit", icon: "streamlit" }],
    points: [
      "ML model using TF-IDF, Jaccard similarity and cosine similarity features.",
      "Streamlit interface with per-sentence predictions and confidence scores.",
      "Removing low-value GloVe embeddings improved accuracy by around 10%.",
    ],
    link: { href: "https://github.com/sharvari-deshp/TruthDrift", label: "Code on GitHub" },
  },
  {
    logo: "ewi",
    name: "EWI",
    date: "Jan to May 2026",
    summary: "A fully functional electronic wind instrument on an RP2350 microcontroller, designed and built by a team I captained.",
    tools: [{ name: "C", icon: "c" }, { name: "RP2350", icon: "raspberrypi" }],
    points: [
      "Tremolo in embedded C over I2C to an AD5693 DAC, with GPIO button control.",
      "SPI-driven LCD that renders \u201cEWI\u201d in custom pixel art lettering.",
    ],
  },
  {
    logo: "audioamp",
    name: "Audio amplifier",
    date: "Apr to May 2025",
    summary: (
      <>
        An analog equalizer with adjustable bass, mid-range and treble, using RC filters and{" "}
        <span className="nowrap">op-amps</span>.
      </>
    ),
    tools: "SPICE, op-amps, oscilloscope",
    points: [
      "Simulated and validated the full circuit in SPICE before building it.",
      "Measured frequency response and output power on an oscilloscope.",
    ],
  },
];
