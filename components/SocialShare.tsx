'use client';

import { useState } from 'react';
import { ShareData } from '../lib/types';
import { X, Copy, Check, Share } from 'lucide-react';
import { cn } from '../lib/utils';

interface SocialShareProps {
  data: ShareData;
  onClose: () => void;
}

export function SocialShare({ data, onClose }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  const [customCaption, setCustomCaption] = useState(
    `${data.title}\n\n${data.subtitle}\n\n${data.value} ${data.change || ''} ${data.emoji || ''}`
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customCaption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.title,
          text: customCaption,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Failed to share:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-md w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-background">
          <h2 className="text-lg font-semibold text-text-primary">Share Result</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-background transition-colors duration-200"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {/* Preview */}
        <div className="p-4">
          <div className="bg-background rounded-lg p-6 mb-4">
            <div className="text-center">
              <div className="text-3xl mb-2">{data.emoji}</div>
              <h3 className="text-xl font-bold text-text-primary mb-2">
                {data.title}
              </h3>
              <p className="text-text-secondary mb-4">
                {data.subtitle}
              </p>
              <div className="text-3xl font-bold text-success mb-2">
                {data.value}
              </div>
              {data.change && (
                <div className="text-sm text-text-secondary">
                  {data.change}
                </div>
              )}
            </div>
          </div>

          {/* Caption Editor */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Caption
            </label>
            <textarea
              value={customCaption}
              onChange={(e) => setCustomCaption(e.target.value)}
              rows={4}
              className="w-full bg-background border border-surface rounded-lg px-3 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Add your caption..."
            />
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={handleCopy}
              className={cn(
                'flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg font-medium transition-colors duration-200',
                copied
                  ? 'bg-success text-white'
                  : 'bg-background text-text-primary hover:bg-surface'
              )}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
            
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center space-x-2 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200"
            >
              <Share className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
