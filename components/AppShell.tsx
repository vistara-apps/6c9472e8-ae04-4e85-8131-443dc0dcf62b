'use client';

import { ReactNode } from 'react';
import { Home, Plus, Activity, User, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface AppShellProps {
  children: ReactNode;
  activeView: 'dashboard' | 'create' | 'feed';
  onViewChange: (view: 'dashboard' | 'create' | 'feed') => void;
}

export function AppShell({ children, activeView, onViewChange }: AppShellProps) {
  const navItems = [
    { id: 'dashboard', label: 'Agents', icon: Home },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'feed', label: 'Feed', icon: Activity },
  ] as const;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-surface/50 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-text-primary">AgentBet</h1>
              <p className="text-xs text-text-secondary">Prediction Markets</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg hover:bg-surface/50 transition-colors duration-200">
              <User className="w-5 h-5 text-text-secondary" />
            </button>
            <button className="p-2 rounded-lg hover:bg-surface/50 transition-colors duration-200">
              <Settings className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-surface/50 px-4 py-2">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={cn(
                    'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors duration-200',
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
