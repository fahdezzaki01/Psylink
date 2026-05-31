import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2, Check, Sparkles, ArrowRight, Mail, Lock, CheckCircle2, RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import {
  plans, features, TIERS, getActivePlanId, setActivePlan,
} from '@/lib/businessPlans';

export default function Business() {
  const { toast } = useToast();
  const [billing, setBilling] = useState('monthly');
  const [activePlanId, setActivePlanId] = useState(() => getActivePlanId());

  const activePlan = plans.find((p) => p.id === activePlanId) || null;
  const activeLevel = activePlan ? TIERS[activePlan.id] : 0;

  const selectPlan = (plan) => {
    setActivePlanId(plan.id);
    setActivePlan(plan.id);
    toast({
      title: `Abonnement ${plan.name} activé 🎉`,
      description: 'Vos fonctionnalités sont débloquées ci-dessous et dans le menu « Fonctionnalités ».',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelPlan = () => {
    setActivePlanId(null);
    setActivePlan(null);
    toast({ title: 'Abonnement annulé', description: 'Vous pouvez choisir une nouvelle offre.' });
  };

  return (
    <div className="relative overflow-hidden p-6 lg:p-10 max-w-6xl mx-auto">
      <FloralDecor variant="top-right" className="w-[200px] h-[200px]" />
      <FloralDecor variant="bottom-left" className="w-[180px] h-[180px]" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Building2 className="w-4 h-4" />
            <span>Entreprises</span>
          </div>

          <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Prenez soin de vos{' '}
            <span className="text-primary italic">équipes</span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Des formules pensées pour le bien-être psychologique de vos collaborateurs,
            de la sensibilisation à l'accompagnement complet.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Économisez jusqu'à 17% avec l'abonnement annuel.</span>
          </div>
        </motion.div>
      </div>

      {/* Active subscription space */}
      {activePlan && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 relative z-10"
        >
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 relative overflow-hidden">
            <FloralDecor variant="top-right" className="w-[140px] h-[140px]" />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Votre espace entreprise</p>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    Abonnement actif : {activePlan.name}
                  </h2>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl gap-2" onClick={cancelPlan}>
                <RefreshCw className="w-4 h-4" />
                Changer d'offre
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-4 relative z-10">
              {features.map((feature) => {
                const unlocked = activeLevel >= TIERS[feature.minTier];
                const requiredPlan = plans.find((p) => p.id === feature.minTier);
                return (
                  <div
                    key={feature.id}
                    className={`flex gap-4 p-5 rounded-2xl border transition-all ${
                      unlocked
                        ? 'bg-card border-border/50'
                        : 'bg-muted/30 border-border/30 opacity-70'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        unlocked ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {unlocked ? <feature.icon className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {feature.title}
                        </h3>
                        {unlocked ? (
                          <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                            Inclus
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[10px] text-muted-foreground">
                            {requiredPlan?.name}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                      {unlocked && feature.available && feature.path && (
                        <Button asChild variant="link" className="h-auto p-0 mt-2 text-primary">
                          <Link to={feature.path}>
                            Ouvrir l'outil
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </Link>
                        </Button>
                      )}
                      {unlocked && !feature.available && (
                        <span className="inline-block mt-2 text-xs text-muted-foreground italic">
                          Bientôt disponible
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>
      )}

      {/* Billing toggle */}
      <div className="flex justify-center mb-12 relative z-10">
        <Tabs value={billing} onValueChange={setBilling}>
          <TabsList className="bg-muted/50 p-1.5 rounded-xl">
            <TabsTrigger value="monthly" className="rounded-lg px-6">Mensuel</TabsTrigger>
            <TabsTrigger value="yearly" className="rounded-lg px-6">
              Annuel
              <Badge variant="outline" className="ml-2 text-[10px] bg-accent/10 text-accent border-accent/20">
                2 mois offerts
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-6 relative z-10">
        {plans.map((plan, i) => {
          const isQuote = plan.monthly === 'Sur devis';
          const price = billing === 'monthly' ? plan.monthly : plan.yearly;
          const period = isQuote ? '' : billing === 'monthly' ? '/ mois' : '/ an';
          const isCurrent = activePlanId === plan.id;
          const planFeatures = features.filter((f) => TIERS[plan.id] >= TIERS[f.minTier]);

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card
                className={`relative h-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 ${
                  isCurrent
                    ? 'border-primary ring-2 ring-primary/30'
                    : plan.popular
                    ? 'border-primary/30 shadow-lg shadow-primary/10'
                    : 'border-border/50 hover:border-primary/20'
                }`}
              >
                {(plan.popular || isCurrent) && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                      {isCurrent ? 'Offre actuelle' : 'Le plus populaire'}
                    </Badge>
                  </div>
                )}

                <CardContent className="p-8 flex flex-col h-full">
                  <div className={`w-12 h-12 rounded-xl ${plan.color} flex items-center justify-center mb-5`}>
                    <Building2 className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    <span className="font-heading text-3xl font-bold text-foreground">{price}</span>
                    {period && <span className="text-muted-foreground text-sm ml-1">{period}</span>}
                    {!isQuote && billing === 'yearly' && (
                      <p className="text-xs text-accent mt-1">2 mois gratuits inclus</p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {planFeatures.map((feature) => (
                      <li key={feature.id} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </span>
                        {feature.title}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={isCurrent ? 'outline' : plan.popular ? 'default' : 'outline'}
                    className={`rounded-xl w-full h-12 ${plan.popular && !isCurrent ? 'shadow-lg shadow-primary/20' : ''}`}
                    disabled={isCurrent}
                    onClick={() => selectPlan(plan)}
                  >
                    {isCurrent ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Offre activée
                      </>
                    ) : isQuote ? (
                      <>
                        Activer (prototype)
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Choisir cette offre
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <section className="mt-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center bg-primary/5 rounded-3xl p-12 relative overflow-hidden">
          <FloralDecor variant="bottom-right" className="w-[180px] h-[180px]" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 relative z-10">
            Un projet sur mesure pour votre entreprise ?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 relative z-10">
            Parlons de vos besoins et construisons ensemble une solution adaptée à vos équipes.
          </p>
          <Button asChild size="lg" className="rounded-xl px-8 h-14 text-base shadow-lg shadow-primary/20 relative z-10">
            <a href="mailto:contact@psylink.ma">
              <Mail className="w-4 h-4 mr-2" />
              Contactez notre équipe
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
