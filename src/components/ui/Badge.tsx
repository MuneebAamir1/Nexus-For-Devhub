import React from 'react';

export type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'gray';
export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = false,
  className = '',
  onClick,
}) => {
  const variantClasses: Record<BadgeVariant, string> = {
    primary:   'bg-gold-400/10 text-gold-400 border border-gold-400/20',
    secondary: 'bg-secondary-500/10 text-secondary-300 border border-secondary-500/20',
    accent:    'bg-accent-500/10 text-accent-400 border border-accent-500/20',
    success:   'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning:   'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    error:     'bg-red-500/10 text-red-400 border border-red-500/20',
    gray:      'bg-[#1a1a2e] text-[#8b8ba3] border border-[#2a2a3d]',
  };

  const sizeClasses: Record<BadgeSize, string> = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  };

  const roundedClass = rounded ? 'rounded-full' : 'rounded-md';

  const baseClasses = `inline-flex items-center font-medium ${roundedClass} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseClasses} cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-[#0a0a0f] focus:ring-gold-400 transition-colors duration-200`}
      >
        {children}
      </button>
    );
  }

  return (
    <span className={baseClasses}>
      {children}
    </span>
  );
};