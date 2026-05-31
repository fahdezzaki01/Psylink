import { Heart, GraduationCap, Sparkles } from 'lucide-react';

// Individual ("Particuliers") subscription plans — separate from the
// enterprise plans in businessPlans.js. Stored under its own localStorage key.
export const INDIVIDUAL_STORAGE_KEY = 'psylink_individual_plan';
export const INDIVIDUAL_PLAN_CHANGE_EVENT = 'psylink-individual-plan-change';

export const individualPlans = [
  {
    id: 'free',
    name: 'PsyLink Free',
    monthly: 'Gratuit',
    yearly: 'Gratuit',
    description: 'Pour découvrir PsyLink en toute liberté.',
    summary: 'Accès limité, contenus bien-être, SOS',
    color: 'bg-chart-2/10 text-chart-2',
    icon: Heart,
    perks: ['Accès limité aux fonctionnalités', 'Contenus bien-être', 'Bouton SOS d\'urgence'],
    popular: false,
  },
  {
    id: 'student',
    name: 'PsyLink Student',
    monthly: '29 DH',
    yearly: '290 DH',
    description: 'Un tarif pensé pour le budget étudiant.',
    summary: 'Tarifs réduits étudiants, chat anonyme, ateliers',
    color: 'bg-primary/10 text-primary',
    icon: GraduationCap,
    perks: ['Tarifs réduits étudiants', 'Chat anonyme', 'Ateliers bien-être'],
    popular: true,
  },
  {
    id: 'premium',
    name: 'PsyLink Premium',
    monthly: '79 DH',
    yearly: '790 DH',
    description: 'L\'accompagnement le plus complet.',
    summary: 'Consultations avancées, suivi personnalisé, priorité',
    color: 'bg-accent/10 text-accent',
    icon: Sparkles,
    perks: ['Consultations avancées', 'Suivi personnalisé', 'Accès prioritaire'],
    popular: false,
  },
];

export function getActiveIndividualPlanId() {
  try {
    return localStorage.getItem(INDIVIDUAL_STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export function getActiveIndividualPlan() {
  const id = getActiveIndividualPlanId();
  return individualPlans.find((p) => p.id === id) || null;
}

export function setActiveIndividualPlan(id) {
  if (id) localStorage.setItem(INDIVIDUAL_STORAGE_KEY, id);
  else localStorage.removeItem(INDIVIDUAL_STORAGE_KEY);
  window.dispatchEvent(new Event(INDIVIDUAL_PLAN_CHANGE_EVENT));
}
