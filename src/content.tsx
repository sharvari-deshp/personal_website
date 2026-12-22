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
const excel = { name: "Excel", icon: "excel.webp" };

export const profile = {
  name: "Sharvari Deshpande",
  intro:
    "Hi! I'm a computer engineering student in Purdue\u2019s Honors College. I work on data pipelines, machine learning and circuits, and I\u2019m interested in software and entrepreneurship.",
  location: "West Lafayette, Indiana",
  graduation: "Graduating May 2027",
  email: "sharvari.deshp@gmail.com",
  github: "https://github.com/sharvari-deshp",
  linkedin: "https://www.linkedin.com/in/sharvarimdeshpande/",
  resume: "resume/resume_sharvari_deshpande.pdf",
};

// Languages first, then frameworks and tools. Within each group, ranked by how many
// Work, Clubs and Projects entries use it; ties go to the more recent.
export const skills: Tool[] = [
  python,
  sql,
  { name: "JavaScript", icon: "javascript" },
  matlab,
  { name: "C", icon: "c" },
  csharp,
  r,
  spark,
  databricks,
  azureDevOps,
  { name: "React", icon: "react" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "scikit-learn", icon: "scikitlearn" },
  { name: "NumPy", icon: "numpy" },
  { name: "Streamlit", icon: "streamlit" },
];

// Shown under Skills on the home page (badge images in media/logos/).
export const certifications = [
  { name: "Cloud Practitioner", issuer: "AWS Certified", year: "2026", image: "aws_cloud" },
  { name: "AI Practitioner", issuer: "AWS Certified", year: "2026", image: "aws_ai" },
];

export type Job = {
  logo: string;
  title: string;
  org: string;
  date: string;
  // Start month as YYYY-MM. Rows are listed oldest first by this, so the timeline reads forward in time.
  start: string;
  // The role you're in now. Its row starts open.
  current?: boolean;
  // icons: shown in the row. tools: shown under the bullets (leave empty to hide).
  icons: Tool[];
  tools: Tool[];
  points: string[];
  links?: { href: string; label: string }[];
};

export const work: Job[] = [
  {
    logo: "oceanfirst",
    title: "Data Engineering Intern",
    org: "OceanFirst Bank",
    date: "Summer 2026",
    start: "2026-06",
    icons: [python, spark, databricks, azureDevOps, sql],
    tools: [python, spark, databricks, azureDevOps, sql],
    points: [
      "Created 4 automated data-quality alerts across 3 production pipelines that notify the department of issues.",
      "Developed a \u201cHealth Check\u201d Databricks pipeline that transforms 7 Parquet files into 10 Gold-layer tables (1M+ rows) using medallion architecture in Python and SQL, powering a dashboard used by 25+ team members.",
      "Tracked project progress and reported findings through Azure DevOps boards, work items and sprint updates.",
    ],
  },
  {
    logo: "hawaiianelectric",
    title: "Engineering Intern",
    org: "Hawaiian Electric",
    date: "Summer 2025",
    start: "2025-06",
    icons: [python, sql, spark, databricks],
    tools: [python, sql, spark, databricks],
    points: [
      "Applied ML methods such as Ward\u2019s linkage clustering and Dynamic Time Warping in Python, SQL and Apache Spark (Databricks) to raw voltage data, uncovering overvoltage trends to enhance monitoring.",
      "Led the RTU replacement plan at Kawailani Electrical Substation by editing wiring diagrams via circuit analysis.",
      "Collaborated with engineers and contractors to monitor progress and manage project timelines.",
    ],
  },
  {
    logo: "purdue",
    title: "Undergraduate Data Analyst",
    org: "Purdue University",
    date: "Oct 2023 to May 2025",
    start: "2023-10",
    icons: [excel],
    tools: [excel],
    points: [
      "Ran ETL in Excel to keep Purdue\u2019s student admissions datasets accurate for college ranking platforms such as U.S. News.",
      "Used PivotTables and advanced formulas to pull out insights.",
      "Reviewed findings with Purdue\u2019s Director of Data Analytics and Information.",
    ],
  },
];

export const clubs: Job[] = [
  {
    logo: "purdue",
    title: "Undergraduate ML Researcher",
    org: "Purdue Human Motor Behavior Group",
    date: "Jan 2026 to now",
    start: "2026-01",
    current: true,
    icons: [python, matlab],
    tools: [python, matlab],
    points: [
      "Engineered the lab\u2019s standard IMU preprocessing pipeline in Python, which processes 3M+ rows from 7 IMUs across 30 participants in under 10 minutes.",
      "Cut per-participant processing time by 85% by automating turn, walking-bout and error detection.",
      "Designed human-in-the-loop validation pipelines that flag outlier steps and suggest corrected timestamps, ensuring accuracy.",
    ],
    links: [
      { href: "data/final_research_presentation.pdf", label: "Final Research Presentation" },
      { href: "data/research_symposium_poster.pdf", label: "Research Symposium Poster" },
    ],
  },
  {
    logo: "nasa",
    title: "Frontend Software Developer, Team JARVIS",
    org: "SEARCH of Purdue",
    date: "Aug 2023 to Jan 2025",
    start: "2023-08",
    icons: [unity, csharp, python],
    tools: [unity, csharp, python],
    points: [
      "Developed an interactive astronaut interface in C# on Unity, specializing in simulating task management for NASA\u2019s Artemis missions.",
      "Co-authored a proposal for an autonomous rover and AR astronaut interface, contributing to pathfinding algorithms and LiDAR or camera-based localization methods.",
      "Team received \u201cPay It Forward\u201d award for contributions and STEM outreach. Honored with a NASA Artemis I mission flag that orbited the Moon aboard the Artemis I rocket.",
    ],
    links: [
      {
        href: "https://www.cs.purdue.edu/news/articles/2023/from-lunar-dreams-to-martian-innovations-purdues-jarvis-team-inspires-the-next-giant-leap-in-spacesuit-user-interface.html",
        label: "Purdue Computer Science News",
      },
    ],
  },
  {
    logo: "purduedatamine",
    title: "Data Science Researcher, Viasat",
    org: "Purdue Data Mine",
    date: "Aug to Dec 2024",
    start: "2024-08",
    icons: [python, r],
    tools: [python, r],
    points: [
      "Co-developed and automated a pipeline in Python and R to collect and clean satellite data from the DiscosWeb API for geospatial analysis.",
      "Presented findings to Viasat corporate representatives.",
    ],
    links: [
      {
        href: "https://crp.the-examples-book.com/art-of-space-warfare-orbital-modeling-of-cascading-effects-from-debris-based-on-space-consumption-350/",
        label: "Project Page",
      },
    ],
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
  links?: { href: string; label: string }[];
};

export const projects: Project[] = [
  {
    logo: "jobrec",
    name: "JobRec",
    date: "Apr to Dec 2026",
    summary:
      "An applicant-focused job board that matches you to listings from your resume. I was one of four developers and worked mostly on the interface and bug fixes.",
    tools: [
      python,
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
    points: [
      "Rebuilt the frontend from server-rendered HTML in React and Tailwind, creating 16 pages and components (Jobs, Job Detail, Bookmarks, Profile) for a live job board.",
      "Shipped job bookmarks, profile editing and anonymous listing reports end to end, writing both the React UI and the Python API, with reports rate-limited to 10 per hour.",
      "Third-highest contributor to the project, with 74 commits and 9,000+ lines of code; fixed UI bugs and wrote 45 unit and integration tests.",
    ],
    links: [
      { href: "https://github.com/Work-At-JobRec/JobRec", label: "Code on GitHub" },
    ],
  },
  {
    logo: "truthdrift",
    name: "TruthDrift",
    date: "Apr to May 2026",
    summary:
      "Paste in AI-generated text and it tells you, sentence by sentence, which claims look made up and how confident it is.",
    tools: [python, { name: "scikit-learn", icon: "scikitlearn" }, { name: "NumPy", icon: "numpy" }, { name: "Streamlit", icon: "streamlit" }],
    points: [
      "Built a low-latency hallucination classifier on the FEVER dataset using TF-IDF and GloVe similarity features, reaching 0.72 F1 at 1.5 ms per sentence on CPU with no transformer inference.",
      "Created a Streamlit frontend with per-sentence predictions and confidence scores for user-inputted AI-generated text.",
      "Improved model accuracy by 10% by removing low-value GloVe embeddings.",
    ],
    links: [{ href: "https://github.com/sharvari-deshp/TruthDrift", label: "Code on GitHub" }],
  },
  {
    logo: "ewi",
    name: "EWI",
    date: "Mar to May 2026",
    summary: "A fully functional electronic wind instrument on an RP2350 microcontroller, designed and built by a team I captained.",
    tools: [{ name: "C", icon: "c" }, { name: "RP2350", icon: "raspberrypi" }],
    points: [
      "Implemented tremolo in embedded C via I2C to an AD5693 DAC, with GPIO button control.",
      "Programmed and wired an SPI-driven LCD to render an interactive display.",
    ],
    links: [
      { href: "https://github.com/AreeshSobhani/362_Project_EWI", label: "Code on GitHub" },
      { href: "data/362_SPARK_Team6.pdf", label: "Project Poster (PDF)" },
    ],
  },
  {
    logo: "audioamp",
    name: "Audio Amplifier",
    date: "Apr to May 2025",
    summary: (
      <>
        An analog equalizer with adjustable bass, mid-range and treble, using RC filters and{" "}
        <span className="nowrap">op-amps</span>.
      </>
    ),
    tools: "SPICE, Op-Amps, Oscilloscope",
    points: [
      "Simulated and validated the full circuit in SPICE before building it.",
      "Measured frequency response and output power on an oscilloscope.",
    ],
  },
];
