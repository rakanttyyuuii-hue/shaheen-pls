import React, { useState } from 'react';
import { BRAND_LOGO_URL, PROFILE_AVATAR_URL } from '../data/storeData';
import { TabRoute } from '../types';

interface HeaderProps {
  activeRoute: TabRoute;
  stackTitle?: string;
  onNavigate: (route: TabRoute) => void;
  onBack: () => void;
  unreadCount: number;
  onOpenNotifications: () => void;
  activePlanName: string;
  certStatus: 'active' | 'verifying';
}

const ROUTE_SUBTITLES: Record<TabRoute, string> = {
  'store-catalog': 'Store Catalog',
  'apps-library': 'Apps Library',
  'certificate-signing-management': 'Certificates & Signing',
  'search-discovery': 'Search & Discovery',
  'subscription-packages': 'Subscription Packages',
  'my-account-activation': 'Devices & UDID',
  'app-details': 'App Details',
  'ipa-signer': 'IPA Inspector & Signer',
};

const DESKTOP_NAV_ITEMS: { route: TabRoute; label: string }[] = [
  { route: 'store-catalog', label: 'الرئيسية' },
  { route: 'apps-library', label: 'التطبيقات' },
  { route: 'search-discovery', label: 'استكشاف' },
  { route: 'certificate-signing-management', label: 'الشهادات' },
  { route: 'subscription-packages', label: 'الباقات' },
];

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  stackTitle,
  onNavigate,
  onBack,
  unreadCount,
  onOpenNotifications,
  activePlanName,
  certStatus,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const isStackScreen = activeRoute === 'app-details' || activeRoute === 'ipa-signer';

  if (isStackScreen) {
    return (
      <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_16px_rgba(0,0,0,0.4)] pt-safe border-b border-outline-variant/15">
        <div className="max-w-6xl mx-auto h-16 px-4 md:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="رجوع"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface hover:text-primary-container transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            {!logoFailed ? (
              <img
                src={BRAND_LOGO_URL}
                alt="Plus Store Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-7 w-auto object-contain shrink-0"
              />
            ) : (
              <span className="material-symbols-outlined text-primary-container text-[24px]">
                bolt
              </span>
            )}
            <h1 className="text-base md:text-lg font-bold text-on-surface truncate">
              {stackTitle || ROUTE_SUBTITLES[activeRoute]}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('my-account-activation')}
              aria-label="حسابي والأجهزة"
              className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-primary/30 bg-surface-container-high flex items-center justify-center"
            >
              {!avatarFailed ? (
                <img
                  src={PROFILE_AVATAR_URL}
                  alt="الملف الشخصي"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-primary text-[18px]">person</span>
              )}
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_16px_rgba(0,0,0,0.4)] pt-safe border-b border-outline-variant/15">
      <div className="max-w-6xl mx-auto h-16 md:h-20 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('store-catalog')}
          className="flex items-center gap-2.5 min-w-0 text-right shrink-0"
        >
          {!logoFailed ? (
            <img
              src={BRAND_LOGO_URL}
              alt="Plus Store Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-8 w-auto object-contain shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary-container shrink-0">
              <span className="material-symbols-outlined text-[20px]">bolt</span>
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-base md:text-lg font-bold text-primary whitespace-nowrap">
                متجر بلس
              </span>
              <span className="text-[10px] font-mono font-semibold text-secondary">
                {activePlanName}
              </span>
            </div>
            <span className="text-[10px] font-mono text-on-surface-variant truncate hidden sm:block">
              {ROUTE_SUBTITLES[activeRoute]}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-on-surface-variant">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-primary-container border-primary-container font-bold'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('certificate-signing-management')}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-container/15 text-tertiary-fixed shadow-[0_0_12px_rgba(0,255,163,0.2)] hover:bg-tertiary-container/25 transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[14px]">
              {certStatus === 'active' ? 'verified' : 'sync'}
            </span>
            <span className="text-[11px] font-semibold">
              {certStatus === 'active' ? 'شهادة نشطة' : 'جاري الفحص'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('search-discovery')}
            aria-label="البحث والاستكشاف"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface hover:text-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="التنبيهات"
            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface hover:text-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary-container ring-2 ring-surface" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('my-account-activation')}
            aria-label="حسابي وإدارة الأجهزة"
            className="relative shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-primary/30 bg-surface-container-high flex items-center justify-center">
              {!avatarFailed ? (
                <img
                  src={PROFILE_AVATAR_URL}
                  alt="الملف الشخصي"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-primary text-[18px]">person</span>
              )}
            </div>
            <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-tertiary-fixed border border-surface" />
          </button>
        </div>
      </div>
    </header>
  );
};
