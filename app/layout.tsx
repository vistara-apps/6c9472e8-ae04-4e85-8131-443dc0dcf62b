import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgentBet - Automated Prediction Betting',
  description: 'Automated Prediction Betting powered by AI Agents',
  openGraph: {
    title: 'AgentBet - Automated Prediction Betting',
    description: 'Deploy AI agents that automate bets based on chosen strategies',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentBet - Automated Prediction Betting',
    description: 'Deploy AI agents that automate bets based on chosen strategies',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
