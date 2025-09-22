'use client';

import { useState, useEffect } from 'react';
import { BetFeedItem } from './BetFeedItem';
import { Bet, ShareData } from '../lib/types';
import { generateBetId } from '../lib/utils';
import { MOCK_MARKETS } from '../lib/constants';
import { Filter, TrendingUp } from 'lucide-react';

interface BetFeedProps {
  onShare: (data: ShareData) => void;
}

export function BetFeed({ onShare }: BetFeedProps) {
  const [bets, setBets] = useState<Bet[]>([]);
  const [filter, setFilter] = useState<'all' | 'open' | 'won' | 'lost'>('all');

  // Mock data generation
  useEffect(() => {
    const mockBets: Bet[] = [
      {
        betId: generateBetId(),
        agentId: 'agent_1',
        marketId: 'market_1',
        marketName: 'Bitcoin will reach $100k by end of year',
        outcome: 'yes',
        betAmount: 10,
        potentialPayout: 18,
        actualPayout: 18,
        status: 'won',
        placedAt: new Date(Date.now() - 3600000),
        resolvedAt: new Date(Date.now() - 1800000),
      },
      {
        betId: generateBetId(),
        agentId: 'agent_2',
        marketId: 'market_2',
        marketName: 'Ethereum will outperform Bitcoin this quarter',
        outcome: 'no',
        betAmount: 15,
        potentialPayout: 25,
        status: 'open',
        placedAt: new Date(Date.now() - 1800000),
      },
      {
        betId: generateBetId(),
        agentId: 'agent_1',
        marketId: 'market_3',
        marketName: 'AI tokens will surge 200% this month',
        outcome: 'yes',
        betAmount: 8,
        potentialPayout: 16,
        actualPayout: 0,
        status: 'lost',
        placedAt: new Date(Date.now() - 7200000),
        resolvedAt: new Date(Date.now() - 3600000),
      },
    ];
    
    setBets(mockBets);
  }, []);

  const filteredBets = bets.filter(bet => {
    if (filter === 'all') return true;
    return bet.status === filter;
  });

  const handleShareBet = (bet: Bet) => {
    if (bet.status === 'won') {
      const profit = (bet.actualPayout || 0) - bet.betAmount;
      const shareData: ShareData = {
        type: 'big_win',
        title: 'My agent doubled me in 2 hours 😤',
        subtitle: bet.marketName,
        value: `+$${profit.toFixed(2)}`,
        emoji: '🚀',
      };
      onShare(shareData);
    }
  };

  const filterOptions = [
    { key: 'all', label: 'All Bets', count: bets.length },
    { key: 'open', label: 'Open', count: bets.filter(b => b.status === 'open').length },
    { key: 'won', label: 'Won', count: bets.filter(b => b.status === 'won').length },
    { key: 'lost', label: 'Lost', count: bets.filter(b => b.status === 'lost').length },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Bet Feed</h1>
          <p className="text-text-secondary">Live activity from your agents</p>
        </div>
        <button className="p-2 rounded-lg hover:bg-surface transition-colors duration-200">
          <Filter className="w-5 h-5 text-text-secondary" />
        </button>
      </div>

      {/* Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {filterOptions.map((option) => (
          <button
            key={option.key}
            onClick={() => setFilter(option.key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors duration-200 ${
              filter === option.key
                ? 'bg-primary text-white'
                : 'bg-surface text-text-secondary hover:text-text-primary'
            }`}
          >
            <span>{option.label}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded ${
              filter === option.key
                ? 'bg-white/20'
                : 'bg-background'
            }`}>
              {option.count}
            </span>
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">Total Bets</span>
            <TrendingUp className="w-4 h-4 text-text-secondary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {bets.length}
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">Win Rate</span>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <div className="text-2xl font-bold text-success">
            {bets.length > 0 
              ? ((bets.filter(b => b.status === 'won').length / bets.filter(b => b.status !== 'open').length) * 100).toFixed(1)
              : 0
            }%
          </div>
        </div>
      </div>

      {/* Bet List */}
      <div className="space-y-3">
        {filteredBets.length > 0 ? (
          filteredBets.map((bet) => (
            <BetFeedItem
              key={bet.betId}
              bet={bet}
              onShare={() => handleShareBet(bet)}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-surface rounded-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No bets found
            </h3>
            <p className="text-text-secondary">
              {filter === 'all' 
                ? 'Your agents haven\'t placed any bets yet'
                : `No ${filter} bets to show`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
