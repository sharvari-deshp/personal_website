import { certifications, profile, skills } from "../content";
import { BulbIcon, CapIcon, DocIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon, SigmaIcon } from "../icons";
import GitHubActivity from "./GitHubActivity";
import { iconSrc } from "./Tools";

export default function Home() {
  return (
    <>
      <div className="intro">
        <img className="portrait" src="media/profilepicture.jpeg" alt={profile.name} width={232} height={232} />
        <div className="about">
          <h1>{profile.name}</h1>
          <p>{profile.intro}</p>
          <p className="facts">
            <span>
              <PinIcon />
              {profile.location}
            </span>
            <span>
              <CapIcon />
              {profile.graduation}
            </span>
          </p>
          <div className="links">
            <a href={`mailto:${profile.email}`}>
              <span>
                <MailIcon />
              </span>
              Email
            </a>
            <a href={profile.github}>
              <span>
                <GitHubIcon />
              </span>
              GitHub
            </a>
            <a href={profile.linkedin}>
              <span>
                <LinkedInIcon />
              </span>
              LinkedIn
            </a>
            <a href={profile.resume}>
              <span>
                <DocIcon />
              </span>
              Resume
            </a>
          </div>
        </div>
        <GitHubActivity />
      </div>

      <div className="background">
        <div className="skills">
          <h2>Skills</h2>
          <ul>
            {skills.map((s) => (
              <li key={s.name}>
                <img src={iconSrc(s.icon!)} alt="" />
                {s.name === "scikit-learn" ? <span className="nowrap">{s.name}</span> : s.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="certifications">
          <h2>Certifications</h2>
          <ul>
            {certifications.map((c) => (
              <li key={c.image}>
                <img src={`media/logos/${c.image}.png`} alt="" />
                <span>
                  {c.name}
                  <small>
                    {c.issuer}, {c.year}
                  </small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="education">
          <h2>Education</h2>
          <ul>
            <li>
              <img className="school" src="media/logos/purdue.png" alt="" />
              <span>
                Purdue University<small>Honors College</small>
              </span>
            </li>
            <li>
              <CapIcon />
              <span>
                Computer Engineering<small>Class of 2027</small>
              </span>
            </li>
            <li>
              <SigmaIcon />
              <span>
                Math<small>Minor</small>
              </span>
            </li>
            <li>
              <BulbIcon />
              <span>
                Entrepreneurship and Innovation<small>Certificate</small>
              </span>
            </li>
            <li>
              <img src={iconSrc("matlab")} alt="" />
              <span>
                ENGR 132<small>Teaching assistant</small>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
