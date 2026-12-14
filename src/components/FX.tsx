"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";

/* ---------------------------------------------------------------------
   PointerFX — un seul écouteur pour tout le site :
   · .spot      → halo lumineux qui suit le curseur (variables --mx / --my)
   · .tilt      → inclinaison 3D au survol (--rx / --ry)
   · .magnetic  → léger aimantage des boutons
   · racine     → position globale du curseur (--cx / --cy) pour l'aura de fond
   --------------------------------------------------------------------- */
export function PointerFX() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    const root = document.documentElement;
    let raf = 0;
    let ev: PointerEvent | null = null;
    let lastTilt: HTMLElement | null = null;
    let lastMag: HTMLElement | null = null;

    const frame = () => {
      raf = 0;
      if (!ev) return;
      const { clientX: x, clientY: y } = ev;
      root.style.setProperty("--cx", `${x}px`);
      root.style.setProperty("--cy", `${y}px`);
      const target = ev.target as HTMLElement | null;

      const spot = target?.closest?.<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${x - r.left}px`);
        spot.style.setProperty("--my", `${y - r.top}px`);
      }
      if (reduce) return;

      const tilt = target?.closest?.<HTMLElement>(".tilt") ?? null;
      if (lastTilt && lastTilt !== tilt) {
        lastTilt.style.setProperty("--rx", "0deg");
        lastTilt.style.setProperty("--ry", "0deg");
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        tilt.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
      }
      lastTilt = tilt;

      const mag = target?.closest?.<HTMLElement>(".magnetic") ?? null;
      if (lastMag && lastMag !== mag) lastMag.style.transform = "";
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        mag.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      }
      lastMag = mag;
    };

    const onMove = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      if (lastTilt) {
        lastTilt.style.setProperty("--rx", "0deg");
        lastTilt.style.setProperty("--ry", "0deg");
      }
      if (lastMag) lastMag.style.transform = "";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    root.classList.add("has-pointer");
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

/* ---------------------------------------------------------------------
   Scramble — le texte se « décode » à son arrivée à l'écran.
   Le texte final est rendu côté serveur (lisible sans JavaScript).
   --------------------------------------------------------------------- */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#*+=";

export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const total = 22;
    const id = setInterval(() => {
      frame++;
      const progress = frame / total;
      setOut(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " " || i / text.length < progress) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (frame >= total) {
        clearInterval(id);
        setOut(text);
      }
    }, 34);
    return () => clearInterval(id);
  }, [inView, reduce, text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/* ---------------------------------------------------------------------
   ScrollLine — une ligne qui se trace au fil du défilement d'une section.
   --------------------------------------------------------------------- */
export function ScrollLine({ axis = "x", className }: { axis?: "x" | "y"; className?: string }) {
  const track = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: axis === "x" ? ["start 85%", "start 45%"] : ["start 70%", "end 60%"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return (
    <span ref={track} aria-hidden="true" className={className}>
      <motion.span
        className="scrollline__fill"
        style={axis === "x" ? { scaleX: p, transformOrigin: "0 50%" } : { scaleY: p, transformOrigin: "50% 0" }}
      />
    </span>
  );
}
