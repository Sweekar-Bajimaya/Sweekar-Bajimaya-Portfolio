import { certificates } from "../contents/certificates";
import { skills, timeline } from "../contents/profile";
import { projects } from "../contents/projects";
import { work } from "../contents/work";
import Icon from "./Icon";

export default function About() {
  return (
    <section className="sec" id="about">
      <span className="eyebrow" data-reveal>
        <Icon name="user" />
        About Me
      </span>
      <h2 data-reveal>
        A backend developer who <em>likes data.</em>
      </h2>
      <div className="about-grid">
        <div className="text">
          <p data-reveal>
            I&apos;m a Computer Science graduate with First Class Honours from
            Herald College Kathmandu (University of Wolverhampton), where I
            focused on machine learning and data engineering.
          </p>
          <p data-reveal>
            At Merojob I build and optimise the REST APIs behind the jobseeker
            and employer platforms, and work closely with frontend teams to keep
            integrations smooth.
          </p>
          <div className="stats">
            <div className="stat" data-reveal>
              <b>1st</b>
              <span>Class Honours, BSc CS</span>
            </div>
            <div className="stat" data-reveal>
              <b>{projects.length + work.length}</b>
              <span>Projects, {work.length} professional</span>
            </div>
            <div className="stat" data-reveal>
              <b>{certificates.length}</b>
              <span>Certifications</span>
            </div>
          </div>
          <div className="skills" data-reveal>
            {skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <ul className="timeline">
          {timeline.map((item) => (
            <li key={item.title} data-reveal>
              <span className="when">{item.when}</span>
              <h3>{item.title}</h3>
              <span className="where">{item.where}</span>
              {item.points && (
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
