import React from 'react';
import { cn } from '../../utils/cn';

export const Badge = ({ 
  children, 
  variant = 'default',
  className 
}: { 
  children: React.ReactNode;
  variant?: 'live' | 'enterprise' | 'soon' | 'certified' | 'default';
  className?: string;
}) => {
  const variants = {
    live: 'bg-z-teal/10 text-z-teal border border-z-teal/20',
    enterprise: 'bg-z-violet/10 text-z-violet border border-z-violet/20',
    soon: 'bg-z-gold/10 text-z-gold border border-z-gold/20',
    certified: 'bg-transparent text-z-violet border border-z-violet',
    default: 'bg-z-bg text-z-ink border border-z-line',
  };

  return (
    <span className={cn('inline-flex items-center px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider', variants[variant], className)}>
      {children}
    </span>
  );
};
