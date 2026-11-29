import React, { useState } from 'react';

interface AppIconProps {
  src: string;
  alt: string;
  fallbackSymbol?: string;
  className?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  src,
  alt,
  fallbackSymbol = 'apps',
  className = 'w-full h-full object-cover rounded-2xl',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface-container-highest via-surface-container to-surface-container-lowest text-primary-container ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[28px]">{fallbackSymbol}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
