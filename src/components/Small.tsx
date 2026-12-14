"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Compteur animé au premier passage à l'écran. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  // La valeur réelle est rendue par défaut (HTML statique, lecteurs d'écran, JS désactivé) ;
  // l'animation ne fait que la rejouer depuis 0 au premier passage à l'écran.
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{value}</span>;
}

/** Bouton « copier l'adresse » avec confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className="btn btn--ghost magnetic" onClick={copy} aria-live="polite">
      <span>{done ? "Adresse copiée ✓" : "Copier l'adresse"}</span>
    </button>
  );
}
