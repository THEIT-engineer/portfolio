"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export const CHAPTER_NAV = [
  { id: "profil", code: "01", name: "À propos" },
  { id: "projets", code: "02", name: "Projets" },
  { id: "competences", code: "03", name: "Compétences" },
  { id: "parcours", code: "04", name: "Parcours" },
  { id: "contact", code: "05", name: "Contact" },
];

/** Section active : celle qui occupe le centre de l'écran. */
function useActiveChapter() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const alias: Record<string, string> = { top: "" };
    const ids = ["top", ...CHAPTER_NAV.map((c) => c.id)];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(alias[e.target.id] ?? e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const active = useActiveChapter();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menu);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const current = CHAPTER_NAV.find((c) => c.id === active);

  return (
    <>
      <header className={`topbar${scrolled ? " is-scrolled" : ""}${menu ? " is-open" : ""}`}>
        <div className="topbar__inner">
          <a className="brand" href="#top" aria-label="Retour à l'accueil" onClick={() => setMenu(false)}>
            <span className="brand__mark" aria-hidden="true">
              <i />
            </span>
            <span className="brand__name">
              Ondoa Biloa
              <small>{current ? current.name : "Systèmes d'information & données"}</small>
            </span>
          </a>

          <div className="topbar__actions">
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menu}
              aria-controls="chapters"
              onClick={() => setMenu((m) => !m)}
            >
              <span className="menu-btn__icon" aria-hidden="true">
                <i />
                <i />
              </span>
              <span>{menu ? "Fermer" : "Menu"}</span>
            </button>
            <a className="btn btn--primary btn--small" href="#contact">
              <span>Contact</span>
            </a>
          </div>
        </div>
        <motion.span className="topbar__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </header>

      {/* Index plein écran des chapitres */}
      <div className={`chapters${menu ? " is-open" : ""}`} id="chapters" hidden={!menu}>
        <nav aria-label="Sections du portfolio" className="chapters__inner">
          <ol>
            {CHAPTER_NAV.map((c, i) => (
              <li key={c.id} style={{ ["--i" as string]: i }}>
                <a href={`#${c.id}`} onClick={() => setMenu(false)} aria-current={active === c.id ? "true" : undefined}>
                  <span className="chapters__code">{c.code}</span>
                  <span className="chapters__name">{c.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* Rail de progression (bureau) */}
      <nav className="rail" aria-label="Progression dans le portfolio">
        <ol>
          {CHAPTER_NAV.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
                <span className="rail__label">
                  <em>{c.code}</em> {c.name}
                </span>
                <span className="rail__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
