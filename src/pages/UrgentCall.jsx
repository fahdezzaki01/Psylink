import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Heart, Clock, Shield, AlertTriangle } from 'lucide-react';
import FloralDecor from '@/components/layout/FloralDecor';

const emergencyNumbers = [
  {
    name: "SAMU - Urgences médicales",
    number: "15",
    description: "En cas d'urgence médicale grave au Maroc.",
    available: "24h/24, 7j/7",
    urgent: true
  },
  {
    name: "Protection Civile",
    number: "150",
    description: "Secours et protection civile au Maroc.",
    available: "24h/24, 7j/7",
    urgent: true
  },
  {
    name: "Gendarmerie Royale",
    number: "177",
    description: "Gendarmerie royale marocaine.",
    available: "24h/24, 7j/7",
    urgent: false
  },
  {
    name: "Police Nationale",
    number: "190",
    description: "Police nationale pour toute situation d'urgence.",
    available: "24h/24, 7j/7",
    urgent: false
  },
  {
    name: "Allo Enfance Maltraitée",
    number: "116",
    description: "Soutien et signalement pour les enfants en danger.",
    available: "24h/24, 7j/7",
    urgent: false
  },
  {
    name: "Ligne d'écoute psychologique",
    number: "0801 004 747",
    description: "Écoute et soutien psychologique pour personnes en détresse.",
    available: "Lundi-vendredi, 8h-20h",
    urgent: false
  }
];

export default function UrgentCall() {
  return (
    <div className="relative p-6 lg:p-10 max-w-3xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <Phone className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Appel urgent
            </h1>
            <p className="text-muted-foreground">Vous n'êtes pas seul·e</p>
          </div>
        </div>
      </div>

      {/* Important notice */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="mb-8 border-destructive/20 bg-destructive/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">En cas de danger immédiat</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Si vous ou quelqu'un que vous connaissez êtes en danger immédiat, 
                  appelez le <strong>15 (SAMU)</strong> ou le <strong>150 (Protection Civile)</strong>.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Emergency numbers */}
      <div className="space-y-4">
        {emergencyNumbers.map((item, i) => (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={`border-border/50 hover:shadow-md transition-all ${item.urgent ? 'border-destructive/20' : ''}`}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {item.urgent && (
                        <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                      )}
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {item.available}
                    </div>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className={`rounded-xl gap-2 min-w-[140px] ${
                      item.urgent 
                        ? 'bg-destructive hover:bg-destructive/90 shadow-lg shadow-destructive/20' 
                        : ''
                    }`}
                  >
                    <a href={`tel:${item.number.replace(/\s/g, '')}`}>
                      <Phone className="w-4 h-4" />
                      Appeler
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Reassurance section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-center"
      >
        <div className="bg-primary/5 rounded-2xl p-8 relative overflow-hidden">
          <FloralDecor variant="bottom-right" className="w-[100px] h-[100px]" />
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Heart className="w-7 h-7 text-primary" />
            </div>
          </div>
          <h3 className="font-heading text-xl font-semibold mb-3">Demander de l'aide est un acte de courage</h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            Il n'y a aucune honte à chercher du soutien. Chaque appel est un pas vers le mieux-être. 
            Des professionnels sont là pour vous écouter sans jugement.
          </p>
        </div>
      </motion.div>
    </div>
  );
}