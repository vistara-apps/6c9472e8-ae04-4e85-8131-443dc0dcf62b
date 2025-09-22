'use client';

import { Strategy } from '../lib/types';
import { formatCurrency } from '../lib/utils';
import { Check, TrendingUp, BarChart3, Shuffle } from 'lucide-react';
import { cn } from '../lib/utils';

interface StrategySelectorProps {
  strategy: Strategy;
  isSelected: boolean;
  onSelect: () => void;
  variant?: 'compact' | 'detailed';
}

export function StrategySelector({ 
  strategy, 
  isSelected, 
  onSelect, 
  variant = 'detailed' 
}: StrategySelectorProps) {
  const getStrategyIcon = (type: string) => {
    switch (type) {
      case 'momentum':
        return TrendingUp;
      case 'rsi':
        return BarChart3;
      case 'random':
        return Shuffle;
      default:
        return TrendingUp;
    }
  };

  const Icon = getStrategyIcon(strategy.strategyType);

  if (variant === 'compact') {
    return (
      <button
        onClick={onSelect}
        className={cn(
          'p-3 rounded-lg border transition-all duration-200 text-left',
          isSelected
            ? 'border-primary bg-primary/10 text-primary'
            : 'border-surface bg-surface text-text-secondary hover:text-text-primary hover:border-surface/50'
        )}
      >
        <div className="flex items-center space-x-3">
          <Icon className="w-5 h-5" />
          <div className="flex-1">
            <div className="font-medium">{strategy.name}</div>
          </div>
          {isSelected && <Check className="w-5 h-5" />}
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={onSelect}
      className={cn(
        'p-6 rounded-lg border transition-all duration-200 text-left hover:shadow-hover',
        isSelected
          ? 'border-primary bg-primary/10'
          : 'border-surface bg-surface hover:border-surface/50'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center',
            isSelected ? 'bg-primary text-white' : 'bg-background text-text-secondary'
          )}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className={cn(
              'font-semibold',
              isSelected ? 'text-primary' : 'text-text-primary'
            )}>
              {strategy.name}
            </h3>
            <p className="text-text-secondary text-sm">
              {strategy.description}
            </p>
          </div>
        </div>
        
        {isSelected && (
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-text-secondary">Default Bet Size:</span>
          <span className="ml-2 font-medium text-text-primary">
            {formatCurrency(strategy.defaultParams.betSize)}
          </span>
        </div>
        <div>
          <span className="text-text-secondary">Stop Loss:</span>
          <span className="ml-2 font-medium text-text-primary">
            {strategy.defaultParams.stopLoss}%
          </span>
        </div>
      </div>
    </button>
  );
}
