/* =====================================================================
   CONTENU DU PORTFOLIO
   Source unique : Portfolio_Projets_ONDOA_BILOA.pdf (novembre 2026).
   Rien n'est ajouté au-delà de ce document.
   Un champ vide ("" ou []) masque automatiquement le bloc concerné :
   complétez certifications, école, LinkedIn, langues et CV pour les afficher.
   ===================================================================== */

export type ProjectType = "entreprise" | "client" | "personnel" | "competition";

/** Grande famille du projet : détermine le groupe d'affichage dans « Projets ». */
export type ProjectPole = "data" | "apps" | "innovation";

export const poles: { key: ProjectPole; title: string; text: string }[] = [
  {
    key: "data",
    title: "Données, BI & data science",
    text: "Entrepôts de données, tableaux de bord et modèles, pour des entreprises, des clients et en projet personnel.",
  },
  {
    key: "apps",
    title: "Applications & ERP",
    text: "Développement, intégration et cadrage d'applications métiers.",
  },
  {
    key: "innovation",
    title: "Compétitions d'innovation",
    text: "Deux concours organisés par Orange en 2026.",
  },
];

export interface Project {
  n: number;
  slug: string;
  pole: ProjectPole;
  summary: string;
  type: ProjectType;
  title: string;
  org: string;
  orgFull: string;
  period?: string;
  domain: string;
  context: string;
  role: string;
  tech: string[];
  highlights: string[];
  outcomeLabel: "Résultat" | "Livrable" | "Livrables" | "Statut";
  outcome: string;
  inProgress?: boolean;
  link?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
  url?: string;
}

export const profile = {
  firstName: "Arnaud Patrick",
  lastName: "Ondoa Biloa",
  fullName: "Arnaud Patrick Ondoa Biloa",
  title: "Ingénieur en Génie Informatique (Bac+5)",
  speciality: "Informatique et Systèmes d'Information",
  option: "Management des Systèmes d'Information",
  location: "Yaoundé, Cameroun",
  email: "arnaudpatrick352@gmail.com",
  github: "https://github.com/THEIT-engineer",
  githubLabel: "github.com/THEIT-engineer",
  linkedin: "", // ex. "https://www.linkedin.com/in/..."
  school: "", // nom de l'école d'ingénieurs
  cvUrl: "", // ex. "/cv-ondoa-biloa.pdf" (fichier placé dans /public)
  languages: [] as { name: string; level: string }[],
};

/* À compléter : chaque entrée s'affiche dans la section Parcours. */
export const certifications: Certification[] = [];

export const projectTypes: Record<ProjectType, { label: string; short: string }> = {
  entreprise: { label: "Entreprise / stage", short: "Entreprise" },
  client: { label: "Projet client", short: "Client" },
  personnel: { label: "Projet personnel", short: "Personnel" },
  competition: { label: "Innovation & compétition", short: "Compétition" },
};

export const projects: Project[] = [
  {
    n: 1,
    slug: "sonamines",
    pole: "data",
    summary: "Entrepôt de données dimensionnel, pipelines ELT sous PostgreSQL et tableaux de bord Power BI, de l'analyse des besoins à la mise en production.",
    type: "entreprise",
    title: "Plateforme BI & gouvernance de données",
    org: "SONAMINES",
    orgFull: "Société Nationale des Mines",
    period: "Mars – Août 2026",
    domain: "Data / BI",
    context: "Stage de fin d'études à la Société Nationale des Mines (SONAMINES), Yaoundé.",
    role: "Conception et réalisation de bout en bout de la plateforme de données et de Business Intelligence.",
    tech: ["PostgreSQL", "Pipelines ELT", "Modélisation Kimball", "SCD Type 2", "Power BI", "DAX", "Power Query"],
    highlights: [
      "Analyse des besoins métiers et conception d'un entrepôt de données dimensionnel.",
      "Pipelines ELT PostgreSQL et historisation des données (SCD Type 2).",
      "Tableaux de bord analytiques Power BI ; procédures de tests, de mise en production et d'exploitation.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Plateforme de données et BI fonctionnelle, support à la décision.",
  },
  {
    n: 2,
    slug: "bunec",
    pole: "apps",
    summary: "Gestion des copies d'actes de naissance, de mariage et de décès, avec paiement électronique TresorPay et déploiement sur plusieurs sites.",
    type: "entreprise",
    title: "Gestion des copies d'actes avec paiement électronique",
    org: "BUNEC",
    orgFull: "Bureau National de l'État Civil",
    period: "2025",
    domain: "Développement web",
    context: "Stage projet au Bureau National de l'État Civil (BUNEC), Yaoundé.",
    role: "Conception et développement full-stack de l'application, de l'architecture au déploiement.",
    tech: ["Architecture microservices", "Paiement électronique (TresorPay)", "Transfert de données inter-sites"],
    highlights: [
      "Développement d'une application de gestion des copies d'actes (naissance, mariage, décès).",
      "Intégration du paiement électronique externe et architecture inter-sites.",
      "Déploiement multi-sites, maintenance, support et formation des utilisateurs.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Application opérationnelle intégrant un service de paiement tiers : projet de référence en intégration de systèmes.",
  },
  {
    n: 3,
    slug: "amd-masse-salariale",
    pole: "data",
    summary: "Masse salariale analysée sur les comptes OHADA de classe 66, par direction, par service et par employé.",
    type: "client",
    title: "Tableau de bord « Suivi de la masse salariale »",
    org: "AMD",
    orgFull: "Aciers Métaux Divers",
    domain: "BI / Web",
    context: "Prestation pour AMD (Aciers Métaux Divers), entreprise sidérurgique et métallurgique camerounaise.",
    role: "Conception et développement du tableau de bord web interactif et modélisation des données.",
    tech: ["React", "Node.js", "JavaScript ES6", "Chart.js", "PostgreSQL", "Cahier des charges Excel"],
    highlights: [
      "Modèle de données sur comptes OHADA (classe 66) et hiérarchie Direction → Service → Employé.",
      "Trois pages d'analyse (synthétique, charges par nature, par structure) et une page Paramètres.",
      "Sidebar repliable, cartes KPI, tableaux interactifs (recherche, tri, pagination), graphiques à filtrage croisé, responsive.",
    ],
    outcomeLabel: "Livrable",
    outcome: "Tableau de bord interactif livré au client, sur une charte cuivre au style premium industriel.",
  },
  {
    n: 4,
    slug: "amd-commerciaux",
    pole: "data",
    summary: "Chiffre d'affaires, objectifs, marge et panier moyen par commercial, sur un modèle en étoile documenté.",
    type: "client",
    title: "Tableau de bord « Suivi des Commerciaux »",
    org: "AMD",
    orgFull: "Aciers Métaux Divers",
    domain: "BI / Web",
    context: "Second tableau de bord pour AMD, dédié au suivi de la performance commerciale.",
    role: "Conception du tableau de bord, de la base de données en étoile et des manuels associés.",
    tech: ["React", "Node.js", "JavaScript", "Chart.js", "Schéma en étoile", "Documentation Word"],
    highlights: [
      "Vues « Performance Globale » et « Performance des Commerciaux » avec sélecteur par commercial.",
      "KPI (CA, objectif, taux de réalisation, taux de marge, panier moyen), pipeline commercial, CA par client, famille et produit, CA cumulé N/N-1 vs objectif.",
      "Schéma en étoile : Dim_Produit, Dim_Client, Dim_Commercial ; Fait_Devis, Fait_Ventes ; Objectifs.",
    ],
    outcomeLabel: "Livrables",
    outcome: "Tableau de bord et 3 manuels : utilisation, modèle de base de données, guide de saisie.",
  },
  {
    n: 5,
    slug: "pak-missions",
    pole: "data",
    summary: "Coûts et planification des missions du port : hébergement, transport, carburant, visas, par direction et par mois.",
    type: "client",
    title: "Tableau de bord des Missions",
    org: "PAK",
    orgFull: "Port Autonome de Kribi",
    domain: "BI / Web",
    context: "Prestation pour le Port Autonome de Kribi (PAK) : suivi et planification des missions.",
    role: "Conception du cahier des charges et de la maquette du tableau de bord.",
    tech: ["Maquette HTML interactive", "Cahier des charges Excel"],
    highlights: [
      "Analyse multidimensionnelle : hiérarchie Direction, type de mission (étrangère / locale), personnel, postes, inducteurs de coût.",
      "Inducteurs de coût : hébergement, nutrition, transport (avion, route, rail), carburant, péage, visa.",
      "Tables de planification mensuelle (items × mois) avec KPI en sous-colonnes.",
    ],
    outcomeLabel: "Livrables",
    outcome: "Cahier des charges Excel et maquette de tableau de bord interactif.",
  },
  {
    n: 6,
    slug: "scdp-credit",
    pole: "data",
    summary: "Ventes, paiements, créances âgées et DSO calculé hors contentieux.",
    type: "client",
    title: "Tableau de bord « Credit Management »",
    org: "SCDP",
    orgFull: "Gestion du crédit client",
    domain: "BI / Finance",
    context: "Maquette de tableau de bord de gestion du crédit client pour la SCDP.",
    role: "Conception de la maquette, structurée fait par fait.",
    tech: ["Maquette HTML interactive", "Base Excel source", "Cahiers des charges par fait"],
    highlights: [
      "Faits Ventes, DSO et Paiements ; module de créances âgées.",
      "DSO calculé selon la formule officielle (encours clients ÷ CA TTC × jours), annualisé sur 365 jours, hors factures en contentieux.",
      "Suivi séparé du contentieux pour ne pas fausser l'indicateur.",
    ],
    outcomeLabel: "Livrable",
    outcome: "Maquette de tableau de bord de gestion du crédit.",
  },
  {
    n: 7,
    slug: "portail-multi-tenant",
    pole: "apps",
    summary: "Cadrage d'un portail client pour des transporteurs : suivi des livraisons, facturation automatisée, WhatsApp Business.",
    type: "client",
    title: "Portail client multi-tenant",
    org: "STHYC / LOGICS SARL",
    orgFull: "Transport & logistique",
    domain: "Développement web",
    context: "Prospection de contrats auprès d'entreprises camerounaises de transport et logistique (STHYC, LOGICS SARL).",
    role: "Analyse des besoins, cadrage et recommandation du projet à plus forte valeur.",
    tech: ["Portail web multi-tenant", "WhatsApp Business API", "FCFA · Android · conformité DGI"],
    highlights: [
      "Portail combinant reporting des livraisons et facturation automatisée.",
      "Analyses d'entreprise structurées et catalogue de projets multi-niveaux (Quick Win / Structurant / Stratégique).",
      "Estimations budgétaires en FCFA et exigences de conformité fiscale (DGI).",
    ],
    outcomeLabel: "Statut",
    outcome: "Projet cadré, en phase de prospection commerciale.",
    inProgress: true,
  },
  {
    n: 8,
    slug: "app-data",
    pole: "data",
    summary: "Scraping, nettoyage, analyse exploratoire et analyse de sentiment, réunis dans une application Django.",
    type: "personnel",
    title: "App Data : pipeline d'analyse de données web",
    org: "Projet personnel",
    orgFull: "Publié sur GitHub",
    domain: "Data / Python",
    context: "Projet personnel publié sur GitHub (github.com/THEIT-engineer).",
    role: "Conception et développement complet de l'application.",
    tech: ["Python", "Django", "pandas", "BeautifulSoup", "Plotly", "VADER", "PostgreSQL"],
    highlights: [
      "Web scraping configurable et nettoyage de données contrôlé en qualité.",
      "Analyse exploratoire automatisée (EDA) et graphiques interactifs.",
      "Analyse de sentiment explicable (VADER).",
    ],
    outcomeLabel: "Résultat",
    outcome: "Pipeline d'analyse de données de bout en bout, démontrable publiquement.",
    link: "https://github.com/THEIT-engineer",
  },
  {
    n: 9,
    slug: "credit-scoring",
    pole: "data",
    summary: "Probabilité de défaut des demandeurs de prêt, estimée sur des données réelles de crédit à la consommation.",
    type: "personnel",
    title: "Credit Scoring : modèle de risque crédit",
    org: "Projet personnel",
    orgFull: "Data science",
    domain: "Data Science",
    context: "Projet personnel de data science sur des données réelles de crédit à la consommation (clients sous-bancarisés).",
    role: "Conception du modèle et de l'application de décision.",
    tech: ["Python", "scikit-learn", "XGBoost", "pandas", "Django"],
    highlights: [
      "Estimation de la probabilité de défaut (PD) des demandeurs de prêt.",
      "Application de décision autour du modèle de risque.",
      "Travail sur données réelles de prêts à la consommation.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Modèle et application de scoring crédit fonctionnels.",
  },
  {
    n: 10,
    slug: "erp-odoo",
    pole: "apps",
    summary: "Modules et paramétrage Odoo pour la vente, l'achat et le stock.",
    type: "personnel",
    title: "Développement & intégration ERP Odoo",
    org: "Projet personnel",
    orgFull: "ERP Odoo",
    domain: "ERP",
    context: "Projet réel de développement et d'intégration sur l'ERP Odoo.",
    role: "Développement de modules et paramétrage de l'ERP.",
    tech: ["Odoo", "Python", "PostgreSQL", "XML", "JavaScript"],
    highlights: [
      "Développement de modules et paramétrage selon les besoins métiers (vente, achat, stock).",
      "Adaptation de l'ERP aux processus de l'organisation.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Expérience concrète de développement et d'intégration ERP.",
  },
  {
    n: 11,
    slug: "moki",
    pole: "innovation",
    summary: "Assistant IA pour les PME camerounaises, conçu pour WhatsApp et l'application Max It d'Orange.",
    type: "competition",
    title: "Mon Kiosque / Moki : assistant IA",
    org: "Orange Business Game IA",
    orgFull: "Cameroon Cultural & Digital Youth Summit 2026",
    period: "2026",
    domain: "IA / Innovation",
    context: "Participation à l'Orange Cameroun Business Game IA (réf. #2CDYS2026), Cameroon Cultural & Digital Youth Summit 2026.",
    role: "Conception de la solution et de la stratégie business.",
    tech: ["WhatsApp Bot-first", "Intégration app Max It (Orange)", "Fallback hors-ligne SMS / USSD"],
    highlights: [
      "Assistant IA « Moki » pour les PME camerounaises ; quatre paliers tarifaires.",
      "Six sources de revenus formalisées pour Orange ; projection de 428 M FCFA/mois à M+12.",
      "Modèle de ROI projeté (51x) et stratégie complète livrée.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Dossier stratégique complet soumis à la compétition.",
  },
  {
    n: 12,
    slug: "tradeflow-africa",
    pole: "innovation",
    summary: "Plateforme B2B pour les PME exportatrices africaines, dans le cadre de la ZLECAf.",
    type: "competition",
    title: "TradeFlow Africa : infrastructure numérique B2B export",
    org: "POESAM 2026 · Orange",
    orgFull: "En collaboration avec LA RUCHE (Yaoundé)",
    period: "2026",
    domain: "Fintech / Innovation",
    context: "Concept de startup présenté à la compétition POESAM 2026 d'Orange, en collaboration avec LA RUCHE (Yaoundé).",
    role: "Conception du concept, du pitch et du dossier de candidature, au sein d'une équipe de 5.",
    tech: ["Plateforme B2B", "Market Intelligence IA", "Customs Navigator (RAG)", "TradeEscrow (PAPSS)", "Trade Dashboard"],
    highlights: [
      "Cible : PME exportatrices africaines dans le cadre de la ZLECAf (corridor Cameroun – Côte d'Ivoire).",
      "Modèle économique à 1,5 % de commission sur transaction ; projections financières.",
      "Pitch deck (6 à 8 min) et dossier de candidature formel.",
    ],
    outcomeLabel: "Résultat",
    outcome: "Pitch deck et dossier de candidature livrés pour le jury Orange.",
  },
];

/* Compétences, regroupées par domaine (toutes tirées des projets du document) */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Données & BI",
    items: [
      "Modélisation dimensionnelle (Kimball, schéma en étoile)",
      "Historisation SCD Type 2",
      "Pipelines ELT",
      "PostgreSQL",
      "Power BI · DAX · Power Query",
      "Conception de KPI et de tableaux de bord",
    ],
  },
  {
    group: "Data science & analyse",
    items: [
      "Python · pandas",
      "scikit-learn · XGBoost",
      "Modélisation du risque de crédit (PD)",
      "Web scraping (BeautifulSoup)",
      "Analyse exploratoire · Plotly",
      "Analyse de sentiment (VADER)",
    ],
  },
  {
    group: "Développement",
    items: [
      "Django",
      "React · Node.js · JavaScript",
      "Chart.js",
      "Architecture microservices",
      "Intégration de paiement électronique",
      "ERP Odoo (Python, XML, JavaScript)",
    ],
  },
  {
    group: "Conseil & cadrage",
    items: [
      "Analyse des besoins métiers",
      "Cahiers des charges",
      "Priorisation Quick Win / Structurant / Stratégique",
      "Estimation budgétaire",
      "Documentation et formation des utilisateurs",
    ],
  },
  {
    group: "Finance & gestion",
    items: [
      "Comptabilité OHADA (classe 66)",
      "DSO et créances âgées",
      "Performance commerciale : CA, marge, panier",
      "Coûts de missions",
      "Modèles économiques et projections",
    ],
  },
];

/* Repères : uniquement les dates présentes dans le document */
export const timeline = [
  { date: "2025", title: "Stage projet · BUNEC", text: "Application de gestion des copies d'actes avec paiement électronique, déployée sur plusieurs sites.", ref: 2 },
  { date: "Mars – Août 2026", title: "Stage de fin d'études · SONAMINES", text: "Plateforme de données et de Business Intelligence conçue et réalisée de bout en bout.", ref: 1 },
  { date: "2026", title: "Orange Business Game IA", text: "Conception de Moki, assistant IA pour les PME camerounaises (#2CDYS2026).", ref: 11 },
  { date: "2026", title: "POESAM 2026 · Orange", text: "TradeFlow Africa, en équipe de 5 et en collaboration avec LA RUCHE.", ref: 12 },
];

export const getProject = (n: number) => projects.find((p) => p.n === n);
export const pad = (n: number) => String(n).padStart(2, "0");
