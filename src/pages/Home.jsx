import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Bot, Phone, GraduationCap, Briefcase, Heart, Shield, Users, ArrowRight, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import FloralDecor from '@/components/layout/FloralDecor';

const features = [
  {
    icon: MessageCircle,
    title: "Espace anonyme",
    description: "Partagez vos pensées en toute confidentialité dans un espace bienveillant et sécurisé.",
    link: "/posts",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Bot,
    title: "Assistant IA",
    description: "Un compagnon disponible 24/7 pour vous écouter et vous guider vers les bonnes ressources.",
    link: "/chatbot",
    color: "bg-accent/10 text-accent"
  },
  {
    icon: Phone,
    title: "Appel urgent",
    description: "Accédez immédiatement à une aide professionnelle en cas de détresse.",
    link: "/urgence",
    color: "bg-destructive/10 text-destructive"
  },
  {
    icon: GraduationCap,
    title: "Partenariats",
    description: "Découvrez nos collaborations avec les universités pour un meilleur accompagnement.",
    link: "/partenariats",
    color: "bg-chart-2/20 text-chart-2"
  },
  {
    icon: Briefcase,
    title: "Opportunités",
    description: "Des offres pour les jeunes psychologues souhaitant développer leur carrière.",
    link: "/opportunites",
    color: "bg-chart-4/20 text-chart-4"
  }
];

const values = [
  { icon: Shield, title: "Confidentialité", text: "Vos données sont protégées et votre anonymat garanti." },
  { icon: Heart, title: "Bienveillance", text: "Un espace sans jugement, centré sur votre bien-être." },
  { icon: Users, title: "Communauté", text: "Vous n'êtes pas seul·e. Rejoignez une communauté solidaire." }
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 lg:px-12">
        <FloralDecor variant="top-right" className="lg:w-[300px] lg:h-[300px]" />
        <FloralDecor variant="bottom-left" className="lg:w-[250px] lg:h-[250px]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <Heart className="w-4 h-4" />
              <span>Votre bien-être, notre priorité</span>
            </div>
            
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Prenez soin de votre{' '}
              <span className="text-primary italic">santé mentale</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Psylink vous offre un accompagnement psychologique accessible, 
              un espace d'échange anonyme et sécurisé, et des ressources pour 
              votre bien-être quotidien.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-xl px-8 h-14 text-base shadow-lg shadow-primary/20">
                <Link to="/posts">
                  Commencer maintenant
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl px-8 h-14 text-base">
                <Link to="/chatbot">
                  Parler à l'assistant
                </Link>
              </Button>
            </div>

            <div className="mt-6 flex justify-center">
              <Button asChild variant="ghost" size="lg" className="rounded-xl px-8 h-14 text-base text-primary hover:bg-primary/10">
                <Link to="/entreprises">
                  <Building2 className="w-4 h-4 mr-2" />
                  Rejoindre PsyLink en tant qu'entreprise
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 lg:px-12 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos services
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Des outils pensés pour vous accompagner à chaque étape de votre parcours.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link to={feature.link}>
                  <Card className="group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border-border/50 hover:border-primary/20 h-full cursor-pointer">
                    <CardContent className="p-8">
                      <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 lg:px-12 py-20 relative">
        <FloralDecor variant="top-left" className="w-[150px] h-[150px]" />
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos valeurs
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-12 py-20">
        <div className="max-w-3xl mx-auto text-center bg-primary/5 rounded-3xl p-12 relative overflow-hidden">
          <FloralDecor variant="bottom-right" className="w-[180px] h-[180px]" />
          <h2 className="font-heading text-3xl font-bold mb-4 relative z-10">
            Vous n'êtes pas seul·e
          </h2>
          <p className="text-muted-foreground text-lg mb-8 relative z-10">
            Rejoignez notre communauté bienveillante et commencez votre chemin vers le mieux-être.
          </p>
          <Button asChild size="lg" className="rounded-xl px-8 h-14 text-base shadow-lg shadow-primary/20 relative z-10">
            <Link to="/posts">
              Rejoindre la communauté
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}