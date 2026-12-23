import { profile } from "../contents/profile";
import CopyEmail from "./CopyEmail";
import Icon from "./Icon";
export default function Contact() {
  return (
    <section className="contact-sec" id="contact">
      <div className="contact" data-reveal>
        <span className="eyebrow">
          <Icon name="mail" />
          Contact
        </span>
        <h2>
          Let&apos;s work <em>together.</em>
        </h2>
        <p className="lead">
          Have a backend, data or ML role in mind, or a project that needs a
          solid API? My inbox is open.
        </p>
        <div className="ctas">
          <a className="btn light" href={`mailto:${profile.email}`}>
            <Icon name="arrow" />
            Send an email
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <p className="meta">
          {profile.email} · <a href={profile.phoneHref}>{profile.phone}</a>
        </p>
      </div>
    </section>
  );
}
