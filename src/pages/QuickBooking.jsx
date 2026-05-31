import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarClock, Activity, HeartPulse, CloudRain, Briefcase, Video, MapPin,
  Star, Zap, Clock, CheckCircle2, ArrowRight, RefreshCw, Copy, Phone, Lock, Sparkles,
} from 'lucide-react';
import { format, addHours, isToday, isTomorrow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 4);

const needs = [
  { id: 'Stress', icon: Activity },
  { id: 'Anxiété', icon: HeartPulse },
  { id: 'Dépression', icon: CloudRain },
  { id: 'Problèmes professionnels', icon: Briefcase },
];

const modes = [
  { id: 'Visio', icon: Video },
  { id: 'Présentiel', icon: MapPin },
];

const psychologists = [
  {
    id: 'leila',
    name: 'Dr. Leïla Bennani',
    title: 'Psychologue clinicienne',
    specialties: ['Stress', 'Problèmes professionnels'],
    modes: ['Visio', 'Présentiel'],
    rating: 4.9,
    bio: 'Spécialiste de la gestion du stress et de l’équilibre en milieu professionnel.',
    slotOffsets: [3, 21, 27],
  },
  {
    id: 'karim',
    name: 'Dr. Karim Idrissi',
    title: 'Psychologue, TCC',
    specialties: ['Anxiété', 'Dépression'],
    modes: ['Visio'],
    rating: 4.8,
    bio: 'Approche cognitivo-comportementale pour l’anxiété et les états dépressifs.',
    slotOffsets: [6, 24, 30],
  },
  {
    id: 'sofia',
    name: 'Dr. Sofia El Amrani',
    title: 'Psychologue du travail',
    specialties: ['Problèmes professionnels', 'Stress'],
    modes: ['Visio', 'Présentiel'],
    rating: 4.7,
    bio: 'Accompagne les difficultés relationnelles et la surcharge au travail.',
    slotOffsets: [9, 26, 33],
  },
  {
    id: 'youssef',
    name: 'Dr. Youssef Tazi',
    title: 'Psychologue clinicien',
    specialties: ['Dépression', 'Anxiété'],
    modes: ['Visio', 'Présentiel'],
    rating: 4.9,
    bio: 'Suivi des troubles anxieux et dépressifs, adultes et jeunes actifs.',
    slotOffsets: [12, 23, 40],
  },
  {
    id: 'nadia',
    name: 'Dr. Nadia Cherkaoui',
    title: 'Psychologue, burn-out',
    specialties: ['Problèmes professionnels', 'Anxiété'],
    modes: ['Visio'],
    rating: 4.8,
    bio: 'Prévention de l’épuisement et reprise de confiance professionnelle.',
    slotOffsets: [4, 18, 44],
  },
];

function formatSlot(date) {
  if (isToday(date)) return `Aujourd'hui ${format(date, 'HH:mm')}`;
  if (isTomorrow(date)) return `Demain ${format(date, 'HH:mm')}`;
  return format(date, 'EEEE HH:mm', { locale: fr });
}

function relativeUrgency(hours) {
  if (hours <= 6) return { label: `Dans ${hours}h`, urgent: true };
  if (hours <= 24) return { label: 'Sous 24h', urgent: true };
  return { label: 'Sous 48h', urgent: false };
}

function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i += 1) code += chars[Math.floor(Math.random() * chars.length)];
  return `RDV-${code}`;
}

export default function QuickBooking() {
  const { toast } = useToast();
  const [need, setNeed] = useState(null);
  const [mode, setMode] = useState('Visio');
  const [booking, setBooking] = useState(null);
  const [baseTime] = useState(() => Date.now());

  const unlocked = getActiveLevel() >= TIERS[FEATURE.minTier];

  // Build psychologist list with concrete slots, filtered by need + mode, sorted by earliest.
  const matched = useMemo(() => {
    return psychologists
      .filter((p) => p.modes.includes(mode))
      .filter((p) => !need || p.specialties.includes(need))
      .map((p) => ({
        ...p,
        slots: p.slotOffsets
          .map((h) => ({ hours: h, date: addHours(new Date(baseTime), h) }))
          .sort((a, b) => a.hours - b.hours),
      }))
      .sort((a, b) => a.slots[0].hours - b.slots[0].hours);
  }, [need, mode, baseTime]);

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

  const confirm = (psy, slot) => {
    setBooking({ reference: makeReference(), psy, slot, mode, need: need || 'Consultation générale' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    setBooking(null);
    setNeed(null);
  };

  const copyRef = () => {
    navigator.clipboard?.writeText(booking.reference);
    toast({ title: 'Référence copiée', description: booking.reference });
  };

  /* ----------------------------- Confirmation ----------------------------- */
  if (booking) {
    const ModeIcon = modes.find((m) => m.id === booking.mode)?.icon || Video;
    return (
      <div className="relative p-6 lg:p-10 max-w-2xl mx-auto">
        <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
          <Card className="border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                Rendez-vous confirmé
              </h1>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Votre séance avec un psychologue spécialisé est réservée. Vous recevrez un rappel avant
                le rendez-vous.
              </p>

              <div className="bg-muted/40 rounded-2xl p-6 text-left space-y-4 mb-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Référence</span>
                  <button onClick={copyRef} className="flex items-center gap-2 font-mono font-semibold text-foreground hover:text-primary transition-colors">
                    {booking.reference}
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Psychologue</span>
                  <span className="text-sm font-medium text-foreground">{booking.psy.name}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Besoin</span>
                  <span className="text-sm font-medium text-foreground">{booking.need}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Format</span>
                  <span className="text-sm font-medium text-foreground flex items-center gap-2">
                    <ModeIcon className="w-4 h-4 text-primary" />
                    {booking.mode}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Créneau</span>
                  <span className="text-sm font-medium text-foreground capitalize">
                    {formatSlot(booking.slot.date)}
                  </span>
                </div>
              </div>

              <Button variant="outline" onClick={reset} className="rounded-xl gap-2">
                <RefreshCw className="w-4 h-4" />
                Prendre un autre rendez-vous
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  /* ------------------------------- Booking ------------------------------- */
  return (
    <div className="relative p-6 lg:p-10 max-w-4xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <CalendarClock className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités · Business Plus</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Prise de rendez-vous rapide
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Réservez une séance en quelques clics avec un psychologue adapté à votre besoin. Des créneaux
          rapides, souvent <span className="font-medium text-foreground">sous 24 à 48 heures</span>.
        </p>
      </div>

      {/* Urgent banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-destructive/5 border border-destructive/15 mb-8 relative z-10">
        <p className="text-sm text-foreground/80 flex items-center gap-2">
          <Zap className="w-4 h-4 text-destructive" />
          Situation d'urgence ? N'attendez pas un créneau.
        </p>
        <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 border-destructive/30 text-destructive hover:bg-destructive/10">
          <Link to="/urgence">
            <Phone className="w-4 h-4" />
            Appel urgent
          </Link>
        </Button>
      </div>

      <div className="space-y-8 relative z-10">
        {/* Need */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            1. Quel est votre besoin ?
          </h2>
          <div className="flex flex-wrap gap-2">
            {needs.map((n) => {
              const selected = need === n.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setNeed(selected ? null : n.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                    selected
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground'
                  }`}
                >
                  <n.icon className="w-4 h-4" />
                  {n.id}
                </button>
              );
            })}
          </div>
        </section>

        {/* Mode */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            2. Format de la séance
          </h2>
          <div className="inline-flex bg-muted/50 p-1.5 rounded-xl gap-1">
            {modes.map((m) => {
              const selected = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                    selected ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <m.icon className="w-4 h-4" />
                  {m.id}
                </button>
              );
            })}
          </div>
        </section>

        {/* Matched psychologists */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            3. Choisissez un créneau {need && <span className="text-muted-foreground font-normal text-sm">· spécialistes « {need} »</span>}
          </h2>

          {matched.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-2xl">
              <p className="text-muted-foreground">Aucun psychologue disponible pour cette combinaison.</p>
              <p className="text-sm text-muted-foreground mt-1">Essayez un autre format ou un autre besoin.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {matched.map((psy, i) => {
                const earliest = relativeUrgency(psy.slots[0].hours);
                return (
                  <motion.div
                    key={psy.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Card className="border-border/50 hover:border-primary/20 transition-all">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-semibold flex-shrink-0">
                              {psy.name.split(' ')[1]?.[0] || 'P'}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap mb-1">
                                <h3 className="font-heading text-lg font-semibold text-foreground">{psy.name}</h3>
                                {i === 0 && (
                                  <Badge className="bg-primary/10 text-primary border-primary/20 gap-1" variant="outline">
                                    <Sparkles className="w-3 h-3" /> Recommandé
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{psy.title}</p>
                              <p className="text-sm text-muted-foreground leading-relaxed mb-3 max-w-md">{psy.bio}</p>
                              <div className="flex items-center gap-3 flex-wrap text-xs">
                                <span className="flex items-center gap-1 text-foreground">
                                  <Star className="w-3.5 h-3.5 text-chart-4 fill-chart-4" />
                                  {psy.rating}
                                </span>
                                {psy.specialties.map((s) => (
                                  <span key={s} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{s}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={`flex-shrink-0 gap-1 ${earliest.urgent ? 'bg-chart-2/10 text-chart-2 border-chart-2/20' : 'bg-muted text-muted-foreground'}`}
                          >
                            <Zap className="w-3 h-3" /> {earliest.label}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/40">
                          {psy.slots.map((slot) => (
                            <button
                              key={slot.hours}
                              type="button"
                              onClick={() => confirm(psy, slot)}
                              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border border-border/60 bg-card text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all capitalize"
                            >
                              <Clock className="w-3.5 h-3.5" />
                              {formatSlot(slot.date)}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
