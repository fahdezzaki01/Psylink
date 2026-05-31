import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, Heart, MessagesSquare, Brain, Scale, Sparkles, Calendar, Clock,
  Video, MapPin, CheckCircle2, UserCheck, Lock, ArrowRight,
} from 'lucide-react';
import { format, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 5);
const REG_KEY = 'psylink_workshops';

const themes = {
  'Gestion des émotions': { icon: Heart, color: 'bg-primary/10 text-primary' },
  'Communication au travail': { icon: MessagesSquare, color: 'bg-chart-2/10 text-chart-2' },
  'Mindfulness': { icon: Brain, color: 'bg-accent/10 text-accent' },
  'Équilibre vie pro / perso': { icon: Scale, color: 'bg-chart-4/10 text-chart-4' },
};

const workshops = [
  {
    id: 'emotions',
    title: 'Apprivoiser ses émotions au travail',
    theme: 'Gestion des émotions',
    format: 'En ligne',
    dayOffset: 2,
    time: '13:00',
    duration: 60,
    facilitator: 'Dr. Leïla Bennani',
    capacity: 30,
    enrolled: 18,
    description: "Reconnaître, comprendre et réguler ses émotions pour mieux gérer les situations de tension.",
  },
  {
    id: 'communication',
    title: 'Communiquer sans stress en équipe',
    theme: 'Communication au travail',
    format: 'En entreprise',
    dayOffset: 4,
    time: '10:00',
    duration: 90,
    facilitator: 'Dr. Sofia El Amrani',
    capacity: 20,
    enrolled: 12,
    description: "Écoute active, feedback constructif et gestion des désaccords pour des relations plus saines.",
  },
  {
    id: 'mindfulness',
    title: 'Initiation à la pleine conscience',
    theme: 'Mindfulness',
    format: 'En ligne',
    dayOffset: 5,
    time: '08:30',
    duration: 45,
    facilitator: 'Dr. Karim Idrissi',
    capacity: 40,
    enrolled: 31,
    description: "Des exercices simples de mindfulness pour revenir au présent et apaiser le mental.",
  },
  {
    id: 'equilibre',
    title: 'Trouver son équilibre vie pro / vie perso',
    theme: 'Équilibre vie pro / perso',
    format: 'En entreprise',
    dayOffset: 7,
    time: '15:00',
    duration: 75,
    facilitator: 'Dr. Nadia Cherkaoui',
    capacity: 25,
    enrolled: 25,
    description: "Poser des limites saines, déconnecter et préserver son énergie sur le long terme.",
  },
  {
    id: 'mindfulness-2',
    title: 'Pause mindfulness : gérer la charge mentale',
    theme: 'Mindfulness',
    format: 'En ligne',
    dayOffset: 9,
    time: '12:30',
    duration: 30,
    facilitator: 'Dr. Youssef Tazi',
    capacity: 50,
    enrolled: 22,
    description: "Une pause guidée pour relâcher la charge mentale en milieu de journée.",
  },
  {
    id: 'emotions-2',
    title: 'Culture d’entreprise & santé mentale',
    theme: 'Gestion des émotions',
    format: 'En entreprise',
    dayOffset: 11,
    time: '11:00',
    duration: 90,
    facilitator: 'Dr. Leïla Bennani',
    capacity: 35,
    enrolled: 14,
    description: "Sensibiliser les équipes et briser les tabous pour une culture plus ouverte sur le bien-être.",
  },
];

const formatFilters = ['Tous', 'En ligne', 'En entreprise'];

function loadRegistrations() {
  try {
    return JSON.parse(localStorage.getItem(REG_KEY)) || [];
  } catch {
    return [];
  }
}

export default function Workshops() {
  const { toast } = useToast();
  const [themeFilter, setThemeFilter] = useState('Tous');
  const [formatFilter, setFormatFilter] = useState('Tous');
  const [registered, setRegistered] = useState(() => loadRegistrations());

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

  const persist = (next) => {
    setRegistered(next);
    localStorage.setItem(REG_KEY, JSON.stringify(next));
  };

  const toggleRegister = (w) => {
    if (registered.includes(w.id)) {
      persist(registered.filter((id) => id !== w.id));
      toast({ title: 'Inscription annulée', description: w.title });
    } else {
      persist([...registered, w.id]);
      toast({ title: 'Inscription confirmée 🌿', description: `${w.title} — vous recevrez un rappel.` });
    }
  };

  const themeNames = Object.keys(themes);
  const filtered = workshops.filter(
    (w) =>
      (themeFilter === 'Tous' || w.theme === themeFilter) &&
      (formatFilter === 'Tous' || w.format === formatFilter)
  );

  return (
    <div className="relative p-6 lg:p-10 max-w-5xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités · Business Plus</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Ateliers bien-être et santé mentale
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Des sessions collectives, en ligne ou en entreprise, pour sensibiliser vos équipes et bâtir
          une culture plus saine et ouverte sur la santé mentale : gestion des émotions, communication,
          mindfulness, équilibre vie pro / vie perso.
        </p>
        {registered.length > 0 && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <UserCheck className="w-4 h-4" />
            {registered.length} atelier{registered.length > 1 ? 's' : ''} dans votre agenda
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-3 mb-8 relative z-10">
        <div className="flex flex-wrap gap-2">
          {['Tous', ...themeNames].map((t) => {
            const selected = themeFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setThemeFilter(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  selected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
        <div className="inline-flex bg-muted/50 p-1.5 rounded-xl gap-1">
          {formatFilters.map((f) => {
            const selected = formatFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFormatFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selected ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Workshop grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-muted/30 rounded-2xl relative z-10">
          <p className="text-muted-foreground">Aucun atelier pour ces filtres.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 relative z-10">
          {filtered.map((w, i) => {
            const theme = themes[w.theme];
            const isRegistered = registered.includes(w.id);
            const date = addDays(new Date(), w.dayOffset);
            const enrolled = w.enrolled + (isRegistered ? 1 : 0);
            const seatsLeft = w.capacity - enrolled;
            const full = seatsLeft <= 0 && !isRegistered;
            const FormatIcon = w.format === 'En ligne' ? Video : MapPin;

            return (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Card className={`h-full border-border/50 transition-all ${isRegistered ? 'ring-2 ring-primary/30' : 'hover:border-primary/20'}`}>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className={`w-11 h-11 rounded-xl ${theme.color} flex items-center justify-center flex-shrink-0`}>
                        <theme.icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="gap-1 text-xs">
                        <FormatIcon className="w-3 h-3" />
                        {w.format}
                      </Badge>
                    </div>

                    <Badge variant="outline" className="self-start mb-3 text-[10px] bg-muted text-muted-foreground border-border/60">
                      {w.theme}
                    </Badge>
                    <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{w.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{w.description}</p>

                    <div className="space-y-2 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-2 capitalize">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(date, 'EEEE d MMMM', { locale: fr })} · {w.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        {w.duration} min · animé par {w.facilitator}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5" />
                        {full ? (
                          <span className="text-destructive font-medium">Complet</span>
                        ) : (
                          <span>{seatsLeft} place{seatsLeft > 1 ? 's' : ''} restante{seatsLeft > 1 ? 's' : ''}</span>
                        )}
                      </div>
                    </div>

                    <Button
                      onClick={() => toggleRegister(w)}
                      disabled={full}
                      variant={isRegistered ? 'outline' : 'default'}
                      className="rounded-xl w-full gap-2"
                    >
                      {isRegistered ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Inscrit · se désinscrire
                        </>
                      ) : full ? (
                        'Complet'
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          S'inscrire
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
