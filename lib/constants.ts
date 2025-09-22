import { Strategy } from './types';

export const STRATEGIES: Strategy[] = [
  {
    strategyType: 'momentum',
    name: 'Momentum',
    description: 'Follows market trends and momentum indicators',
    defaultParams: {
      betSize: 10,
      stopLoss: 20,
      takeProfit: 50,
      maxDailyLoss: 100,
    },
  },
  {
    strategyType: 'rsi',
    name: 'RSI Strategy',
    description: 'Uses Relative Strength Index for overbought/oversold signals',
    defaultParams: {
      betSize: 15,
      stopLoss: 25,
      takeProfit: 40,
      maxDailyLoss: 150,
    },
  },
  {
    strategyType: 'random',
    name: 'Random Walk',
    description: 'Makes random bets for testing and comparison',
    defaultParams: {
      betSize: 5,
      stopLoss: 30,
      takeProfit: 60,
      maxDailyLoss: 50,
    },
  },
];

export const MOCK_MARKETS = [
  'Bitcoin will reach $100k by end of year',
  'Ethereum will outperform Bitcoin this quarter',
  'AI tokens will surge 200% this month',
  'DeFi TVL will exceed $200B',
  'Base network will process 1M daily transactions',
];

export const NOTIFICATION_TYPES = {
  BET_PLACED: 'bet_placed',
  BET_WON: 'bet_won',
  BET_LOST: 'bet_lost',
  STOP_LOSS: 'stop_loss',
  TAKE_PROFIT: 'take_profit',
  LOW_BALANCE: 'low_balance',
} as const;
