import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import FloralDecor from '@/components/layout/FloralDecor';
import { Heart, ChevronRight, User, Calendar, Users } from 'lucide-react';

const steps = [
{ id: 'name', icon: User, label: 'Votre identité' },
{ id: 'age', icon: Calendar, label: 'Votre âge' },
{ id: 'gender', icon: Users, label: 'Votre genre' }];


const genderOptions = [
{ value: 'femme', label: 'Femme' },
{ value: 'homme', label: 'Homme' },
{ value: 'non_binaire', label: 'Non-binaire' },
{ value: 'prefere_ne_pas_dire', label: 'Préfère ne pas dire' }];


export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ first_name: '', last_name: '', age: '', gender: '' });
  const [loading, setLoading] = useState(false);

  const currentStep = steps[step];

  const canContinue = () => {
    if (step === 0) return form.first_name.trim() && form.last_name.trim();
    if (step === 1) return form.age && parseInt(form.age) > 0 && parseInt(form.age) < 120;
    if (step === 2) return !!form.gender;
    return false;
  };

  const handleNext = async () => {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      setLoading(true);
      await base44.auth.updateMe({
        first_name: form.first_name,
        last_name: form.last_name,
        age: parseInt(form.age),
        gender: form.gender,
        onboarding_done: true
      });
      setLoading(false);
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <FloralDecor variant="top-right" />
      <FloralDecor variant="bottom-left" />

      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Bienvenue sur Psylink</h1>
          <p className="text-muted-foreground mt-2">Créons votre profil ensemble</p>
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mb-10">
          {steps.map((s, i) =>
          <div
            key={s.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
            i === step ? 'w-8 bg-primary' : i < step ? 'w-4 bg-primary/40' : 'w-4 bg-border'}`
            } />

          )}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-card rounded-2xl border border-border/50 shadow-lg p-8 mx-1">
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <currentStep.icon className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-heading text-xl font-semibold">{currentStep.label}</h2>
            </div>

            {step === 0 &&
            <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Prénom</label>
                  <Input
                  placeholder="Votre prénom"
                  value={form.first_name}
                  onChange={(e) => setForm((f) => ({ ...f, first_name: e.target.value }))}
                  className="rounded-xl"
                  autoFocus />
                
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Nom</label>
                  <Input
                  placeholder="Votre nom de famille"
                  value={form.last_name}
                  onChange={(e) => setForm((f) => ({ ...f, last_name: e.target.value }))}
                  className="rounded-xl"
                  onKeyDown={(e) => e.key === 'Enter' && canContinue() && handleNext()} />
                
                </div>
              </div>
            }

            {step === 1 &&
            <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Âge</label>
                <Input
                type="number"
                placeholder="Votre âge"
                value={form.age}
                min={1}
                max={119}
                onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
                className="rounded-xl"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && canContinue() && handleNext()} />
              
              </div>
            }

            {step === 2 &&
            <div className="grid grid-cols-2 gap-3">
                {genderOptions.map((opt) =>
              <button
                key={opt.value}
                onClick={() => setForm((f) => ({ ...f, gender: opt.value }))}
                className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                form.gender === opt.value ?
                'border-primary bg-primary/10 text-primary' :
                'border-border bg-background hover:border-primary/40 text-foreground'}`
                }>
                
                    {opt.label}
                  </button>
              )}
              </div>
            }
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-6 flex justify-between items-center">
          <button
            onClick={() => setStep((s) => s - 1)}
            className={`text-sm text-muted-foreground hover:text-foreground transition-colors ${step === 0 ? 'invisible' : ''}`}>
            
            ← Retour
          </button>
          <Button
            onClick={handleNext}
            disabled={!canContinue() || loading}
            className="rounded-xl gap-2 px-6">
            
            {loading ? 'Enregistrement...' : step === steps.length - 1 ? 'Commencer' : 'Continuer'}
            {!loading && <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>);

}