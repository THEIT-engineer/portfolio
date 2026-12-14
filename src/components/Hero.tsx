import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__col">
          <p className="hero__kicker rise" style={{ ["--d" as string]: "0s" }}>
            Ingénieur systèmes d'information · {profile.location}
          </p>

          <h1 className="hero__title rise" style={{ ["--d" as string]: ".1s" }}>
            Arnaud Patrick
            <br />
            <span className="grad-text">Ondoa Biloa</span>
          </h1>

          <p className="hero__lede rise" style={{ ["--d" as string]: ".22s" }}>
            Ingénieur en génie informatique, option {profile.option}. Je travaille surtout sur la donnée :
            entrepôts, pipelines ELT, tableaux de bord et modèles de scoring. Je développe aussi les applications
            qui vont avec.
          </p>

          <div className="hero__actions rise" style={{ ["--d" as string]: ".32s" }}>
            <a className="btn btn--primary" href="#projets">
              <span>Voir les projets</span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v11M5 10l5 5 5-5" /></svg>
            </a>
            <a className="btn btn--ghost" href="#contact">
              <span>Me contacter</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
