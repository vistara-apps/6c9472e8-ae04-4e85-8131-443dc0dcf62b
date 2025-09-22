'use client';

import { useState } from 'react';
import { Wallet, Loader2 } from 'lucide-react';

interface WalletConnectButtonProps {
  onConnect: () => void;
  variant?: 'default';
}

export function WalletConnectButton({ onConnect, variant = 'default' }: WalletConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // Simulate connection delay
    setTimeout(() => {
      setIsConnecting(false);
      onConnect();
    }, 2000);
  };

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="flex items-center space-x-3 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
    >
      {isConnecting ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Wallet className="w-5 h-5" />
      )}
      <span>
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </span>
    </button>
  );
}
