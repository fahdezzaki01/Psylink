import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart, Check, Sparkles, ArrowRight, CheckCircle2, RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import FloralDecor from '@/components/layout/FloralDecor';
import {
  individualPlans, getActiveIndividualPlanId, setActiveIndividualPlan,
} from '@/lib/individualPlans';

/**
 * Individual ("Particuliers") subscription plans.
 * - `gate` mode: full-screen mandatory step shown right after onboarding.
 *   Selecting a plan calls `onComplete()` to enter the app.
 * - default mode: a regular in-app page to review / change the offer.
 */
export default function IndividualPlans({ gate = false, onComplete }) {
  const { toast } = useToast();
  const [billing, setBilling] = useState('monthly');
  const [activePlanId, setActivePlanId] = useState(() => getActiveIndividualPlanId());

  const selectPlan = (plan) => {
    setActivePlanId(plan.id);
    setActiveIndividualPlan(plan.id);
    if (gate) {
      if (onComplete) onComplete();
      return;
    }
    toast({
      title: `Abonnement ${plan.name} activé 🎉`,
      description: 'Votre offre personnelle est maintenant active.',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelPlan = () => {
    setActivePlanId(null);
    setActiveIndividualPlan(null);
    toast({ title: 'Abonnement annulé', description: 'Vous pouvez choisir une nouvelle offre.' });
  };

  const activePlan = individualPlans.find((p) => p.id === activePlanId) || null;

  const Wrapper = gate
    ? ({ children }) => (
        <div className="min-h-screen bg-background overflow-y-auto">{children}</div>
      )
    : ({ children }) => <>{children}</>;

  return (
    <Wrapper>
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
              <Heart className="w-4 h-4" />
              <span>Particuliers</span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
              Choisissez votre{' '}
              <span className="text-primary italic">formule</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {gate
                ? 'Bienvenue ! Sélectionnez l\'offre qui vous correspond pour commencer votre parcours bien-être.'
                : 'Des formules pensées pour votre bien-être psychologique au quotidien.'}
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>2 mois gratuits avec l'abonnement annuel.</span>
            </div>
          </motion.div>
        </div>

        {/* Active subscription banner (page mode only) */}
        {!gate && activePlan && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 relative z-10"
          >
            <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
              <FloralDecor variant="top-right" className="w-[120px] h-[120px]" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Votre formule personnelle</p>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    Abonnement actif : {activePlan.name}
                  </h2>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl gap-2 relative z-10" onClick={cancelPlan}>
                <RefreshCw className="w-4 h-4" />
                Changer d'offre
              </Button>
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
          {individualPlans.map((plan, i) => {
            const isFree = plan.monthly === 'Gratuit';
            const price = billing === 'monthly' ? plan.monthly : plan.yearly;
            const period = isFree ? '' : billing === 'monthly' ? '/ mois' : '/ an';
            const isCurrent = activePlanId === plan.id;
            const Icon = plan.icon;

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
                      <Icon className="w-6 h-6" />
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
                      {!isFree && billing === 'yearly' && (
                        <p className="text-xs text-accent mt-1">2 mois gratuits inclus</p>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-primary" />
                          </span>
                          {perk}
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
                      ) : (
                        <>
                          {isFree ? 'Commencer gratuitement' : 'Choisir cette offre'}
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

        {gate && (
          <p className="text-center text-sm text-muted-foreground mt-8 relative z-10">
            Vous pourrez changer d'offre à tout moment depuis « Mon abonnement ».
          </p>
        )}
      </div>
    </Wrapper>
  );
}
