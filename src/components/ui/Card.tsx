import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';

export const Card = ({ 
  children, 
  className,
  hover = true 
}: { 
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)' } : {}}
      className={cn(
        'bg-z-surface border border-z-line rounded-card p-6 shadow-sm transition-shadow',
        className
      )}
    >
      {children}
    </motion.div>
  );
};
