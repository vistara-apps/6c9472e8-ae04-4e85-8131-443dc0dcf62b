'use client';

import { useState } from 'react';
import { STRATEGIES } from '../lib/constants';
import { Strategy } from '../lib/types';
import { formatCurrency } from '../lib/utils';
import { ArrowLeft, Info } from 'lucide-react';
import { StrategySelector } from './StrategySelector';
import { ParameterSlider } from './ParameterSlider';

interface CreateAgentProps {
  onComplete: () => void;
}

export function CreateAgent({ onComplete }: CreateAgentProps) {
  const [step, setStep] = useState<'strategy' | 'parameters' | 'confirm'>('strategy');
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [agentName, setAgentName] = useState('');
  const [parameters, setParameters] = useState({
    betSize: 10,
    stopLoss: 20,
    takeProfit: 50,
    maxDailyLoss: 100,
  });
  const [isSimulation, setIsSimulation] = useState(true);

  const handleStrategySelect = (strategy: Strategy) => {
    setSelectedStrategy(strategy);
    setParameters(strategy.defaultParams);
    setStep('parameters');
  };

  const handleParameterChange = (key: string, value: number) => {
    setParameters(prev => ({ ...prev, [key]: value }));
  };

  const handleCreateAgent = () => {
    // In a real app, this would create the agent via API
    console.log('Creating agent:', {
      name: agentName,
      strategy: selectedStrategy,
      parameters,
      isSimulation,
    });
    onComplete();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        {step !== 'strategy' && (
          <button
            onClick={() => {
              if (step === 'parameters') setStep('strategy');
              if (step === 'confirm') setStep('parameters');
            }}
            className="p-2 rounded-lg hover:bg-surface transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-text-secondary" />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Create Agent</h1>
          <p className="text-text-secondary">
            {step === 'strategy' && 'Choose a trading strategy'}
            {step === 'parameters' && 'Configure risk parameters'}
            {step === 'confirm' && 'Review and deploy'}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center space-x-2">
        {['strategy', 'parameters', 'confirm'].map((s, index) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step === s
                ? 'bg-primary text-white'
                : index < ['strategy', 'parameters', 'confirm'].indexOf(step)
                ? 'bg-success text-white'
                : 'bg-surface text-text-secondary'
            }`}>
              {index + 1}
            </div>
            {index < 2 && (
              <div className={`w-8 h-0.5 mx-2 ${
                index < ['strategy', 'parameters', 'confirm'].indexOf(step)
                  ? 'bg-success'
                  : 'bg-surface'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      {step === 'strategy' && (
        <div className="space-y-4">
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-medium text-primary mb-1">Strategy Selection</h3>
                <p className="text-sm text-text-secondary">
                  Each strategy uses different market indicators and risk profiles. 
                  You can always modify parameters in the next step.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid gap-4">
            {STRATEGIES.map((strategy) => (
              <StrategySelector
                key={strategy.strategyType}
                strategy={strategy}
                isSelected={selectedStrategy?.strategyType === strategy.strategyType}
                onSelect={() => handleStrategySelect(strategy)}
              />
            ))}
          </div>
        </div>
      )}

      {step === 'parameters' && selectedStrategy && (
        <div className="space-y-6">
          {/* Agent Name */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Agent Name
            </label>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder={`My ${selectedStrategy.name} Agent`}
              className="w-full bg-surface border border-surface rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Trading Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setIsSimulation(true)}
                className={`p-4 rounded-lg border transition-colors duration-200 ${
                  isSimulation
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-surface bg-surface text-text-secondary hover:text-text-primary'
                }`}
              >
                <div className="font-medium mb-1">Simulation</div>
                <div className="text-xs">Practice with demo funds</div>
              </button>
              <button
                onClick={() => setIsSimulation(false)}
                className={`p-4 rounded-lg border transition-colors duration-200 ${
                  !isSimulation
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-surface bg-surface text-text-secondary hover:text-text-primary'
                }`}
              >
                <div className="font-medium mb-1">Live Trading</div>
                <div className="text-xs">Use real funds</div>
              </button>
            </div>
          </div>

          {/* Parameters */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">Risk Parameters</h3>
            
            <ParameterSlider
              label="Bet Size"
              value={parameters.betSize}
              min={1}
              max={100}
              step={1}
              onChange={(value) => handleParameterChange('betSize', value)}
              format={(v) => formatCurrency(v)}
              variant="betSize"
            />
            
            <ParameterSlider
              label="Stop Loss"
              value={parameters.stopLoss}
              min={5}
              max={50}
              step={5}
              onChange={(value) => handleParameterChange('stopLoss', value)}
              format={(v) => `${v}%`}
              variant="riskLimit"
            />
            
            <ParameterSlider
              label="Take Profit"
              value={parameters.takeProfit}
              min={10}
              max={200}
              step={10}
              onChange={(value) => handleParameterChange('takeProfit', value)}
              format={(v) => `${v}%`}
              variant="riskLimit"
            />
            
            <ParameterSlider
              label="Max Daily Loss"
              value={parameters.maxDailyLoss}
              min={20}
              max={500}
              step={20}
              onChange={(value) => handleParameterChange('maxDailyLoss', value)}
              format={(v) => formatCurrency(v)}
              variant="riskLimit"
            />
          </div>

          <button
            onClick={() => setStep('confirm')}
            disabled={!agentName.trim()}
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Continue to Review
          </button>
        </div>
      )}

      {step === 'confirm' && selectedStrategy && (
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Agent Summary</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Name:</span>
                <span className="text-text-primary font-medium">{agentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Strategy:</span>
                <span className="text-text-primary font-medium">{selectedStrategy.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Mode:</span>
                <span className={`font-medium ${isSimulation ? 'text-accent' : 'text-primary'}`}>
                  {isSimulation ? 'Simulation' : 'Live Trading'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Bet Size:</span>
                <span className="text-text-primary font-medium">{formatCurrency(parameters.betSize)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Stop Loss:</span>
                <span className="text-text-primary font-medium">{parameters.stopLoss}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Take Profit:</span>
                <span className="text-text-primary font-medium">{parameters.takeProfit}%</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-primary mb-1">Ready to Deploy</h4>
                <p className="text-sm text-text-secondary">
                  Your agent will start monitoring markets and placing bets according to your strategy. 
                  You can pause or modify it anytime from the dashboard.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateAgent}
            className="w-full bg-success text-white py-3 rounded-lg font-medium hover:bg-success/90 transition-colors duration-200"
          >
            Deploy Agent
          </button>
        </div>
      )}
    </div>
  );
}
