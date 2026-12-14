import { certifications, profile, skills, timeline } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { ProofLink } from "./ProjectSheet";
import { ProjectIndex } from "./ProjectIndex";
import { CopyEmail } from "./Small";
import { ScrollLine } from "./FX";

function Head({ code, title, intro }: { code: string; title: string; intro?: React.ReactNode }) {
  return (
    <Reveal as="header" className="chead">
      <p className="chead__code">{code}</p>
      <h2 className="chead__title">{title}</h2>
      {intro && <p className="chead__intro">{intro}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------ À propos */
export function Profile() {
  return (
    <section className="chapter" id="profil">
      <div className="wrap">
        <div className="chapter__col">
          <Head code="01" title="À propos" />

          <Reveal className="prose">
            <p className="lead">
              Je suis ingénieur en génie informatique (Bac+5), spécialité {profile.speciality}, option{" "}
              {profile.option}.
            </p>
            <p>
              La plupart de mes projets tournent autour de la donnée. Pendant mon stage de fin d'études à la
              SONAMINES, j'ai monté la plateforme décisionnelle : entrepôt de données, pipelines ELT sous PostgreSQL,
              tableaux de bord Power BI. J'ai conçu des tableaux de bord pour AMD, le Port Autonome de Kribi et la
              SCDP, et, de mon côté, un modèle de scoring crédit et une application d'analyse de données en Python.
            </p>
            <p>
              Je développe aussi des applications : la gestion des copies d'actes du BUNEC avec paiement
              électronique, des modules Odoo, et le cadrage d'un portail client pour des transporteurs. En 2026,
              j'ai participé à deux compétitions d'innovation organisées par Orange.
            </p>
          </Reveal>

          <Reveal>
            <dl className="facts">
              <div><dt>Formation</dt><dd>{profile.title}{profile.school && <>, {profile.school}</>}</dd></div>
              <div><dt>Basé à</dt><dd>{profile.location}</dd></div>
              <div><dt>Code</dt><dd><a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.githubLabel} ↗</a></dd></div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Projets */
export function Work() {
  return (
    <section className="chapter chapter--wide" id="projets">
      <div className="wrap">
        <Head
          code="02"
          title="Projets"
          intro="En stage, pour des clients, à titre personnel et en compétition. Cliquez sur un projet pour voir le détail et les captures."
        />
        <Reveal>
          <ProjectIndex />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Compétences */
export function Skills() {
  return (
    <section className="chapter" id="competences">
      <div className="wrap">
        <div className="chapter__col">
          <Head code="03" title="Compétences" intro="Ce que j'ai utilisé sur les projets ci-dessus." />
          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={(i % 2) * 0.05} className="skills__group">
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Parcours */
export function Path() {
  return (
    <section className="chapter" id="parcours">
      <div className="wrap">
        <div className="chapter__col">
          <Head code="04" title="Parcours" />

          <Reveal className="edu">
            <p className="mini-title">Formation</p>
            <h3>{profile.title}</h3>
            <p>
              {profile.speciality}, option {profile.option}
              {profile.school && <> · {profile.school}</>}
            </p>
          </Reveal>

          <div className="timeline">
            <ScrollLine axis="y" className="timeline__line" />
            <ol>
              {timeline.map((t, i) => (
                <Reveal as="li" key={t.title} delay={i * 0.04}>
                  <span className="timeline__dot" aria-hidden="true" />
                  <time>{t.date}</time>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <ProofLink n={t.ref} className="link-arrow" label="Voir le projet →" />
                </Reveal>
              ))}
            </ol>
          </div>

          {certifications.length > 0 && (
            <Reveal className="edu">
              <p className="mini-title">Certifications</p>
              <ul className="certs">
                {certifications.map((c) => (
                  <li key={c.name}>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                    ) : (
                      <strong>{c.name}</strong>
                    )}
                    <span>{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {profile.languages.length > 0 && (
            <Reveal className="edu">
              <p className="mini-title">Langues</p>
              <ul className="certs">
                {profile.languages.map((l) => (
                  <li key={l.name}>
                    <strong>{l.name}</strong>
                    <span>{l.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Contact */
export function Contact() {
  return (
    <section className="chapter chapter--contact" id="contact">
      <div className="wrap">
        <div className="chapter__col">
          <Head code="05" title="Contact" />
          <Reveal>
            <p className="lead">Pour un poste, une mission ou un projet, écrivez-moi.</p>
            <a className="contact__mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </Reveal>
          <Reveal className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <span>Envoyer un e-mail</span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
            </a>
            <CopyEmail email={profile.email} />
            {profile.cvUrl && (
              <a className="btn btn--ghost" href={profile.cvUrl} download>
                <span>Télécharger le CV</span>
              </a>
            )}
          </Reveal>
          <Reveal>
            <ul className="contact__links">
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              {profile.linkedin && (
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              )}
              <li><span>{profile.location}</span></li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <a href="#top">Haut de page ↑</a>
      </div>
    </footer>
  );
}
