"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { getProject, pad, projects, projectTypes, type Project } from "@/content/portfolio";
import type { Shots } from "@/lib/shots";

type Ctx = { open: (n: number) => void; shots: Shots };
const SheetContext = createContext<Ctx>({ open: () => {}, shots: {} });

export const useProjectSheet = () => useContext(SheetContext);

export function ProjectSheetProvider({ children, shots }: { children: React.ReactNode; shots: Shots }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [current, setCurrent] = useState<number | null>(null);

  const open = useCallback((n: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setCurrent(n);
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
    document.documentElement.classList.add("is-locked");
    history.replaceState(null, "", `#p${pad(n)}`);
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.classList.remove("is-locked");
      if (/^#p\d+$/.test(window.location.hash)) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      lastFocus.current?.focus?.();
    };
    // Lien direct vers une fiche : /#p01 … /#p12
    const fromHash = () => {
      const m = window.location.hash.match(/^#p(\d+)$/);
      if (m && getProject(Number(m[1]))) open(Number(m[1]));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onClick);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [open]);

  const step = (dir: number) => {
    if (current == null) return;
    const i = projects.findIndex((p) => p.n === current);
    const next = projects[(i + dir + projects.length) % projects.length];
    setCurrent(next.n);
    history.replaceState(null, "", `#p${pad(next.n)}`);
    dialogRef.current?.querySelector(".sheet__inner")?.scrollTo({ top: 0 });
  };

  const p = current != null ? getProject(current) : undefined;
  const images = p ? shots[p.n] ?? [] : [];

  return (
    <SheetContext.Provider value={{ open, shots }}>
      {children}
      <dialog ref={dialogRef} className={`sheet${images.length ? " sheet--media" : ""}`} aria-labelledby="sheet-title">
        <div className="sheet__inner">
          <button className="sheet__close" type="button" aria-label="Fermer" onClick={close}>
            <span aria-hidden="true">×</span>
          </button>
          {p && <SheetBody key={p.n} p={p} images={images} />}
          <nav className="sheet__nav" aria-label="Navigation entre projets">
            <button type="button" onClick={() => step(-1)}>← Précédent</button>
            <span>{current != null ? `${pad(current)} / ${pad(projects.length)}` : ""}</span>
            <button type="button" onClick={() => step(1)}>Suivant →</button>
          </nav>
        </div>
      </dialog>
    </SheetContext.Provider>
  );
}

function SheetBody({ p, images }: { p: Project; images: string[] }) {
  return (
    <article className={`sheet__body pole-${p.pole}`}>
      <p className="sheet__eyebrow">
        <span className="sheet__num">{pad(p.n)}</span>
        <span>{projectTypes[p.type].label}</span>
        {p.period && <span>{p.period}</span>}
      </p>
      <h2 id="sheet-title" className="sheet__title">{p.title}</h2>
      <p className="sheet__org">
        {p.org}
        {p.orgFull && p.orgFull !== p.org && <span> · {p.orgFull}</span>}
      </p>

      {images.length > 0 && <Gallery images={images} title={p.title} />}

      <p className="sheet__summary">{p.summary}</p>

      <dl className="sheet__meta">
        <div>
          <dt>Contexte</dt>
          <dd>{p.context}</dd>
        </div>
        <div>
          <dt>Mon rôle</dt>
          <dd>{p.role}</dd>
        </div>
      </dl>

      <section className="sheet__block">
        <h3>Ce que j'ai fait</h3>
        <ul className="ticks">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="sheet__block">
        <h3>Outils</h3>
        <ul className="tags">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <div className={`sheet__outcome${p.inProgress ? " is-live" : ""}`}>
        <span>{p.outcomeLabel}</span>
        <p>{p.outcome}</p>
      </div>

      {p.link && (
        <a className="link-arrow" href={p.link} target="_blank" rel="noopener noreferrer">
          Voir sur GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}

/** Galerie de captures : image principale, vignettes, agrandissement plein écran. */
function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const go = (d: number) => setI((x) => (x + d + images.length) % images.length);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setZoom(false);
      }
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom]);

  return (
    <figure className="gallery">
      <div className="gallery__stage">
        <button type="button" className="gallery__main" onClick={() => setZoom(true)} aria-label="Agrandir la capture">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i]} alt={`${title}, capture ${i + 1} sur ${images.length}`} />
        </button>
        {images.length > 1 && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(-1)} aria-label="Capture précédente">‹</button>
            <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(1)} aria-label="Capture suivante">›</button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery__thumbs">
          {images.map((src, k) => (
            <button
              key={src}
              type="button"
              className="gallery__thumb"
              aria-current={k === i ? "true" : undefined}
              aria-label={`Afficher la capture ${k + 1}`}
              onClick={() => setI(k)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      {zoom && (
        <div className="lightbox" role="dialog" aria-label="Capture agrandie" onClick={() => setZoom(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i]} alt={`${title}, capture ${i + 1}`} />
          <span className="lightbox__hint">{images.length > 1 ? `${i + 1} / ${images.length} · ← → pour naviguer · ` : ""}Échap pour fermer</span>
        </div>
      )}
    </figure>
  );
}

/** Lien texte vers un projet. */
export function ProofLink({ n, label, className = "ref" }: { n: number; label?: string; className?: string }) {
  const { open } = useProjectSheet();
  const p = getProject(n);
  return (
    <button type="button" className={className} onClick={() => open(n)} title={p ? `${p.title} · ${p.org}` : undefined}>
      {label ?? `P${pad(n)}`}
    </button>
  );
}
