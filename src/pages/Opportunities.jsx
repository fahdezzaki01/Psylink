import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, MapPin, Calendar, Mail, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import FloralDecor from '@/components/layout/FloralDecor';

const typeLabels = {
  'stage': '🎓 Stage',
  'emploi': '💼 Emploi',
  'bénévolat': '🤝 Bénévolat',
  'formation': '📚 Formation',
  'recherche': '🔬 Recherche'
};

const typeColors = {
  'stage': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  'emploi': 'bg-primary/10 text-primary border-primary/20',
  'bénévolat': 'bg-accent/10 text-accent border-accent/20',
  'formation': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
  'recherche': 'bg-chart-5/10 text-chart-5 border-chart-5/20',
};

const types = ['tout', 'stage', 'emploi', 'bénévolat', 'formation', 'recherche'];

export default function Opportunities() {
  const [activeType, setActiveType] = useState('tout');

  const { data: opportunities = [], isLoading } = useQuery({
    queryKey: ['opportunities'],
    queryFn: () => base44.entities.Opportunity.filter({ is_active: true }, '-created_date'),
  });

  const filtered = activeType === 'tout'
    ? opportunities
    : opportunities.filter(o => o.type === activeType);

  return (
    <div className="relative p-6 lg:p-10 max-w-4xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Opportunités
            </h1>
            <p className="text-muted-foreground">Pour les jeunes psychologues</p>
          </div>
        </div>
      </div>

      <Tabs value={activeType} onValueChange={setActiveType} className="mb-8">
        <TabsList className="flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl">
          {types.map(t => (
            <TabsTrigger key={t} value={t} className="rounded-lg text-xs capitalize">
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="space-y-4">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="p-6 rounded-xl border border-border/50">
              <Skeleton className="h-6 w-48 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((opp, i) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="border-border/50 hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {opp.title}
                        </h3>
                        <Badge variant="outline" className={`text-xs ${typeColors[opp.type] || ''}`}>
                          {typeLabels[opp.type] || opp.type}
                        </Badge>
                      </div>
                      
                      {opp.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {opp.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                        {opp.location && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {opp.location}
                          </span>
                        )}
                        {opp.deadline && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            Date limite: {format(new Date(opp.deadline), "d MMMM yyyy", { locale: fr })}
                          </span>
                        )}
                      </div>

                      {opp.requirements && (
                        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                          <p className="text-xs font-medium text-foreground mb-1">Prérequis :</p>
                          <p className="text-xs text-muted-foreground">{opp.requirements}</p>
                        </div>
                      )}
                    </div>

                    {opp.contact_email && (
                      <Button asChild variant="outline" className="rounded-xl gap-2 flex-shrink-0">
                        <a href={`mailto:${opp.contact_email}`}>
                          <Mail className="w-4 h-4" />
                          Postuler
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-2xl">
          <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">Aucune opportunité disponible</p>
          <p className="text-muted-foreground text-sm mt-1">
            {activeType !== 'tout' ? 'Essayez une autre catégorie.' : 'Revenez bientôt pour découvrir de nouvelles offres.'}
          </p>
        </div>
      )}
    </div>
  );
}