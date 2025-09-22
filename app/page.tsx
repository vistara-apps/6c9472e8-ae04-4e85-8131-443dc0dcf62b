'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AgentDashboard } from '../components/AgentDashboard';
import { CreateAgent } from '../components/CreateAgent';
import { BetFeed } from '../components/BetFeed';
import { SocialShare } from '../components/SocialShare';

export default function HomePage() {
  const [activeView, setActiveView] = useState<'dashboard' | 'create' | 'feed'>('dashboard');
  const [shareData, setShareData] = useState<any>(null);

  const handleShare = (data: any) => {
    setShareData(data);
  };

  const handleCloseShare = () => {
    setShareData(null);
  };

  return (
    <AppShell activeView={activeView} onViewChange={setActiveView}>
      {activeView === 'dashboard' && (
        <AgentDashboard onShare={handleShare} />
      )}
      {activeView === 'create' && (
        <CreateAgent onComplete={() => setActiveView('dashboard')} />
      )}
      {activeView === 'feed' && (
        <BetFeed onShare={handleShare} />
      )}
      
      {shareData && (
        <SocialShare
          data={shareData}
          onClose={handleCloseShare}
        />
      )}
    </AppShell>
  );
}
