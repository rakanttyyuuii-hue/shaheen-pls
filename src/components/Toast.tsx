import React from 'react';

interface ToastProps {
  visible: boolean;
  message: string;
  icon?: string;
}

export const Toast: React.FC<ToastProps> = ({ visible, message, icon = 'info' }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-bright/95 backdrop-blur-md text-on-surface text-xs font-semibold shadow-2xl border border-outline-variant/25 transition-all duration-200 max-w-[90vw] ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <span className="material-symbols-outlined text-primary-container text-[18px] shrink-0">
        {icon}
      </span>
      <span className="truncate">{message}</span>
    </div>
  );
};
