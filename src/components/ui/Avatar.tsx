import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away' | 'busy';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  size = 'md',
  status,
  className = '',
}) => {
  const sizeClasses: Record<string, string> = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-xl',
  };

  const statusClasses: Record<string, string> = {
    online: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]',
    offline: 'bg-[#3d3d56]',
    away: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]',
    busy: 'bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.6)]',
  };

  const statusSizes: Record<string, string> = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
  };

  const initials = alt ? alt.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '?';

  return (
    <div className={`relative inline-flex ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`${sizeClasses[size]} rounded-full object-cover ring-2 ring-[#2a2a3d] hover:ring-gold-400/30 transition-all duration-300`}
        />
      ) : (
        <div className={`${sizeClasses[size]} rounded-full bg-[#1a1a2e] flex items-center justify-center font-semibold text-gold-400 ring-2 ring-[#2a2a3d] hover:ring-gold-400/30 transition-all duration-300`}>
          {initials}
        </div>
      )}
      
      {status && (
        <span className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusClasses[status]} rounded-full ring-2 ring-[#12121a]`} />
      )}
    </div>
  );
};