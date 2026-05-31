import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldAlert, ClipboardList, Activity, Coffee, Stethoscope, ListChecks,
  BellRing, Frown, Meh, Smile, ArrowRight, RotateCcw, CheckCircle2, Lock,
  TrendingDown, Save,
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 2);
const LOGS_KEY = 'psylink_burnout_logs';

/* ----------------------------- Questionnaire ---------------------------- */
const questions = [
  'Je me sens émotionnellement vidé·e par mon travail.',
  "Je me sens fatigué·e dès le matin à l'idée d'une journée de travail.",
  'Travailler toute la journée me demande un effort considérable.',
  'Je me sens de plus en plus détaché·e de mon travail.',
  "J'ai perdu de l'intérêt pour mes tâches.",
  'Je suis devenu·e plus irritable avec mes collègues.',
  "J'ai l'impression de ne plus être efficace dans mon travail.",
  "J'ai du mal à me concentrer ou à prendre des décisions.",
];
const scaleLabels = ['Jamais', 'Rarement', 'Parfois', 'Souvent', 'Très souvent'];

const riskLevels = {
  low: {
    label: 'Risque faible',
    tone: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
    alert: false,
    summary: "Aucun signe préoccupant d'épuisement. Continuez à préserver votre équilibre.",
    advice: [
      { icon: Coffee, title: 'Maintenez vos pauses', text: 'Gardez des micro-pauses régulières pour recharger votre énergie.' },
      { icon: Activity, title: 'Suivez votre humeur', text: "Notez votre niveau d'énergie chaque jour pour anticiper les baisses." },
    ],
  },
  watch: {
    label: 'À surveiller',
    tone: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    alert: true,
    summary: "Des signes précurseurs apparaissent. Quelques ajustements peuvent éviter une aggravation.",
    advice: [
      { icon: Coffee, title: 'Planifiez de vraies pauses', text: 'Bloquez des temps de récupération dans votre agenda cette semaine.' },
      { icon: ListChecks, title: 'Réorganisez la charge', text: 'Priorisez 2 tâches essentielles et reportez ce qui peut attendre.' },
      { icon: Stethoscope, title: 'Envisagez une consultation', text: 'Un échange avec un psychologue peut vous aider à faire le point.', to: '/fonctionnalites/seances-anonymes' },
    ],
  },
  high: {
    label: 'Risque élevé',
    tone: 'bg-destructive/10 text-destructive border-destructive/20',
    alert: true,
    summary: "Plusieurs signes d'épuisement sont présents. Il est important d'agir et de vous faire accompagner.",
    advice: [
      { icon: Stethoscope, title: 'Consultez rapidement', text: 'Réservez une séance anonyme avec un psychologue dès que possible.', to: '/fonctionnalites/seances-anonymes' },
      { icon: Coffee, title: 'Accordez-vous une pause', text: 'Allégez votre charge et autorisez-vous un vrai temps de repos.' },
      { icon: ListChecks, title: 'Réorganisez le travail', text: 'Parlez à votre manager d’une redistribution temporaire des tâches.' },
    ],
  },
};

function levelFromScore(score) {
  if (score <= 12) return riskLevels.low;
  if (score <= 22) return riskLevels.watch;
  return riskLevels.high;
}

function DiscreetAlert({ children }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-accent/10 border border-accent/20 text-sm text-foreground/80">
      <BellRing className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
      <p>{children}</p>
    </div>
  );
}

function BurnoutQuestionnaire() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = answers.every((a) => a !== null);
  const score = answers.reduce((sum, a) => sum + (a || 0), 0);
  const level = levelFromScore(score);

  const reset = () => {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <Card className="border-border/50">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <Badge variant="outline" className={`mb-3 ${level.tone}`}>{level.label}</Badge>
            <p className="font-heading text-3xl font-bold text-foreground">
              {score}<span className="text-muted-foreground text-lg font-normal"> / 32</span>
            </p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mt-3">{level.summary}</p>
          </div>

          {level.alert && (
            <div className="mb-6">
              <DiscreetAlert>
                <span className="font-medium">Alerte discrète :</span> certains signaux méritent votre
                attention. Ces conseils sont confidentiels et visibles uniquement par vous.
              </DiscreetAlert>
            </div>
          )}

          <div className="space-y-3 mb-8">
            {level.advice.map((a) => (
              <div key={a.title} className="flex items-start gap-4 p-4 rounded-2xl border border-border/50 bg-card">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <a.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-0.5">{a.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.text}</p>
                  {a.to && (
                    <Button asChild variant="link" className="h-auto p-0 mt-1 text-primary">
                      <Link to={a.to}>
                        Prendre rendez-vous
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" onClick={reset} className="rounded-xl gap-2">
              <RotateCcw className="w-4 h-4" />
              Refaire le questionnaire
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50">
      <CardContent className="p-8">
        <p className="text-sm text-muted-foreground mb-6">
          Un questionnaire à réaliser régulièrement (ex. chaque semaine) pour détecter les signes
          précurseurs d'épuisement. Répondez selon votre ressenti des derniers jours.
        </p>
        <div className="space-y-7">
          {questions.map((q, qi) => (
            <div key={qi}>
              <p className="font-medium text-foreground mb-3">{qi + 1}. {q}</p>
              <div className="flex flex-wrap gap-2">
                {scaleLabels.map((label, value) => {
                  const selected = answers[qi] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => {
                        const next = [...answers];
                        next[qi] = value;
                        setAnswers(next);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                        selected
                          ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                          : 'bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <Button
          className="rounded-xl w-full h-12 mt-8"
          disabled={!allAnswered}
          onClick={() => setSubmitted(true)}
        >
          {allAnswered ? 'Analyser mes réponses' : 'Répondez à toutes les questions'}
          {allAnswered && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>
      </CardContent>
    </Card>
  );
}

/* --------------------------- Emotional tracking ------------------------- */
const energyOptions = [
  { value: 1, label: 'Épuisé', icon: Frown },
  { value: 2, label: 'Fatigué', icon: Frown },
  { value: 3, label: 'Neutre', icon: Meh },
  { value: 4, label: 'Plutôt bien', icon: Smile },
  { value: 5, label: 'En forme', icon: Smile },
];

function loadLogs() {
  try {
    return JSON.parse(localStorage.getItem(LOGS_KEY)) || [];
  } catch {
    return [];
  }
}

function EmotionalTracking() {
  const { toast } = useToast();
  const [logs, setLogs] = useState(() => loadLogs());
  const [energy, setEnergy] = useState(null);

  const todayKey = format(new Date(), 'yyyy-MM-dd');
  const loggedToday = logs.some((l) => l.date === todayKey);

  const save = () => {
    if (!energy) return;
    const entry = { date: todayKey, energy };
    const next = [entry, ...logs.filter((l) => l.date !== todayKey)].slice(0, 30);
    setLogs(next);
    localStorage.setItem(LOGS_KEY, JSON.stringify(next));
    setEnergy(null);
    toast({ title: 'Humeur enregistrée', description: "Merci, votre suivi reste 100 % confidentiel." });
  };

  const recent = logs.slice(0, 7);
  const avg = recent.length
    ? recent.reduce((s, l) => s + l.energy, 0) / recent.length
    : null;
  const lowTrend = recent.length >= 3 && avg !== null && avg <= 2.4;

  const barColor = (e) =>
    e <= 2 ? 'bg-destructive/60' : e === 3 ? 'bg-chart-4/70' : 'bg-primary/70';

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardContent className="p-8">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
            Comment vous sentez-vous aujourd'hui ?
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Le suivi quotidien de votre activité émotionnelle aide à repérer les baisses durables
            d'énergie, signe précurseur d'épuisement.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
            {energyOptions.map((opt) => {
              const selected = energy === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setEnergy(opt.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                    selected
                      ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                      : 'border-border/60 hover:border-primary/30 bg-card'
                  }`}
                >
                  <opt.icon className={`w-6 h-6 ${selected ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className={`text-xs font-medium ${selected ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          <Button onClick={save} disabled={!energy} className="rounded-xl gap-2">
            <Save className="w-4 h-4" />
            {loggedToday ? "Mettre à jour aujourd'hui" : 'Enregistrer'}
          </Button>
        </CardContent>
      </Card>

      {lowTrend && (
        <DiscreetAlert>
          <span className="font-medium">Alerte discrète :</span> votre énergie est basse depuis
          plusieurs jours. Pensez à vous accorder une pause ou à{' '}
          <Link to="/fonctionnalites/seances-anonymes" className="text-accent underline underline-offset-2">
            consulter un psychologue
          </Link>.
        </DiscreetAlert>
      )}

      <Card className="border-border/50">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Votre tendance récente
            </h3>
            {avg !== null && (
              <Badge variant="outline" className={lowTrend ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-primary/10 text-primary border-primary/20'}>
                {lowTrend && <TrendingDown className="w-3.5 h-3.5 mr-1" />}
                Moyenne {avg.toFixed(1)} / 5
              </Badge>
            )}
          </div>

          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              Aucune donnée pour l'instant. Enregistrez votre humeur pour démarrer le suivi.
            </p>
          ) : (
            <div className="flex items-end justify-start gap-3 h-40">
              {[...recent].reverse().map((l) => (
                <div key={l.date} className="flex flex-col items-center gap-2 flex-1 max-w-[48px]">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg ${barColor(l.energy)}`}
                      style={{ height: `${(l.energy / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground capitalize">
                    {format(new Date(l.date), 'EEE d', { locale: fr })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------- Page ----------------------------------- */
export default function BurnoutPrevention() {
  const [tab, setTab] = useState('questionnaire');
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

  return (
    <div className="relative p-6 lg:p-10 max-w-4xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités · Business Plus</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Prévention du burn-out
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Détectez les signes précurseurs d'épuisement professionnel grâce à des questionnaires
          réguliers et au suivi de votre activité émotionnelle. Recevez des alertes discrètes et des
          conseils adaptés pour intervenir en amont.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="relative z-10">
        <TabsList className="flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl mb-8">
          <TabsTrigger value="questionnaire" className="rounded-lg gap-2">
            <ClipboardList className="w-4 h-4" /> Auto-diagnostic
          </TabsTrigger>
          <TabsTrigger value="tracking" className="rounded-lg gap-2">
            <Activity className="w-4 h-4" /> Suivi émotionnel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="questionnaire">
          <BurnoutQuestionnaire />
        </TabsContent>
        <TabsContent value="tracking">
          <EmotionalTracking />
        </TabsContent>
      </Tabs>
    </div>
  );
}
