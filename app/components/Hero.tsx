import Image from "next/image";
import { profile } from "../contents/profile";
import Icon from "./Icon";
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <span className="badge" data-hero>
          <i />
          Open to new opportunities
        </span>
        <h1 data-hero>Hi, I&apos;m {profile.name}</h1>
        <p className="role" data-hero>
          <span data-role>{profile.roles[0]}</span>
          <span className="caret" aria-hidden="true" />
        </p>
        <p className="bio" data-hero>
          I build reliable REST APIs and data-heavy backends with Python and
          Django, and I spend my free time training machine learning models on
          real datasets.
        </p>
        <div className="facts" data-hero>
          <span>
            <Icon name="pin" />
            Based in {profile.location}
          </span>
          <span>
            <Icon name="case" />
            Currently at Merojob
          </span>
        </div>
        <div className="ctas" data-hero>
          <a className="btn dark" href={`mailto:${profile.email}`}>
            <Icon name="arrow" />
            Hire Me
          </a>
          <a className="btn ghost" href={profile.cv} download>
            <Icon name="download" />
            Download CV
          </a>
        </div>
        <div className="divider" data-hero />
        <div className="follow" data-hero>
          <span>Follow me:</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
        </div>
      </div>
      <div className="photo" data-hero>
        <div className="frame">
          <Image
            src="/me2.2.png"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 900px) 340px, 420px"
          />
        </div>
        <div className="tag">
          <b>Associate Backend Dev</b>
          <span>Merojob · since 2025</span>
        </div>
      </div>
    </section>
  );
}
