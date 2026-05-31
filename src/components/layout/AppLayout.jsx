import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Home, MessageCircle, Bot, Phone, GraduationCap, Briefcase,
  Menu, X, Heart, LogOut, Building2, Lock, Sparkles, CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { features, getActiveLevel, TIERS, PLAN_CHANGE_EVENT } from '@/lib/businessPlans';

const navItems = [
  { path: '/', label: 'Accueil', icon: Home },
  { path: '/abonnement', label: 'Mon abonnement', icon: CreditCard },
  { path: '/posts', label: 'Espace anonyme', icon: MessageCircle },
  { path: '/chatbot', label: 'Assistant', icon: Bot },
  { path: '/urgence', label: 'Appel urgent', icon: Phone },
  { path: '/partenariats', label: 'Partenariats', icon: GraduationCap },
  { path: '/opportunites', label: 'Opportunités', icon: Briefcase },
  { path: '/entreprises', label: 'Entreprises', icon: Building2 },
];

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [planLevel, setPlanLevel] = useState(() => getActiveLevel());
  const location = useLocation();

  // Keep the "Fonctionnalités" menu in sync when the user (de)activates a plan.
  useEffect(() => {
    const update = () => setPlanLevel(getActiveLevel());
    window.addEventListener(PLAN_CHANGE_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(PLAN_CHANGE_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const unlockedFeatures = features.filter(
    (f) => f.available && f.path && planLevel >= TIERS[f.minTier]
  );

  const renderFeatureNav = (onNavigate, size = 'desktop') => {
    const linkBase =
      size === 'desktop'
        ? 'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200'
        : 'flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium transition-all';
    return (
      <div className="pt-4 mt-2 border-t border-border/60">
        <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Fonctionnalités
        </p>
        {unlockedFeatures.length > 0 ? (
          unlockedFeatures.map((f) => {
            const isActive = location.pathname === f.path;
            return (
              <Link
                key={f.id}
                to={f.path}
                onClick={onNavigate}
                className={`${linkBase} ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <f.icon className="w-4 h-4" />
                {f.title}
              </Link>
            );
          })
        ) : (
          <Link
            to="/entreprises"
            onClick={onNavigate}
            className={`${linkBase} text-muted-foreground hover:text-foreground hover:bg-muted`}
          >
            <Lock className="w-4 h-4" />
            <span className="flex items-center gap-1.5">
              Choisir une offre
              <Sparkles className="w-3.5 h-3.5 text-accent" />
            </span>
          </Link>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/50 backdrop-blur-sm fixed h-full z-30">
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-semibold text-foreground">Psylink</h1>
              <p className="text-[10px] text-muted-foreground tracking-wider uppercase">Santé mentale</p>
            </div>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
          {renderFeatureNav(undefined, 'desktop')}
        </nav>

        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-foreground"
            onClick={() => base44.auth.logout()}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary" />
            </div>
            <span className="font-heading text-lg font-semibold">Psylink</span>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary" />
              </div>
              <span className="font-heading text-lg font-semibold">Psylink</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-60px)]">
            {navItems.map(item => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium transition-all ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
            {renderFeatureNav(() => setMobileOpen(false), 'mobile')}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0">
        <div className="min-h-screen">
          <Outlet />
        </div>
      </main>
    </div>
  );
}