import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { GraduationCap, ExternalLink, Handshake, Users, BookOpen } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import FloralDecor from '@/components/layout/FloralDecor';

const benefits = [
  { icon: Users, title: "Accompagnement étudiant", text: "Soutien psychologique accessible aux étudiants partenaires." },
  { icon: BookOpen, title: "Recherche collaborative", text: "Études et projets de recherche en santé mentale." },
  { icon: Handshake, title: "Stages & formations", text: "Opportunités pratiques pour les futurs psychologues." },
];

const statusLabels = {
  'actif': 'Actif',
  'en_discussion': 'En discussion',
  'terminé': 'Terminé'
};

const statusColors = {
  'actif': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  'en_discussion': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
  'terminé': 'bg-muted text-muted-foreground border-border',
};

export default function Partnerships() {
  const { data: partnerships = [], isLoading } = useQuery({
    queryKey: ['partnerships'],
    queryFn: () => base44.entities.Partnership.list('-created_date'),
  });

  return (
    <div className="relative p-6 lg:p-10 max-w-5xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />

      <div className="mb-10">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
          Partenariats universitaires
        </h1>
        <p className="text-muted-foreground text-lg">
          Nos collaborations avec les universités pour un meilleur accompagnement.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full border-border/50">
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Partnerships list */}
      <h2 className="font-heading text-2xl font-bold mb-6">Nos partenaires</h2>

      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="p-6 rounded-xl border border-border/50">
              <Skeleton className="h-6 w-48 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : partnerships.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {partnerships.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="h-full border-border/50 hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                        {p.logo_url ? (
                          <img src={p.logo_url} alt={p.university_name} className="w-8 h-8 object-contain rounded" />
                        ) : (
                          <GraduationCap className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold">{p.university_name}</h3>
                        <Badge variant="outline" className={`text-xs mt-1 ${statusColors[p.status] || ''}`}>
                          {statusLabels[p.status] || p.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {p.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                  )}
                  {p.website_url && (
                    <Button variant="outline" size="sm" asChild className="rounded-lg gap-2">
                      <a href={p.website_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3" />
                        Visiter le site
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-2xl">
          <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">Partenariats en cours de développement</p>
          <p className="text-muted-foreground text-sm mt-1">Revenez bientôt pour découvrir nos universités partenaires.</p>
        </div>
      )}
    </div>
  );
}