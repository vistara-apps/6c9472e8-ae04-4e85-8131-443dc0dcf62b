export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Agent {
  agentId: string;
  userId: string;
  name: string;
  strategyType: 'momentum' | 'rsi' | 'random';
  riskParams: {
    betSize: number;
    stopLoss: number;
    takeProfit: number;
    maxDailyLoss: number;
  };
  status: 'active' | 'inactive' | 'stopped';
  balance: number;
  totalPnL: number;
  winRate: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bet {
  betId: string;
  agentId: string;
  marketId: string;
  marketName: string;
  outcome: 'yes' | 'no';
  betAmount: number;
  potentialPayout: number;
  actualPayout?: number;
  status: 'open' | 'won' | 'lost' | 'cancelled';
  placedAt: Date;
  resolvedAt?: Date;
}

export interface Strategy {
  strategyType: 'momentum' | 'rsi' | 'random';
  name: string;
  description: string;
  defaultParams: {
    betSize: number;
    stopLoss: number;
    takeProfit: number;
    maxDailyLoss: number;
  };
}

export interface ShareData {
  type: 'agent_performance' | 'big_win' | 'strategy_success';
  title: string;
  subtitle: string;
  value: string;
  change?: string;
  emoji?: string;
}
