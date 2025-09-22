'use client';

import { Agent } from '../lib/types';
import { formatCurrency, formatTimeAgo } from '../lib/utils';
import { Play, Pause, Share2, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

interface AgentCardProps {
  agent: Agent;
  variant?: 'active' | 'inactive' | 'simulated';
  onShare: () => void;
}

export function AgentCard({ agent, variant = 'active', onShare }: AgentCardProps) {
  const isActive = agent.status === 'active';
  const isProfit = agent.totalPnL >= 0;

  const getStrategyColor = (strategy: string) => {
    switch (strategy) {
      case 'momentum':
        return 'bg-blue-500';
      case 'rsi':
        return 'bg-purple-500';
      case 'random':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className={cn(
      'bg-surface rounded-lg p-4 shadow-card transition-all duration-200 hover:shadow-hover',
      variant === 'simulated' && 'border border-accent/30'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={cn(
            'w-3 h-3 rounded-full',
            isActive ? 'bg-success animate-pulse' : 'bg-text-secondary'
          )} />
          <div>
            <h3 className="font-semibold text-text-primary">{agent.name}</h3>
            <div className="flex items-center space-x-2">
              <span className={cn(
                'px-2 py-1 rounded text-xs font-medium text-white',
                getStrategyColor(agent.strategyType)
              )}>
                {agent.strategyType.toUpperCase()}
              </span>
              {variant === 'simulated' && (
                <span className="px-2 py-1 rounded text-xs font-medium bg-accent/20 text-accent">
                  DEMO
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onShare}
            className="p-2 rounded-lg hover:bg-background transition-colors duration-200"
          >
            <Share2 className="w-4 h-4 text-text-secondary" />
          </button>
          <button className="p-2 rounded-lg hover:bg-background transition-colors duration-200">
            {isActive ? (
              <Pause className="w-4 h-4 text-text-secondary" />
            ) : (
              <Play className="w-4 h-4 text-text-secondary" />
            )}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-3">
        <div>
          <div className="text-text-secondary text-xs mb-1">Balance</div>
          <div className="font-semibold text-text-primary">
            {formatCurrency(agent.balance)}
          </div>
        </div>
        
        <div>
          <div className="text-text-secondary text-xs mb-1">P&L</div>
          <div className={cn(
            'font-semibold flex items-center space-x-1',
            isProfit ? 'text-success' : 'text-danger'
          )}>
            {isProfit ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{formatCurrency(agent.totalPnL)}</span>
          </div>
        </div>
        
        <div>
          <div className="text-text-secondary text-xs mb-1">Win Rate</div>
          <div className="font-semibold text-text-primary">
            {agent.winRate.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center space-x-1">
          <Activity className="w-3 h-3" />
          <span>
            {isActive ? 'Active' : 'Inactive'} • {formatTimeAgo(agent.updatedAt)}
          </span>
        </div>
        
        <div>
          Bet Size: {formatCurrency(agent.riskParams.betSize)}
        </div>
      </div>
    </div>
  );
}
