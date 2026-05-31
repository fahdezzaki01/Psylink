import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Activity, BatteryLow, Smile, Users, TrendingUp, TrendingDown,
  AlertTriangle, EyeOff, Lightbulb, ArrowRight, Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FloralDecor from '@/components/layout/FloralDecor';
import { features, getActiveLevel, TIERS } from '@/lib/businessPlans';

const FEATURE = features.find((f) => f.id === 6);

const periodData = {
  '4 semaines': {
    labels: ['S1', 'S2', 'S3', 'S4'],
    stress: [3.1, 3.4, 4.2, 3.6],
    fatigue: [38, 42, 55, 46],
    satisfaction: [74, 71, 63, 69],
    participation: 88,
  },
  '3 mois': {
    labels: ['Mars', 'Avril', 'Mai'],
    stress: [3.0, 3.7, 3.4],
    fatigue: [40, 49, 44],
    satisfaction: [75, 66, 70],
    participation: 84,
  },
  '12 mois': {
    labels: ['Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai'],
    stress: [2.8, 3.0, 2.7, 3.2, 3.5, 3.9, 4.1, 3.6, 3.3, 3.0, 3.7, 3.4],
    fatigue: [35, 38, 34, 41, 45, 50, 54, 46, 42, 40, 49, 44],
    satisfaction: [78, 76, 80, 73, 70, 65, 62, 68, 72, 75, 66, 70],
    participation: 81,
  },
};

const departments = [
  { name: 'Support client', stress: 4.2, satisfaction: 61 },
  { name: 'Développement', stress: 3.8, satisfaction: 70 },
  { name: 'Commercial', stress: 3.5, satisfaction: 68 },
  { name: 'Marketing', stress: 2.9, satisfaction: 78 },
  { name: 'Ressources humaines', stress: 2.6, satisfaction: 83 },
];

const mean = (arr) => arr.reduce((s, v) => s + v, 0) / arr.length;

function stressBarColor(v) {
  if (v >= 4) return 'bg-destructive/70';
  if (v >= 3.3) return 'bg-chart-4/70';
  return 'bg-chart-2/70';
}

function Delta({ from, to, higherIsBetter, suffix = '' }) {
  const diff = to - from;
  const rounded = Math.round(diff * 10) / 10;
  if (rounded === 0) {
    return <span className="text-xs text-muted-foreground">stable</span>;
  }
  const good = higherIsBetter ? rounded > 0 : rounded < 0;
  const Icon = rounded > 0 ? TrendingUp : TrendingDown;
  return (
    <span className={`text-xs font-medium flex items-center gap-1 ${good ? 'text-chart-2' : 'text-destructive'}`}>
      <Icon className="w-3.5 h-3.5" />
      {rounded > 0 ? '+' : ''}{rounded}{suffix}
    </span>
  );
}

export default function TeamWellbeing() {
  const [period, setPeriod] = useState('4 semaines');
  const data = periodData[period];
  const unlocked = getActiveLevel() >= TIERS[FEATURE.minTier];

  const kpis = useMemo(() => {
    const stressAvg = Math.round(mean(data.stress) * 10) / 10;
    const fatigueAvg = Math.round(mean(data.fatigue));
    const satisfactionAvg = Math.round(mean(data.satisfaction));
    const maxStress = Math.max(...data.stress);
    const peakIndex = data.stress.indexOf(maxStress);
    return { stressAvg, fatigueAvg, satisfactionAvg, maxStress, peakIndex };
  }, [data]);

  if (!unlocked) {
    return (
      <div className="relative p-6 lg:p-10 max-w-2xl mx-auto">
        <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />
        <div className="text-center bg-muted/30 rounded-3xl p-12 mt-10">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
            <Lock className="w-7 h-7 text-muted-foreground" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-foreground mb-3">
            Fonctionnalité Enterprise Premium
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            « {FEATURE.title} » est réservée à l'offre <span className="font-medium text-foreground">Enterprise Premium</span>,
            la solution complète pour les grandes entreprises.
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

  const tenseDept = departments.find((d) => d.stress >= 4);
  const insights = [
    kpis.maxStress >= 4 &&
      `Pic de tension détecté en « ${data.labels[kpis.peakIndex]} » (stress ${kpis.maxStress}/5). Vérifiez la charge de travail sur cette période.`,
    tenseDept &&
      `L'équipe « ${tenseDept.name} » montre un stress élevé (${tenseDept.stress}/5). Envisagez d'alléger temporairement sa charge ou de renforcer l'effectif.`,
    kpis.satisfactionAvg < 70 &&
      `La satisfaction moyenne (${kpis.satisfactionAvg}%) est sous le seuil cible. Un atelier collectif peut aider à restaurer un climat positif.`,
  ].filter(Boolean);

  return (
    <div className="relative p-6 lg:p-10 max-w-5xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      {/* Header */}
      <div className="mb-6 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Fonctionnalités · Enterprise Premium</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Suivi du bien-être des équipes
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          Un tableau de bord RH anonymisé pour suivre les indicateurs globaux de bien-être, identifier
          les périodes de tension et ajuster la charge de travail ou les conditions internes.
        </p>
      </div>

      {/* Anonymization notice */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/15 mb-8 relative z-10">
        <EyeOff className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Données 100 % anonymisées.</span> Les
          indicateurs sont agrégés : aucune réponse individuelle n'est identifiable. Taux de
          participation : <span className="font-medium text-foreground">{data.participation}%</span>.
        </p>
      </div>

      {/* Period filter */}
      <div className="mb-8 relative z-10">
        <Tabs value={period} onValueChange={setPeriod}>
          <TabsList className="bg-muted/50 p-1.5 rounded-xl">
            {Object.keys(periodData).map((p) => (
              <TabsTrigger key={p} value={p} className="rounded-lg px-4 text-sm">{p}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10">
        <Card className="border-border/50">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <Delta from={data.stress[0]} to={data.stress[data.stress.length - 1]} higherIsBetter={false} />
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">{kpis.stressAvg}<span className="text-sm text-muted-foreground font-normal"> / 5</span></p>
            <p className="text-xs text-muted-foreground mt-1">Stress moyen</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-chart-4/10 text-chart-4 flex items-center justify-center">
                <BatteryLow className="w-5 h-5" />
              </div>
              <Delta from={data.fatigue[0]} to={data.fatigue[data.fatigue.length - 1]} higherIsBetter={false} suffix="pt" />
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">{kpis.fatigueAvg}<span className="text-sm text-muted-foreground font-normal"> %</span></p>
            <p className="text-xs text-muted-foreground mt-1">Niveau de fatigue</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-chart-2/10 text-chart-2 flex items-center justify-center">
                <Smile className="w-5 h-5" />
              </div>
              <Delta from={data.satisfaction[0]} to={data.satisfaction[data.satisfaction.length - 1]} higherIsBetter suffix="pt" />
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">{kpis.satisfactionAvg}<span className="text-sm text-muted-foreground font-normal"> %</span></p>
            <p className="text-xs text-muted-foreground mt-1">Satisfaction</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">{data.participation}<span className="text-sm text-muted-foreground font-normal"> %</span></p>
            <p className="text-xs text-muted-foreground mt-1">Participation</p>
          </CardContent>
        </Card>
      </div>

      {/* Stress trend */}
      <Card className="border-border/50 mb-8 relative z-10">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Évolution du stress moyen
            </h2>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-chart-2/70" /> Sain</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-chart-4/70" /> Vigilance</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-destructive/70" /> Tension</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 h-44">
            {data.stress.map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1 min-w-0">
                <span className="text-[10px] font-medium text-muted-foreground">{v}</span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-lg ${stressBarColor(v)} ${i === kpis.peakIndex && kpis.maxStress >= 4 ? 'ring-2 ring-destructive/40' : ''}`}
                    style={{ height: `${(v / 5) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground truncate w-full text-center">{data.labels[i]}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6 relative z-10">
        {/* By department */}
        <Card className="border-border/50">
          <CardContent className="p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-5">
              Par équipe
            </h2>
            <div className="space-y-4">
              {departments.map((d) => (
                <div key={d.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-foreground">{d.name}</span>
                    <div className="flex items-center gap-2">
                      {d.stress >= 4 && (
                        <Badge variant="outline" className="text-[10px] bg-destructive/10 text-destructive border-destructive/20 gap-1">
                          <AlertTriangle className="w-3 h-3" /> Sous tension
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">{d.stress}/5</span>
                    </div>
                  </div>
                  <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${stressBarColor(d.stress)}`} style={{ width: `${(d.stress / 5) * 100}%` }} />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">Satisfaction {d.satisfaction}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Insights */}
        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Alertes & recommandations
              </h2>
            </div>
            {insights.length > 0 ? (
              <div className="space-y-3">
                {insights.map((text) => (
                  <div key={text} className="flex items-start gap-3 p-3 rounded-xl bg-muted/40">
                    <AlertTriangle className="w-4 h-4 text-chart-4 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                ))}
                <Button asChild variant="outline" className="rounded-xl w-full gap-2 mt-2">
                  <Link to="/fonctionnalites/ateliers">
                    Organiser un atelier bien-être
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Aucun signal d'alerte sur cette période. Les indicateurs sont dans la zone saine.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
