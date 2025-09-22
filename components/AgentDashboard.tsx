'use client';

import { useState, useEffect } from 'react';
import { AgentCard } from './AgentCard';
import { WalletConnectButton } from './WalletConnectButton';
import { Agent, ShareData } from '../lib/types';
import { formatCurrency } from '../lib/utils';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface AgentDashboardProps {
  onShare: (data: ShareData) => void;
}

export function AgentDashboard({ onShare }: AgentDashboardProps) {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [totalBalance, setTotalBalance] = useState(100);
  const [totalPnL, setTotalPnL] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  // Mock data for demonstration
  useEffect(() => {
    const mockAgents: Agent[] = [
      {
        agentId: 'agent_1',
        userId: 'user_1',
        name: 'Momentum Hunter',
        strategyType: 'momentum',
        riskParams: {
          betSize: 10,
          stopLoss: 20,
          takeProfit: 50,
          maxDailyLoss: 100,
        },
        status: 'active',
        balance: 150,
        totalPnL: 50,
        winRate: 65,
        createdAt: new Date(Date.now() - 86400000 * 2),
        updatedAt: new Date(),
      },
      {
        agentId: 'agent_2',
        userId: 'user_1',
        name: 'RSI Master',
        strategyType: 'rsi',
        riskParams: {
          betSize: 15,
          stopLoss: 25,
          takeProfit: 40,
          maxDailyLoss: 150,
        },
        status: 'active',
        balance: 80,
        totalPnL: -20,
        winRate: 45,
        createdAt: new Date(Date.now() - 86400000 * 5),
        updatedAt: new Date(),
      },
    ];
    
    setAgents(mockAgents);
    
    const total = mockAgents.reduce((sum, agent) => sum + agent.totalPnL, 0);
    setTotalPnL(total);
  }, []);

  const handleShareAgent = (agent: Agent) => {
    const shareData: ShareData = {
      type: 'agent_performance',
      title: `${agent.name} Performance`,
      subtitle: `${agent.winRate.toFixed(1)}% win rate`,
      value: formatCurrency(agent.totalPnL),
      change: agent.totalPnL >= 0 ? `+${agent.totalPnL.toFixed(2)}%` : `${agent.totalPnL.toFixed(2)}%`,
      emoji: agent.totalPnL >= 0 ? '🚀' : '📉',
    };
    onShare(shareData);
  };

  if (!isConnected) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            Welcome to AgentBet
          </h2>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Deploy AI agents that automate prediction market bets based on your chosen strategies.
          </p>
          <WalletConnectButton onConnect={() => setIsConnected(true)} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Portfolio Overview</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-secondary text-sm">Total Balance</span>
              <DollarSign className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {formatCurrency(totalBalance)}
            </div>
          </div>
          
          <div className="bg-background rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-secondary text-sm">Total P&L</span>
              {totalPnL >= 0 ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
            </div>
            <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-success' : 'text-danger'}`}>
              {formatCurrency(totalPnL)}
            </div>
          </div>
        </div>
      </div>

      {/* Active Agents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">My Agents</h2>
          <span className="text-text-secondary text-sm">
            {agents.filter(a => a.status === 'active').length} active
          </span>
        </div>
        
        <div className="space-y-4">
          {agents.map((agent) => (
            <AgentCard
              key={agent.agentId}
              agent={agent}
              onShare={() => handleShareAgent(agent)}
            />
          ))}
          
          {agents.length === 0 && (
            <div className="text-center py-8 bg-surface rounded-lg">
              <p className="text-text-secondary mb-4">No agents created yet</p>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200">
                Create Your First Agent
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
