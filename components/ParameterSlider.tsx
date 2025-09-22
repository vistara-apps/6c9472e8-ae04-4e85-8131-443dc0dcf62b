'use client';

import { cn } from '../lib/utils';

interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
  variant?: 'betSize' | 'riskLimit';
}

export function ParameterSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  variant = 'betSize'
}: ParameterSliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
        <span className={cn(
          'text-sm font-semibold px-2 py-1 rounded',
          variant === 'betSize' 
            ? 'bg-primary/10 text-primary'
            : 'bg-accent/10 text-accent'
        )}>
          {format(value)}
        </span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, ${
              variant === 'betSize' ? 'hsl(210 100% 50%)' : 'hsl(142 70% 50%)'
            } 0%, ${
              variant === 'betSize' ? 'hsl(210 100% 50%)' : 'hsl(142 70% 50%)'
            } ${percentage}%, hsl(214 15% 15%) ${percentage}%, hsl(214 15% 15%) 100%)`
          }}
        />
        <div 
          className={cn(
            'absolute top-1/2 w-4 h-4 rounded-full border-2 border-white shadow-lg transform -translate-y-1/2 -translate-x-1/2 pointer-events-none',
            variant === 'betSize' ? 'bg-primary' : 'bg-accent'
          )}
          style={{ left: `${percentage}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-text-secondary">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
