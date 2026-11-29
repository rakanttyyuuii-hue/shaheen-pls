import React from 'react';
import { TabRoute } from '../types';

interface BottomNavProps {
  activeRoute: TabRoute;
  onNavigate: (route: TabRoute) => void;
}

const NAV_TABS: { route: TabRoute; label: string; icon: string }[] = [
  { route: 'store-catalog', label: 'الرئيسية', icon: 'dashboard' },
  { route: 'apps-library', label: 'التطبيقات', icon: 'apps' },
  { route: 'certificate-signing-management', label: 'الشهادات', icon: 'verified' },
  { route: 'search-discovery', label: 'استكشاف', icon: 'travel_explore' },
  { route: 'subscription-packages', label: 'الباقات', icon: 'workspace_premium' },
  { route: 'my-account-activation', label: 'حسابي', icon: 'fingerprint' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeRoute, onNavigate }) => {
  if (activeRoute === 'app-details' || activeRoute === 'ipa-signer') {
    return null;
  }

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface/92 backdrop-blur-2xl shadow-[0_-4px_24px_rgba(0,0,0,0.5)] border-t border-outline-variant/15"
    >
      <div className="grid grid-cols-6 items-center h-16 px-1">
        {NAV_TABS.map((tab) => {
          const isActive = activeRoute === tab.route;
          return (
            <button
              key={tab.route}
              type="button"
              onClick={() => onNavigate(tab.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
                isActive
                  ? 'text-primary-container font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[21px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span className="text-[10px] leading-tight whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
