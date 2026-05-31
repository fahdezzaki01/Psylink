import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck, MessageSquare, Video, MapPin, EyeOff, Lock, CalendarClock,
  CheckCircle2, ArrowRight, RefreshCw, Copy, Clock,
} from 'lucide-react';
import { format, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 3);

const formats = [
  { id: 'chat', icon: MessageSquare, title: 'En ligne — Chat', desc: 'Échange écrit, discret et sécurisé.' },
  { id: 'visio', icon: Video, title: 'En ligne — Visio', desc: 'Consultation vidéo depuis où vous voulez.' },
  { id: 'presentiel', icon: MapPin, title: 'En présentiel', desc: 'Rendez-vous au cabinet, selon disponibilité.' },
];

const motifs = ['Stress', 'Anxiété', 'Burn-out', 'Problèmes professionnels', 'Sommeil', 'Autre'];

const slotTimes = ['09:00', '11:00', '14:00', '16:30'];
const slotDays = [1, 2, 3].map((d) => addDays(new Date(), d));

function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) code += chars[Math.floor(Math.random() * chars.length)];
  return `PSY-${code}`;
}

export default function AnonymousSessions() {
  const { toast } = useToast();
  const [formatId, setFormatId] = useState(null);
  const [motif, setMotif] = useState(null);
  const [slot, setSlot] = useState(null); // { dayLabel, time }
  const [note, setNote] = useState('');
  const [booking, setBooking] = useState(null); // confirmed booking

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

  const canBook = formatId && slot;

  const confirm = () => {
    const selectedFormat = formats.find((f) => f.id === formatId);
    setBooking({
      reference: makeReference(),
      format: selectedFormat,
      motif: motif || 'Non précisé',
      slot,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    setBooking(null);
    setFormatId(null);
    setMotif(null);
    setSlot(null);
    setNote('');
  };

  const copyRef = () => {
    navigator.clipboard?.writeText(booking.reference);
    toast({ title: 'Référence copiée', description: booking.reference });
  };

  /* ----------------------------- Confirmation ----------------------------- */
  if (booking) {
    return (
      <div className="relative p-6 lg:p-10 max-w-2xl mx-auto">
        <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <Card className="border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                Séance réservée 🌿
              </h1>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Votre rendez-vous est confirmé. Votre identité reste totalement anonyme : seul ce
                code vous identifie auprès du psychologue.
              </p>

              <div className="bg-muted/40 rounded-2xl p-6 text-left space-y-4 mb-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Référence anonyme</span>
                  <button
                    onClick={copyRef}
                    className="flex items-center gap-2 font-mono font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {booking.reference}
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Format</span>
                  <span className="text-sm font-medium text-foreground flex items-center gap-2">
                    <booking.format.icon className="w-4 h-4 text-primary" />
                    {booking.format.title}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Motif</span>
                  <span className="text-sm font-medium text-foreground">{booking.motif}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Créneau</span>
                  <span className="text-sm font-medium text-foreground">
                    {booking.slot.dayLabel} · {booking.slot.time}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-8">
                <EyeOff className="w-4 h-4 text-primary" />
                Votre employeur ne reçoit aucune information sur cette séance.
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {(booking.format.id === 'chat' || booking.format.id === 'visio') && (
                  <Button asChild className="rounded-xl gap-2">
                    <Link to="/chatbot">
                      <MessageSquare className="w-4 h-4" />
                      Accéder à mon espace
                    </Link>
                  </Button>
                )}
                <Button variant="outline" onClick={reset} className="rounded-xl gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Nouvelle réservation
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  /* ------------------------------- Booking form ------------------------------- */
  return (
    <div className="relative p-6 lg:p-10 max-w-4xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Séances anonymes pour employés
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Consultez un psychologue en toute confidentialité, sans que votre identité soit communiquée
          à l'employeur. En ligne (chat ou visio) ou en présentiel, selon votre préférence.
        </p>
      </div>

      {/* Anonymity banner */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/15 mb-8 relative z-10">
        <EyeOff className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">100 % anonyme.</span> Aucune donnée
          personnelle n'est demandée et votre employeur ne reçoit jamais votre identité ni le contenu
          des séances.
        </p>
      </div>

      <div className="space-y-8 relative z-10">
        {/* Format */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            1. Choisissez un format
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {formats.map((f) => {
              const selected = formatId === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormatId(f.id)}
                  className={`text-left p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                      : 'border-border/60 hover:border-primary/30 bg-card'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
                      selected ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <f.icon className="w-5 h-5" />
                  </div>
                  <p className="font-heading font-semibold text-foreground mb-1">{f.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Motif */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            2. Motif de la consultation <span className="text-muted-foreground font-normal text-sm">(optionnel)</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {motifs.map((m) => {
              const selected = motif === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMotif(selected ? null : m)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    selected
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </section>

        {/* Slot */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            3. Choisissez un créneau
          </h2>
          <div className="space-y-4">
            {slotDays.map((day) => {
              const dayLabel = format(day, 'EEEE d MMMM', { locale: fr });
              return (
                <div key={dayLabel} className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground capitalize w-44 flex-shrink-0">
                    <CalendarClock className="w-4 h-4" />
                    {dayLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {slotTimes.map((time) => {
                      const selected = slot?.dayLabel === dayLabel && slot?.time === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSlot({ dayLabel, time })}
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all ${
                            selected
                              ? 'bg-primary text-primary-foreground border-primary'
                              : 'bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Note */}
        <section>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
            4. Un message pour le psychologue <span className="text-muted-foreground font-normal text-sm">(optionnel)</span>
          </h2>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Décrivez librement ce que vous souhaitez aborder. Aucune donnée identifiante n'est requise."
            className="rounded-xl min-h-[100px] resize-none"
          />
        </section>

        {/* Summary + confirm */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-muted/40 border border-border/50">
          <div className="text-sm text-muted-foreground">
            {canBook ? (
              <span className="flex flex-wrap items-center gap-x-2">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  {formats.find((f) => f.id === formatId)?.title}
                </Badge>
                <span>{slot.dayLabel} · {slot.time}</span>
              </span>
            ) : (
              'Choisissez au minimum un format et un créneau.'
            )}
          </div>
          <Button onClick={confirm} disabled={!canBook} className="rounded-xl h-12 px-6 gap-2 flex-shrink-0">
            Réserver ma séance anonyme
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
