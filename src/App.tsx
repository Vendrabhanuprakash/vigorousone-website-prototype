import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServiceExplorer } from './components/ServiceExplorer';
import { ApproachJourneySection } from './components/ApproachJourneySection';
import { EcosystemSection } from './components/EcosystemSection';
import { InsightsSection } from './components/InsightsSection';
import { CareersSection } from './components/CareersSection';
import { BottomCtaAndFooter } from './components/BottomCtaAndFooter';
import { ChallengeWizardModal } from './components/ChallengeWizardModal';
import { ConversationModal } from './components/ConversationModal';

export default function App() {
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [initialServiceRequirement, setInitialServiceRequirement] = useState<string | undefined>(
    undefined
  );
  const [conversationOpen, setConversationOpen] = useState(false);

  const openChallengeWizard = (preselectedService?: string) => {
    setInitialServiceRequirement(preselectedService);
    setChallengeOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0B0F14]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B0F14] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onOpenConversation={() => setConversationOpen(true)} />

        <main id="main-content" className="flex-1">
          <HeroSection
            onOpenConversation={() => setConversationOpen(true)}
            onOpenChallenge={() => openChallengeWizard()}
          />

          <AboutSection />

          <ServiceExplorer
            onSelectServiceForChallenge={(serviceTitle) => openChallengeWizard(serviceTitle)}
          />

          <ApproachJourneySection onOpenChallenge={() => openChallengeWizard()} />

          <EcosystemSection onOpenChallenge={() => openChallengeWizard()} />

          <InsightsSection />

          <CareersSection />
        </main>

        <BottomCtaAndFooter
          onOpenConversation={() => setConversationOpen(true)}
          onOpenChallenge={() => openChallengeWizard()}
        />

        <ChallengeWizardModal
          open={challengeOpen}
          initialRequirement={initialServiceRequirement}
          onClose={() => {
            setChallengeOpen(false);
            setInitialServiceRequirement(undefined);
          }}
        />

        <ConversationModal
          open={conversationOpen}
          onClose={() => setConversationOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
