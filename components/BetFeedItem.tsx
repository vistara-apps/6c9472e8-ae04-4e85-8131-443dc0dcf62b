'use client';

import { Bet } from '../lib/types';
import { formatCurrency, formatTimeAgo } from '../lib/utils';
import { Share2, Clock, CheckCircle, XCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface BetFeedItemProps {
  bet: Bet;
  variant?: 'open' | 'won' | 'lost';
  onShare: () => void;
}

export function BetFeedItem({ bet, onShare }: BetFeedItemProps) {
  const getStatusIcon = () => {
    switch (bet.status) {
      case 'open':
        return <Clock className="w-4 h-4 text-primary" />;
      case 'won':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'lost':
        return <XCircle className="w-4 h-4 text-danger" />;
      default:
        return <Clock className="w-4 h-4 text-text-secondary" />;
    }
  };

  const getStatusColor = () => {
    switch (bet.status) {
      case 'open':
        return 'text-primary';
      case 'won':
        return 'text-success';
      case 'lost':
        return 'text-danger';
      default:
        return 'text-text-secondary';
    }
  };

  const profit = bet.actualPayout ? bet.actualPayout - bet.betAmount : 0;

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card hover:shadow-hover transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            {getStatusIcon()}
            <span className={cn('text-sm font-medium', getStatusColor())}>
              {bet.status.toUpperCase()}
            </span>
            <span className="text-text-secondary text-sm">•</span>
            <span className="text-text-secondary text-sm">
              {formatTimeAgo(bet.placedAt)}
            </span>
          </div>
          <h3 className="text-text-primary font-medium line-clamp-2">
            {bet.marketName}
          </h3>
        </div>
        
        {bet.status === 'won' && (
          <button
            onClick={onShare}
            className="p-2 rounded-lg hover:bg-background transition-colors duration-200"
          >
            <Share2 className="w-4 h-4 text-text-secondary" />
          </button>
        )}
      </div>

      {/* Bet Details */}
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-text-secondary text-xs mb-1">Prediction</div>
          <div className={cn(
            'font-semibold px-2 py-1 rounded text-sm',
            bet.outcome === 'yes' 
              ? 'bg-success/20 text-success'
              : 'bg-danger/20 text-danger'
          )}>
            {bet.outcome.toUpperCase()}
          </div>
        </div>
        
        <div>
          <div className="text-text-secondary text-xs mb-1">Bet Amount</div>
          <div className="font-semibold text-text-primary">
            {formatCurrency(bet.betAmount)}
          </div>
        </div>
      </div>

      {/* Outcome */}
      <div className="flex items-center justify-between pt-3 border-t border-background">
        <div className="flex items-center space-x-4">
          {bet.status === 'open' ? (
            <div>
              <span className="text-text-secondary text-sm">Potential: </span>
              <span className="font-semibold text-text-primary">
                {formatCurrency(bet.potentialPayout)}
              </span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              {bet.status === 'won' ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
              <span className={cn(
                'font-semibold',
                bet.status === 'won' ? 'text-success' : 'text-danger'
              )}>
                {bet.status === 'won' 
                  ? `+${formatCurrency(profit)}`
                  : `-${formatCurrency(bet.betAmount)}`
                }
              </span>
            </div>
          )}
        </div>
        
        {bet.resolvedAt && (
          <span className="text-text-secondary text-xs">
            Resolved {formatTimeAgo(bet.resolvedAt)}
          </span>
        )}
      </div>
    </div>
  );
}
