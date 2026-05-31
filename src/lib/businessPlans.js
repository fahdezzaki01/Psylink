import {
  Wind, ShieldAlert, ShieldCheck, CalendarClock, Users, LayoutDashboard, LifeBuoy,
} from 'lucide-react';

export const STORAGE_KEY = 'psylink_business_plan';
export const PLAN_CHANGE_EVENT = 'psylink-plan-change';

// Tier levels: a higher tier includes every feature of the lower tiers.
export const TIERS = { basic: 1, plus: 2, premium: 3 };

export const plans = [
  {
    id: 'basic',
    name: 'Business Basic',
    monthly: '499 DH',
    yearly: '4 990 DH',
    description: 'Idéal pour les petites équipes qui débutent.',
    summary: 'Accès employés + sensibilisation',
    color: 'bg-chart-2/10 text-chart-2',
    popular: false,
  },
  {
    id: 'plus',
    name: 'Business Plus',
    monthly: '1 499 DH',
    yearly: '14 990 DH',
    description: 'Pour un accompagnement complet et préventif.',
    summary: 'Prévention burn-out + ateliers + consultations',
    color: 'bg-primary/10 text-primary',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Enterprise Premium',
    monthly: 'Sur devis',
    yearly: 'Sur devis',
    description: 'Solution complète personnalisée pour grandes entreprises.',
    summary: 'Solution complète personnalisée',
    color: 'bg-accent/10 text-accent',
    popular: false,
  },
];

// Each functionality unlocks at a minimum tier. `available` marks the ones
// that are actually built and reachable from the "Fonctionnalités" nav.
export const features = [
  {
    id: 1,
    slug: 'gestion-stress',
    path: '/fonctionnalites/gestion-stress',
    icon: Wind,
    title: 'Gestion du stress au travail',
    description:
      "Exercices de respiration guidée, mini-séances de relaxation, tests d'auto-évaluation du stress et recommandations personnalisées selon le niveau de tension détecté.",
    minTier: 'basic',
    available: true,
  },
  {
    id: 3,
    slug: 'seances-anonymes',
    path: '/fonctionnalites/seances-anonymes',
    icon: ShieldCheck,
    title: 'Séances anonymes pour employés',
    description:
      "Consultez un psychologue de manière totalement confidentielle, sans que votre identité soit communiquée à l'employeur. En ligne (chat ou visio) ou en présentiel.",
    minTier: 'basic',
    available: true,
  },
  {
    id: 2,
    slug: 'prevention-burnout',
    path: '/fonctionnalites/prevention-burnout',
    icon: ShieldAlert,
    title: 'Prévention du burn-out',
    description:
      "Détection des signes précurseurs d'épuisement via questionnaires réguliers et suivi émotionnel. Alertes discrètes et conseils adaptés pour intervenir en amont.",
    minTier: 'plus',
    available: true,
  },
  {
    id: 4,
    slug: 'rendez-vous',
    path: '/fonctionnalites/rendez-vous',
    icon: CalendarClock,
    title: 'Prise de rendez-vous rapide',
    description:
      "Réservez une séance en quelques clics avec un psychologue spécialisé (stress, anxiété, dépression, problèmes professionnels). Créneaux souvent sous 24 à 48 heures.",
    minTier: 'plus',
    available: true,
  },
  {
    id: 5,
    slug: 'ateliers',
    path: '/fonctionnalites/ateliers',
    icon: Users,
    title: 'Ateliers bien-être et santé mentale',
    description:
      "Sessions collectives en ligne ou en entreprise : gestion des émotions, communication au travail, mindfulness, équilibre vie pro / vie perso.",
    minTier: 'plus',
    available: true,
  },
  {
    id: 8,
    slug: 'assistance-surcharge',
    path: '/fonctionnalites/assistance-surcharge',
    icon: LifeBuoy,
    title: 'Assistance en cas de surcharge mentale',
    description:
      "Système d'alerte et de soutien prioritaire pour les situations critiques : accès immédiat à un psychologue, ressources d'urgence et plan d'action rapide.",
    minTier: 'plus',
    available: true,
  },
  {
    id: 6,
    slug: 'suivi-equipes',
    path: '/fonctionnalites/suivi-equipes',
    icon: LayoutDashboard,
    title: 'Suivi du bien-être des équipes',
    description:
      "Tableau de bord RH anonymisé avec indicateurs globaux (stress moyen, fatigue, satisfaction) pour identifier les périodes de tension et ajuster la charge de travail.",
    minTier: 'premium',
    available: true,
  },
];

export function getActivePlanId() {
  try {
    return localStorage.getItem(STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export function getActivePlan() {
  const id = getActivePlanId();
  return plans.find((p) => p.id === id) || null;
}

export function getActiveLevel() {
  const id = getActivePlanId();
  return id ? TIERS[id] : 0;
}

export function isFeatureUnlocked(feature) {
  return getActiveLevel() >= TIERS[feature.minTier];
}

export function setActivePlan(id) {
  if (id) localStorage.setItem(STORAGE_KEY, id);
  else localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(PLAN_CHANGE_EVENT));
}
