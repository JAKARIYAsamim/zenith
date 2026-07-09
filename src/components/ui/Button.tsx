import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'conversion' | 'secondary' | 'ghost';
  }
>(({ className, variant = 'primary', ...props }, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-semibold rounded-btn transition-colors focus:outline-none focus:ring-2 focus:ring-z-violet focus:ring-offset-2 px-6 py-3';
  
  const variants = {
    primary: 'bg-z-violet text-white hover:bg-z-violet-dark',
    conversion: 'bg-z-magenta text-white hover:bg-z-magenta-dark',
    secondary: 'bg-transparent border-[1.5px] border-z-violet text-z-violet hover:bg-[#F2E8FD]',
    ghost: 'bg-transparent text-z-violet hover:underline underline-offset-4 px-0 py-0',
  };

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  );
});

Button.displayName = 'Button';
