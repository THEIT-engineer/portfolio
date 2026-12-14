/* =====================================================================
   Le système planétaire de l'accueil : une planète par chapitre du
   portfolio. Il n'apparaît qu'à l'accueil ; ensuite, seul le ciel étoilé
   reste en fond.
   ===================================================================== */

export type PlanetKind = "gas" | "rock";

export interface PlanetDef {
  id: string;
  section: string; // id de la section HTML associée
  code: string;
  name: string; // nom de la destination
  label: string; // rubrique du portfolio
  radius: number;
  orbit: number;
  speed: number; // rad/s
  phase: number; // angle initial
  tilt: number; // inclinaison du plan orbital
  kind: PlanetKind;
  colors: [string, string, string];
  atmosphere: string;
  ring?: boolean;
  seed: number;
}

export const PLANETS: PlanetDef[] = [
  {
    id: "profil", section: "profil", code: "01", name: "À propos", label: "",
    radius: 1.15, orbit: 10, speed: 0.022, phase: 0.6, tilt: 0.04,
    kind: "rock", colors: ["#d8f1ff", "#5aa9ff", "#123a7a"], atmosphere: "#5fd4ff", seed: 1.3,
  },
  {
    id: "competences", section: "competences", code: "03", name: "Compétences", label: "",
    radius: 1.75, orbit: 15.5, speed: 0.016, phase: 2.4, tilt: -0.05,
    kind: "gas", colors: ["#d9c8ff", "#7b5cf0", "#251660"], atmosphere: "#9d7bff", seed: 4.1,
  },
  {
    id: "parcours", section: "parcours", code: "04", name: "Parcours", label: "",
    radius: 1.3, orbit: 21, speed: 0.012, phase: 4.3, tilt: 0.06,
    kind: "rock", colors: ["#ffe2b0", "#d0803a", "#3b1a0c"], atmosphere: "#ffb35c", seed: 7.7,
  },
  {
    id: "projets", section: "projets", code: "02", name: "Projets", label: "",
    radius: 2.2, orbit: 28.5, speed: 0.009, phase: 0.2, tilt: -0.03,
    kind: "gas", colors: ["#c9fbff", "#2fb7e0", "#0b3456"], atmosphere: "#3fe0ff", ring: true, seed: 2.9,
  },
  {
    id: "contact", section: "contact", code: "05", name: "Contact", label: "",
    radius: 1.55, orbit: 36, speed: 0.007, phase: 2.0, tilt: 0.05,
    kind: "gas", colors: ["#ffd0f4", "#b24fd8", "#24104d"], atmosphere: "#ff6fdc", seed: 9.2,
  },
];

/** Position d'une planète sur son orbite à l'instant t (secondes). */
export function planetPosition(p: PlanetDef, t: number, out: [number, number, number] = [0, 0, 0]) {
  const a = p.phase + t * p.speed;
  const x = Math.cos(a) * p.orbit;
  const z = Math.sin(a) * p.orbit;
  out[0] = x;
  out[1] = Math.sin(a) * p.orbit * p.tilt;
  out[2] = z;
  return out;
}

export function goTo(section: string) {
  document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
