import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Wind, Waves, ClipboardList, Play, Pause, RotateCcw, Lock, ArrowRight,
  Lightbulb, HeartPulse, Timer, CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 1);

/* ----------------------------- Breathing ----------------------------- */
const breathingPhases = [
  { key: 'inhale', label: 'Inspirez', duration: 4, scale: 1 },
  { key: 'hold1', label: 'Retenez', duration: 4, scale: 1 },
  { key: 'exhale', label: 'Expirez', duration: 4, scale: 0.55 },
  { key: 'hold2', label: 'Retenez', duration: 4, scale: 0.55 },
];

function BreathingExercise() {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [seconds, setSeconds] = useState(breathingPhases[0].duration);
  const [cycles, setCycles] = useState(0);
  const phase = breathingPhases[phaseIndex];

  useEffect(() => {
    if (!running) return;
    setSeconds(breathingPhases[phaseIndex].duration);
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          const next = (phaseIndex + 1) % breathingPhases.length;
          setPhaseIndex(next);
          if (next === 0) setCycles((c) => c + 1);
          return breathingPhases[next].duration;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phaseIndex]);

  const reset = () => {
    setRunning(false);
    setPhaseIndex(0);
    setSeconds(breathingPhases[0].duration);
    setCycles(0);
  };

  return (
    <Card className="border-border/50">
      <CardContent className="p-8 flex flex-col items-center text-center">
        <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
          Respiration guidée — méthode du carré (4·4·4·4)
        </h3>
        <p className="text-sm text-muted-foreground mb-8 max-w-md">
          Suivez le rythme du cercle pour apaiser votre système nerveux. Idéal avant une réunion
          ou après un moment de tension.
        </p>

        <div className="relative w-56 h-56 flex items-center justify-center mb-8">
          <motion.div
            animate={{ scale: running ? phase.scale : 0.7 }}
            transition={{ duration: running ? phase.duration : 0.6, ease: 'easeInOut' }}
            className="absolute w-48 h-48 rounded-full bg-primary/15 border border-primary/30"
          />
          <div className="relative z-10">
            <p className="font-heading text-2xl font-semibold text-foreground">
              {running ? phase.label : 'Prêt·e ?'}
            </p>
            {running && <p className="text-4xl font-bold text-primary mt-1">{seconds}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <Button onClick={() => setRunning((r) => !r)} className="rounded-xl gap-2">
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pause' : 'Démarrer'}
          </Button>
          <Button variant="outline" onClick={reset} className="rounded-xl gap-2">
            <RotateCcw className="w-4 h-4" />
            Réinitialiser
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Cycles complétés : <span className="font-medium text-foreground">{cycles}</span>
        </p>
      </CardContent>
    </Card>
  );
}

/* ---------------------------- Relaxation ----------------------------- */
const relaxationSessions = [
  {
    id: 'express',
    title: 'Relâchement express',
    duration: 120,
    description: 'Une pause de 2 minutes pour relâcher les tensions physiques.',
    steps: [
      'Installez-vous confortablement et fermez les yeux.',
      'Relâchez les épaules et laissez tomber les bras.',
      'Desserrez la mâchoire et détendez le visage.',
      'Respirez lentement, profondément, par le ventre.',
    ],
  },
  {
    id: 'scan',
    title: 'Scan corporel',
    duration: 300,
    description: 'Un balayage du corps en 5 minutes pour relâcher chaque zone.',
    steps: [
      'Portez votre attention sur vos pieds, relâchez-les.',
      'Remontez vers les jambes et le bassin, détendez-les.',
      'Relâchez le ventre, la poitrine et le dos.',
      'Détendez les épaules, les bras et les mains.',
      'Relâchez la nuque, le visage et le crâne.',
    ],
  },
  {
    id: 'mental',
    title: 'Pause mentale',
    duration: 180,
    description: '3 minutes de visualisation pour calmer le mental.',
    steps: [
      'Imaginez un lieu calme où vous vous sentez en sécurité.',
      'Observez les couleurs, les sons et les sensations.',
      'Laissez les pensées passer sans les retenir.',
      'Revenez doucement en gardant ce calme avec vous.',
    ],
  },
];

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function RelaxationSessions() {
  const [active, setActive] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || !active) return;
    const id = setInterval(() => {
      setElapsed((e) => {
        if (e + 1 >= active.duration) {
          setRunning(false);
          return active.duration;
        }
        return e + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, active]);

  const start = (session) => {
    setActive(session);
    setElapsed(0);
    setRunning(true);
  };
  const stop = () => {
    setActive(null);
    setRunning(false);
    setElapsed(0);
  };

  if (active) {
    const stepLen = active.duration / active.steps.length;
    const stepIndex = Math.min(Math.floor(elapsed / stepLen), active.steps.length - 1);
    const finished = elapsed >= active.duration;

    return (
      <Card className="border-border/50">
        <CardContent className="p-8 text-center">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            {active.title}
          </Badge>

          {finished ? (
            <div className="py-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-primary" />
              </div>
              <p className="font-heading text-xl font-semibold text-foreground mb-1">
                Séance terminée 🌿
              </p>
              <p className="text-sm text-muted-foreground">Prenez un instant avant de reprendre.</p>
            </div>
          ) : (
            <>
              <p className="text-4xl font-bold text-primary mb-2">{fmt(active.duration - elapsed)}</p>
              <p className="font-heading text-lg text-foreground min-h-[3.5rem] flex items-center justify-center px-4">
                {active.steps[stepIndex]}
              </p>
            </>
          )}

          <Progress value={(elapsed / active.duration) * 100} className="my-6" />

          <div className="flex items-center justify-center gap-3">
            {!finished && (
              <Button onClick={() => setRunning((r) => !r)} className="rounded-xl gap-2">
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {running ? 'Pause' : 'Reprendre'}
              </Button>
            )}
            <Button variant="outline" onClick={stop} className="rounded-xl gap-2">
              <RotateCcw className="w-4 h-4" />
              Quitter
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {relaxationSessions.map((s) => (
        <Card key={s.id} className="border-border/50 hover:shadow-md hover:border-primary/20 transition-all">
          <CardContent className="p-6 flex flex-col h-full">
            <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
              <Waves className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{s.description}</p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
              <Timer className="w-3.5 h-3.5" />
              {Math.round(s.duration / 60)} min
            </div>
            <Button onClick={() => start(s)} className="rounded-xl w-full gap-2">
              <Play className="w-4 h-4" />
              Commencer
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* --------------------------- Self-assessment -------------------------- */
const questions = [
  'Vous êtes-vous senti·e nerveux·se ou stressé·e cette semaine ?',
  'Avez-vous eu du mal à vous détendre après le travail ?',
  'Vous êtes-vous senti·e débordé·e par vos tâches ?',
  'Avez-vous eu des difficultés à dormir à cause du travail ?',
  'Vous êtes-vous senti·e irritable ou tendu·e ?',
  "Avez-vous manqué d'énergie ou de motivation ?",
];
const scaleLabels = ['Jamais', 'Rarement', 'Parfois', 'Souvent', 'Très souvent'];

const levels = {
  low: {
    label: 'Stress faible',
    color: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
    summary: 'Votre niveau de stress semble bien maîtrisé. Continuez à entretenir vos bonnes habitudes.',
    reco: [
      'Maintenez des pauses régulières dans votre journée.',
      'Pratiquez la respiration guidée 1 à 2 fois par semaine en prévention.',
      'Préservez votre équilibre vie pro / vie perso.',
    ],
  },
  medium: {
    label: 'Stress modéré',
    color: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    summary: 'Des signes de tension apparaissent. Quelques outils réguliers peuvent vous aider à les réduire.',
    reco: [
      'Faites une séance de respiration guidée chaque jour.',
      'Intégrez une mini-séance de relaxation après le travail.',
      'Identifiez les 2 principales sources de stress et planifiez-les.',
    ],
  },
  high: {
    label: 'Stress élevé',
    color: 'bg-destructive/10 text-destructive border-destructive/20',
    summary: "Votre niveau de tension est important. Il est recommandé d'agir et de vous faire accompagner.",
    reco: [
      'Pratiquez la respiration guidée plusieurs fois par jour.',
      'Réservez une séance avec un psychologue via votre offre entreprise.',
      'Allégez temporairement votre charge et parlez-en à votre manager.',
    ],
  },
};

function levelFromScore(score) {
  if (score <= 8) return levels.low;
  if (score <= 16) return levels.medium;
  return levels.high;
}

function StressAssessment({ onGoToTab }) {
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
          <div className="text-center mb-8">
            <Badge variant="outline" className={`mb-3 ${level.color}`}>{level.label}</Badge>
            <p className="font-heading text-3xl font-bold text-foreground">
              {score}<span className="text-muted-foreground text-lg font-normal"> / 24</span>
            </p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mt-3">{level.summary}</p>
          </div>

          <div className="bg-muted/40 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Recommandations personnalisées
              </h3>
            </div>
            <ul className="space-y-3">
              {level.reco.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => onGoToTab('breathing')} className="rounded-xl gap-2">
              <Wind className="w-4 h-4" />
              Faire un exercice de respiration
            </Button>
            <Button variant="outline" onClick={reset} className="rounded-xl gap-2">
              <RotateCcw className="w-4 h-4" />
              Refaire le test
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
          Répondez honnêtement aux questions suivantes selon votre ressenti de la semaine.
        </p>
        <div className="space-y-7">
          {questions.map((q, qi) => (
            <div key={qi}>
              <p className="font-medium text-foreground mb-3">
                {qi + 1}. {q}
              </p>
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
          {allAnswered ? 'Voir mon résultat' : 'Répondez à toutes les questions'}
          {allAnswered && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>
      </CardContent>
    </Card>
  );
}

/* ------------------------------- Page -------------------------------- */
export default function StressManagement() {
  const [tab, setTab] = useState('breathing');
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
            Fonctionnalité réservée aux entreprises
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            « {FEATURE.title} » est disponible avec un abonnement entreprise. Choisissez une offre
            pour débloquer cet outil et bien d'autres.
          </p>
          <Button asChild size="lg" className="rounded-xl px-8 h-14 shadow-lg shadow-primary/20">
            <Link to="/entreprises">
              Découvrir les offres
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
            <HeartPulse className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Gestion du stress au travail
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Des outils pratiques pour mieux gérer la pression quotidienne : respiration guidée,
          mini-séances de relaxation, auto-évaluation du stress et recommandations personnalisées
          selon le niveau de tension détecté.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="relative z-10">
        <TabsList className="flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl mb-8">
          <TabsTrigger value="breathing" className="rounded-lg gap-2">
            <Wind className="w-4 h-4" /> Respiration
          </TabsTrigger>
          <TabsTrigger value="relaxation" className="rounded-lg gap-2">
            <Waves className="w-4 h-4" /> Relaxation
          </TabsTrigger>
          <TabsTrigger value="assessment" className="rounded-lg gap-2">
            <ClipboardList className="w-4 h-4" /> Auto-évaluation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="breathing">
          <BreathingExercise />
        </TabsContent>
        <TabsContent value="relaxation">
          <RelaxationSessions />
        </TabsContent>
        <TabsContent value="assessment">
          <StressAssessment onGoToTab={setTab} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
