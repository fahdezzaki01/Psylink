import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LifeBuoy, Siren, Phone, MessageSquare, CalendarClock, Wind, Coffee, ListChecks,
  CheckCircle2, Circle, Clock, ArrowRight, Lock, HeartHandshake, X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 8);

const supportOptions = [
  {
    id: 'call',
    icon: Phone,
    title: 'Appel prioritaire',
    desc: 'Parlez immédiatement à un psychologue de garde.',
    meta: 'Réponse immédiate',
    href: 'tel:0801234567',
    primary: true,
  },
  {
    id: 'chat',
    icon: MessageSquare,
    title: 'Chat de soutien',
    desc: 'Échange écrit confidentiel, sans attendre.',
    meta: 'Disponible 24/7',
    to: '/chatbot',
  },
  {
    id: 'rdv',
    icon: CalendarClock,
    title: 'Rendez-vous prioritaire',
    desc: 'Réservez une séance avec un spécialiste.',
    meta: 'Créneau sous 24h',
    to: '/fonctionnalites/rendez-vous',
  },
];

const actionPlan = [
  { id: 1, text: "Arrêtez la tâche en cours et mettez-vous dans un endroit calme." },
  { id: 2, text: 'Respirez : 1 minute de respiration guidée pour faire baisser la tension.', to: '/fonctionnalites/gestion-stress', linkLabel: 'Ouvrir la respiration' },
  { id: 3, text: 'Éloignez-vous quelques minutes de votre poste de travail.' },
  { id: 4, text: 'Identifiez la seule tâche vraiment urgente et reportez le reste.' },
  { id: 5, text: 'Contactez un soutien : psychologue, manager de confiance ou proche.' },
];

const resources = [
  'Vous n’êtes pas seul·e : ressentir une surcharge n’est pas un échec.',
  'Nommer ce que vous vivez (« je suis débordé·e ») aide déjà à reprendre le contrôle.',
  'Une pause de 10 minutes peut suffire à éviter le point de rupture.',
  'En cas de détresse intense, contactez immédiatement une aide d’urgence.',
];

function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i += 1) code += chars[Math.floor(Math.random() * chars.length)];
  return `SOS-${code}`;
}

export default function OverloadAssistance() {
  const { toast } = useToast();
  const [request, setRequest] = useState(null); // { reference }
  const [done, setDone] = useState([]);

  const unlocked = getActiveLevel() >= TIERS[FEATURE.minTier];

  if (!unlocked) {
    return (
      <div className="relative p-6 lg:p-10 max-w-2xl mx-auto">
        <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />
        <div className="text-center bg-muted/30 rounded-3xl p-12 mt-10">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
            <Lock className="w-7 h-7 text-muted-foreground" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-foreground mb-3">
            Fonctionnalité Business Plus
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            « {FEATURE.title} » est incluse à partir de l'offre <span className="font-medium text-foreground">Business Plus</span>.
            Faites évoluer votre abonnement pour débloquer cet outil.
          </p>
          <Button asChild size="lg" className="rounded-xl px-8 h-14 shadow-lg shadow-primary/20">
            <Link to="/entreprises">
              Voir les offres
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const triggerAlert = () => {
    setRequest({ reference: makeReference() });
    toast({ title: 'Demande prioritaire envoyée', description: 'Un psychologue va vous recontacter en priorité.' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleStep = (id) =>
    setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  return (
    <div className="relative p-6 lg:p-10 max-w-4xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <LifeBuoy className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités · Business Plus</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Assistance en cas de surcharge
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Un système d'alerte et d'assistance rapide pour les situations critiques. En cas de surcharge
          ou de pression professionnelle importante, accédez immédiatement à un soutien psychologique
          prioritaire et à des ressources d'urgence.
        </p>
      </div>

      {/* SOS / alert */}
      <div className="relative z-10 mb-10">
        {request ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <HeartHandshake className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-foreground mb-1">
                        Demande prioritaire enregistrée
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Un psychologue vous recontacte en priorité, généralement{' '}
                        <span className="font-medium text-foreground">sous 15 minutes</span>. Référence{' '}
                        <span className="font-mono font-medium text-foreground">{request.reference}</span>.
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={() => setRequest(null)} className="rounded-xl gap-2 text-muted-foreground self-start sm:self-center">
                    <X className="w-4 h-4" />
                    Annuler
                  </Button>
                </div>
                <p className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  En attendant, utilisez le soutien immédiat et le plan d'action ci-dessous.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <Card className="border-destructive/20 bg-destructive/5 overflow-hidden">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <Siren className="w-8 h-8 text-destructive" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                Vous ressentez une surcharge importante ?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Déclenchez une demande d'assistance prioritaire. Un psychologue sera alerté pour vous
                recontacter rapidement. Votre démarche reste confidentielle.
              </p>
              <Button
                onClick={triggerAlert}
                size="lg"
                className="rounded-xl px-8 h-14 text-base bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg shadow-destructive/20 gap-2"
              >
                <Siren className="w-5 h-5" />
                J'ai besoin d'aide maintenant
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Immediate support */}
      <section className="mb-10 relative z-10">
        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Soutien immédiat</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {supportOptions.map((opt) => {
            const inner = (
              <Card className={`h-full transition-all hover:shadow-md ${opt.primary ? 'border-primary/30' : 'border-border/50 hover:border-primary/20'}`}>
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${opt.primary ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'}`}>
                    <opt.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{opt.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{opt.desc}</p>
                  <Badge variant="outline" className="self-start gap-1 text-xs bg-chart-2/10 text-chart-2 border-chart-2/20">
                    <Clock className="w-3 h-3" /> {opt.meta}
                  </Badge>
                </CardContent>
              </Card>
            );
            return opt.to ? (
              <Link key={opt.id} to={opt.to}>{inner}</Link>
            ) : (
              <a key={opt.id} href={opt.href}>{inner}</a>
            );
          })}
        </div>
      </section>

      {/* Quick action plan */}
      <section className="mb-10 relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <ListChecks className="w-5 h-5 text-primary" />
          <h2 className="font-heading text-xl font-semibold text-foreground">Plan d'action rapide</h2>
        </div>
        <Card className="border-border/50">
          <CardContent className="p-6 space-y-2">
            {actionPlan.map((step) => {
              const checked = done.includes(step.id);
              return (
                <div
                  key={step.id}
                  className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${checked ? 'bg-primary/5' : 'hover:bg-muted/50'}`}
                >
                  <button onClick={() => toggleStep(step.id)} className="mt-0.5 flex-shrink-0">
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                  <div className="flex-1">
                    <p className={`text-sm ${checked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                      {step.text}
                    </p>
                    {step.to && (
                      <Button asChild variant="link" className="h-auto p-0 mt-1 text-primary text-xs">
                        <Link to={step.to}>
                          <Wind className="w-3.5 h-3.5 mr-1" />
                          {step.linkLabel}
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>

      {/* Emergency resources */}
      <section className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Coffee className="w-5 h-5 text-primary" />
          <h2 className="font-heading text-xl font-semibold text-foreground">Ressources & conseils</h2>
        </div>
        <Card className="border-border/50">
          <CardContent className="p-6">
            <ul className="space-y-3 mb-6">
              {resources.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-destructive/5 border border-destructive/15">
              <p className="text-sm text-foreground/80 flex items-center gap-2">
                <Siren className="w-4 h-4 text-destructive flex-shrink-0" />
                Situation de détresse intense ou urgence vitale ?
              </p>
              <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 flex-shrink-0">
                <Link to="/urgence">
                  <Phone className="w-4 h-4" />
                  Appel urgent
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
