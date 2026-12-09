import { heroImage, leadership, mission, missionImage, organization, quote, vision } from '../content/home';

export function HomePage() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url("${heroImage}")` }}>
        <div className="hero__overlay" />
        <h1 className="hero__title">
          Leadership. Innovation. <em>Transformation.</em>
        </h1>
      </section>

      <section className="section">
        <div className="text-column">
          <h2 className="label">{mission.label}</h2>
          <p className="statement">{mission.title}</p>
          {mission.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <ul className="program-list">
            {mission.programs.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="wide-column">
          <div className="feature-image" style={{ backgroundImage: `url("${missionImage}")` }} role="img" aria-label="BAMIT members at an event" />
        </div>
        <hr className="divider" />
        <div className="text-column">
          <h2 className="label">{vision.label}</h2>
          <p className="statement">{vision.title}</p>
          {vision.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>

      <section className="section section--tight-top">
        <div className="wide-column">
          <h2 className="label">Our Organization</h2>
          <div className="org-grid">
            {organization.map((o) => (
              <article className="card" key={o.title}>
                <h3 className="card__title">{o.title}</h3>
                <p>{o.text}</p>
                <p>
                  <a className="more-link" href="#/">
                    {o.link} ›
                  </a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight-top">
        <div className="wide-column">
          <h2 className="label">Our Leadership</h2>
          <ul className="people-grid">
            {leadership.map((person) => (
              <li className="person" key={person.name}>
                <img className="person__photo" src={person.photo} alt={person.name} loading="lazy" />
                <p className="person__name">{person.name}</p>
                <p className="person__meta">{person.degrees}</p>
                {person.roles.map((r) => (
                  <p className="person__meta" key={r}>
                    {r}
                  </p>
                ))}
              </li>
            ))}
          </ul>
          <hr className="divider divider--full" />
        </div>
      </section>

      <section className="section quote-section">
        <figure className="quote">
          <span className="quote__mark" aria-hidden="true">
            “
          </span>
          <blockquote>{quote.text}</blockquote>
          <figcaption>— {quote.cite}</figcaption>
        </figure>
      </section>
      <div className="band" aria-hidden="true" />
    </>
  );
}
