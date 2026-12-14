"use client";

import { pad, poles, projects, type Project } from "@/content/portfolio";
import { useProjectSheet } from "./ProjectSheet";

export function ProjectIndex() {
  return (
    <div className="pgroups">
      {poles.map((g) => {
        const list = projects.filter((p) => p.pole === g.key);
        return (
          <section key={g.key} className={`pgroup pgroup--${g.key} pole-${g.key}`} aria-labelledby={`pg-${g.key}`}>
            <header className="pgroup__head">
              <h3 id={`pg-${g.key}`}>
                {g.title}
                <span>{list.length}</span>
              </h3>
              <p>{g.text}</p>
            </header>
            <ul className={`pgrid pgrid--${g.key}`}>
              {list.map((p) => (
                <li key={p.n}>
                  <ProjectCard p={p} large={g.key === "data"} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function ProjectCard({ p, large }: { p: Project; large: boolean }) {
  const { open, shots } = useProjectSheet();
  const cover = shots[p.n]?.[0];
  const count = shots[p.n]?.length ?? 0;

  return (
    <button type="button" className={`pcard${large ? " pcard--large" : ""}${cover ? " has-cover" : ""}`} onClick={() => open(p.n)}>
      {large && (
        <span className="pcard__media">
          {cover ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover} alt="" loading="lazy" />
              {count > 1 && <span className="pcard__count">{count} captures</span>}
            </>
          ) : (
            <span className="pcard__cover" aria-hidden="true">
              <span className="pcard__cover-num">{pad(p.n)}</span>
              <span className="pcard__cover-tech">
                {p.tech.slice(0, 4).map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </span>
            </span>
          )}
        </span>
      )}
      <span className="pcard__body">
        <span className="pcard__meta">
          <span>{p.org}</span>
          {p.period && <span>{p.period}</span>}
          {p.inProgress && <span className="pcard__live">En cours</span>}
        </span>
        <span className="pcard__title">{p.title}</span>
        <span className="pcard__summary">{p.summary}</span>
        {!large && (
          <span className="pcard__tags">
            {p.tech.slice(0, 3).map((t) => (
              <i key={t}>{t}</i>
            ))}
          </span>
        )}
        <span className="pcard__more" aria-hidden="true">
          Voir le projet
          <svg viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
        </span>
      </span>
    </button>
  );
}
