# AgentBet - Automated Prediction Betting

AgentBet is a Base Mini App that enables users to deploy AI agents for automated prediction market betting. Built with Next.js 15, MiniKit, and OnchainKit.

## Features

- **Agent Strategy Deployment**: Choose from Momentum, RSI, or Random strategies
- **Live Market Data & Bet Feed**: Real-time betting activity and performance tracking
- **Performance Tracking**: Comprehensive P&L analysis and backtesting
- **Social Sharing**: Share wins and strategies with the community
- **Wallet Integration**: Secure funding with Base network integration

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via MiniKit
- **UI**: Tailwind CSS with custom design system
- **Identity**: OnchainKit for wallet and social features
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd agentbet
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env.local
```

Add your API keys:
- `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key

3. **Run the development server**:
```bash
npm run dev
```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Main application page
├── providers.tsx      # MiniKit and OnchainKit providers
├── globals.css        # Global styles and Tailwind imports
├── loading.tsx        # Loading UI component
└── error.tsx          # Error boundary component

components/
├── AppShell.tsx       # Main app layout and navigation
├── AgentDashboard.tsx # Agent management dashboard
├── CreateAgent.tsx    # Agent creation flow
├── BetFeed.tsx        # Live betting activity feed
├── AgentCard.tsx      # Individual agent display
├── StrategySelector.tsx # Strategy selection component
├── ParameterSlider.tsx # Risk parameter configuration
├── BetFeedItem.tsx    # Individual bet display
├── WalletConnectButton.tsx # Wallet connection
└── SocialShare.tsx    # Social sharing modal

lib/
├── types.ts           # TypeScript type definitions
├── utils.ts           # Utility functions
└── constants.ts       # App constants and mock data
```

## Key Components

### Agent Management
- Create and configure AI trading agents
- Choose from multiple strategies (Momentum, RSI, Random)
- Set risk parameters (bet size, stop loss, take profit)
- Monitor agent performance in real-time

### Betting System
- Simulated and live trading modes
- Real-time bet feed with status tracking
- Performance analytics and win rate calculation
- Social sharing of successful trades

### Base Mini App Features
- MiniKit integration for Base network
- OnchainKit for wallet and identity
- Frame actions for social interactions
- Mobile-first responsive design

## Design System

The app uses a custom design system with:
- **Colors**: Dark theme with accent colors for success/danger
- **Typography**: Responsive text scales with proper hierarchy
- **Spacing**: Consistent spacing system (xs, sm, md, lg, xl)
- **Components**: Reusable UI components with variants
- **Animations**: Smooth transitions and micro-interactions

## Development

### Adding New Strategies
1. Add strategy definition to `lib/constants.ts`
2. Update strategy type in `lib/types.ts`
3. Add strategy icon in `StrategySelector.tsx`

### Extending Bet Types
1. Update `Bet` interface in `lib/types.ts`
2. Modify bet display components
3. Update mock data generation

### Social Features
The app includes social sharing capabilities:
- Custom share modals with editable captions
- Performance screenshots for social media
- Integration with Farcaster frames

## Deployment

The app is optimized for deployment on Vercel or similar platforms:

```bash
npm run build
npm start
```

Make sure to set environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
