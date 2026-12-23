import { certificates } from "../contents/certificates";
import { services } from "../contents/profile";
import Icon from "./Icon";

export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="sec-head">
        <div>
          <span className="eyebrow" data-reveal>
            <Icon name="code" />
            Services
          </span>
          <h2 data-reveal>
            What I <em>can do</em> for you
          </h2>
        </div>
      </div>
      <div className="services">
        {services.map((s) => (
          <div className="svc" key={s.title} data-reveal>
            <div className="ico">
              <Icon name={s.icon} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="certs">
        <h3 data-reveal>Certifications</h3>
        {certificates.map((c) => (
          <a
            className="cert"
            key={c.credentialURL}
            href={c.credentialURL}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
          >
            <span className="t">{c.title}</span>
            <span className="s">{c.issuer}</span>
            <span className="d">{c.issueDate}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
