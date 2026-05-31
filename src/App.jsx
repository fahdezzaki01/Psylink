import { useEffect, useState } from 'react'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import AppLayout from '@/components/layout/AppLayout';
import Onboarding from '@/pages/Onboarding';
import IndividualPlans from '@/pages/IndividualPlans';
import {
  getActiveIndividualPlanId, INDIVIDUAL_PLAN_CHANGE_EVENT,
} from '@/lib/individualPlans';
import Home from '@/pages/Home';
import AnonymousPosts from '@/pages/AnonymousPosts';
import Chatbot from '@/pages/Chatbot';
import UrgentCall from '@/pages/UrgentCall';
import Partnerships from '@/pages/Partnerships';
import Opportunities from '@/pages/Opportunities';
import Business from '@/pages/Business';
import StressManagement from '@/pages/StressManagement';
import AnonymousSessions from '@/pages/AnonymousSessions';
import BurnoutPrevention from '@/pages/BurnoutPrevention';
import QuickBooking from '@/pages/QuickBooking';
import Workshops from '@/pages/Workshops';
import OverloadAssistance from '@/pages/OverloadAssistance';
import TeamWellbeing from '@/pages/TeamWellbeing';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, user, checkUserAuth } = useAuth();
  const [individualPlanId, setIndividualPlanId] = useState(() => getActiveIndividualPlanId());

  // Keep the post-onboarding plan gate in sync with plan changes
  useEffect(() => {
    const sync = () => setIndividualPlanId(getActiveIndividualPlanId());
    window.addEventListener(INDIVIDUAL_PLAN_CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(INDIVIDUAL_PLAN_CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Show onboarding for new users or users who haven't completed it
  if (!user || !user.onboarding_done) {
    return <Onboarding onComplete={checkUserAuth} />;
  }

  // Right after credentials are entered, ask the user to pick a personal plan
  if (!individualPlanId) {
    return (
      <IndividualPlans
        gate
        onComplete={() => setIndividualPlanId(getActiveIndividualPlanId())}
      />
    );
  }

  // Render the main app
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<AnonymousPosts />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/urgence" element={<UrgentCall />} />
        <Route path="/partenariats" element={<Partnerships />} />
        <Route path="/opportunites" element={<Opportunities />} />
        <Route path="/abonnement" element={<IndividualPlans />} />
        <Route path="/entreprises" element={<Business />} />
        <Route path="/fonctionnalites/gestion-stress" element={<StressManagement />} />
        <Route path="/fonctionnalites/seances-anonymes" element={<AnonymousSessions />} />
        <Route path="/fonctionnalites/prevention-burnout" element={<BurnoutPrevention />} />
        <Route path="/fonctionnalites/rendez-vous" element={<QuickBooking />} />
        <Route path="/fonctionnalites/ateliers" element={<Workshops />} />
        <Route path="/fonctionnalites/assistance-surcharge" element={<OverloadAssistance />} />
        <Route path="/fonctionnalites/suivi-equipes" element={<TeamWellbeing />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App