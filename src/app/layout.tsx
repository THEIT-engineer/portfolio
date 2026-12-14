import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Arnaud Patrick Ondoa Biloa · Ingénieur Systèmes d'Information",
  description:
    "Ingénieur en génie informatique, option Management des Systèmes d'Information. Entrepôts de données, tableaux de bord, data science et applications. Yaoundé, Cameroun.",
  authors: [{ name: "Arnaud Patrick Ondoa Biloa" }],
  openGraph: {
    title: "Arnaud Patrick Ondoa Biloa · Ingénieur systèmes d'information",
    description: "Entrepôts de données, tableaux de bord, data science et applications : 12 projets.",
    type: "website",
    locale: "fr_FR",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#03040a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
