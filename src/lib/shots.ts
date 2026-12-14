import fs from "node:fs";
import path from "node:path";
import { projects } from "@/content/portfolio";

/** Captures d'écran par numéro de projet : chemins publics, triés par nom de fichier. */
export type Shots = Record<number, string[]>;

const IMG = /\.(png|jpe?g|webp|avif|gif)$/i;

/**
 * Lit les captures placées dans public/projets/<slug>/ (au moment du build).
 * Il suffit de déposer les images dans le bon dossier : aucune modification de code.
 * Le premier fichier (ordre alphabétique : 01.png, 02.png…) sert de couverture.
 */
export function getShots(): Shots {
  const root = path.join(process.cwd(), "public", "projets");
  const out: Shots = {};
  for (const p of projects) {
    const dir = path.join(root, p.slug);
    try {
      const files = fs
        .readdirSync(dir)
        .filter((f) => IMG.test(f))
        .sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));
      if (files.length) out[p.n] = files.map((f) => `/projets/${p.slug}/${encodeURIComponent(f)}`);
    } catch {
      /* dossier absent : pas de capture pour ce projet */
    }
  }
  return out;
}
