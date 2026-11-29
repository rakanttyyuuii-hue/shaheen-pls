import React, { useMemo, useState } from 'react';
import { AppIcon } from '../components/AppIcon';
import { AppItem, CertificateInfo, DeveloperNotice, TabRoute } from '../types';

interface StoreCatalogViewProps {
  apps: AppItem[];
  certificate: CertificateInfo;
  notices: DeveloperNotice[];
  installingIds: Record<string, 'signing' | 'done'>;
  onSelectApp: (app: AppItem) => void;
  onInstallApp: (app: AppItem) => void;
  onOpenIpaSigner: (app?: AppItem) => void;
  onNavigate: (route: TabRoute) => void;
  onCheckCertificate: () => void;
  isCheckingCert: boolean;
  certVerifiedRecently: boolean;
}

const QUICK_FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'plus', label: 'تطبيقات بلس' },
  { id: 'games', label: 'ألعاب مهكرة' },
  { id: 'design', label: 'تصميم ومونتاج' },
  { id: 'tools', label: 'أدوات وسوشيال' },
] as const;

export const StoreCatalogView: React.FC<StoreCatalogViewProps> = ({
  apps,
  certificate,
  notices,
  installingIds,
  onSelectApp,
  onInstallApp,
  onOpenIpaSigner,
  onNavigate,
  onCheckCertificate,
  isCheckingCert,
  certVerifiedRecently,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.arabicName.toLowerCase().includes(q) ||
        app.shortDesc.toLowerCase().includes(q) ||
        app.categoryLabel.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (selectedFilter === 'all') return true;
      if (selectedFilter === 'plus') return app.category === 'social';
      if (selectedFilter === 'games') return app.category === 'games';
      if (selectedFilter === 'design') return app.category === 'design';
      if (selectedFilter === 'tools') {
        return app.category === 'tools' || app.category === 'emulators' || app.category === 'social';
      }
      return true;
    });
  }, [apps, searchQuery, selectedFilter]);

  const weeklyApps = useMemo(() => {
    const base = filteredApps.filter((a) => a.featuredWeekly);
    return base.length > 0 ? base : filteredApps.slice(0, 4);
  }, [filteredApps]);

  const featuredGames = useMemo(() => {
    const base = filteredApps.filter((a) => a.featuredGame || a.category === 'games');
    return base;
  }, [filteredApps]);

  return (
    <div className="flex flex-col w-full gap-6 pb-8">
      {/* Top Grid: Hero VIP Card + Device Certificate Diagnostic Card on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Hero VIP Promotional Card */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-l from-surface-container-high via-surface-container to-surface-container-high p-5 shadow-xl flex flex-col justify-between">
          <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-primary-container via-secondary to-tertiary-container" />
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-[11px] font-semibold text-primary tracking-wide">
                عرض خاص وحصري
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/35 text-secondary text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[14px]">star</span>
                <span>VIP PASS</span>
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-on-surface leading-tight text-balance">
              اشتراك VIP بلس السنوي
            </h2>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mt-2 max-w-2xl">
              تخطي حظر السناب والواتساب الرسمي، تكرار لا محدود للتطبيقات، مع حماية وشهادة مطورين
              آبل مضمونة 365 يوماً.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 mt-5 pt-2">
            <div className="flex items-center">
              <div className="flex items-center -space-x-2 space-x-reverse">
                <div className="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container shadow-sm">
                  <span className="material-symbols-outlined text-[15px]">verified_user</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center text-tertiary-fixed shadow-sm">
                  <span className="material-symbols-outlined text-[15px]">content_copy</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-surface-container-highest flex items-center justify-center text-secondary shadow-sm">
                  <span className="material-symbols-outlined text-[15px]">shield</span>
                </div>
              </div>
              <span className="text-[11px] text-on-surface-variant mr-3 font-semibold">
                +12 ميزة إضافية
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('subscription-packages')}
              className="px-4 py-2.5 rounded-full bg-gradient-to-l from-primary-container to-surface-tint text-on-primary-container text-xs md:text-sm font-bold flex items-center gap-1.5 shadow-[0_0_16px_rgba(0,242,254,0.35)] active:scale-95 transition-transform whitespace-nowrap shrink-0"
            >
              <span>ترقية الآن</span>
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            </button>
          </div>
        </section>

        {/* Device Certificate Diagnostic Card */}
        <section className="lg:col-span-5 rounded-2xl bg-surface-container/80 backdrop-blur-md p-5 shadow-md flex flex-col justify-between gap-4 border border-outline-variant/15">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[24px]">phone_iphone</span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold text-on-surface truncate">
                    iPhone 15 Pro Max
                  </span>
                  <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[16px]">
                    check_circle
                  </span>
                </div>
                <span className="text-[11px] font-mono text-on-surface-variant truncate tabular-nums">
                  UDID: {certificate.udid}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-container/15 text-tertiary-fixed text-[11px] font-semibold shrink-0 tabular-nums">
              نشطة 100%
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-surface-container-low/80 p-3 rounded-xl">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="material-symbols-outlined text-tertiary-fixed text-[20px] shrink-0">
                verified
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-on-surface truncate">
                  شهادة معتمدة من Apple Enterprise
                </span>
                <span className="text-[11px] text-on-surface-variant truncate">
                  الحماية ضد الإلغاء نشطة بدون حظر
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onCheckCertificate}
              disabled={isCheckingCert}
              className="px-3.5 py-2 rounded-full bg-surface-container-highest text-primary text-xs font-semibold flex items-center gap-1.5 hover:bg-surface-bright active:scale-95 transition-all whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span
                className={`material-symbols-outlined text-[15px] ${
                  isCheckingCert ? 'animate-spin' : ''
                }`}
              >
                {isCheckingCert ? 'refresh' : certVerifiedRecently ? 'done_all' : 'sync'}
              </span>
              <span>
                {isCheckingCert
                  ? 'جاري الفحص...'
                  : certVerifiedRecently
                  ? 'سليمة 100%'
                  : 'فحص الشهادة'}
              </span>
            </button>
          </div>
        </section>
      </div>

      {/* Search & Instant Quick Filters */}
      <section className="flex flex-col gap-3">
        <div className="relative flex items-center w-full">
          <div className="absolute right-4 flex items-center pointer-events-none text-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن سناب، ببجي، أدوات فك الحظر..."
            className="w-full bg-surface-container text-on-surface placeholder:text-on-surface-variant text-sm pr-11 pl-11 py-3.5 rounded-full outline-none focus:bg-surface-container-high focus:ring-1 focus:ring-primary-container/50 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute left-3 w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">cancel</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {QUICK_FILTERS.map((filter) => {
              const active = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap shrink-0 transition-all min-h-[40px] ${
                    active
                      ? 'bg-primary-container text-on-primary-container font-bold shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-tertiary-fixed whitespace-nowrap shrink-0 tabular-nums">
            <span className="material-symbols-outlined text-[15px]">apps</span>
            <span>+10,000 تطبيق متاح</span>
          </span>
        </div>
      </section>

      {/* Section 1: Most Downloaded This Week */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[20px]">
              local_fire_department
            </span>
            <h3 className="text-lg font-bold text-on-surface">الأكثر تحميلاً هذا الأسبوع</h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('apps-library')}
            className="text-xs text-primary flex items-center gap-1 hover:underline whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span>عرض الكل</span>
            <span className="material-symbols-outlined text-[15px]">arrow_back</span>
          </button>
        </div>

        {weeklyApps.length === 0 ? (
          <div className="rounded-2xl bg-surface-container p-8 text-center text-on-surface-variant text-sm">
            لا توجد نتائج مطابقة لبحثك. جرّب مسح البحث أو تغيير الفئة.
          </div>
        ) : (
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible no-scrollbar py-1">
            {weeklyApps.map((app) => {
              const installState = installingIds[app.id];
              return (
                <article
                  key={app.id}
                  className="shrink-0 w-[270px] md:w-auto rounded-2xl bg-surface-container-high/85 p-4 flex flex-col justify-between shadow-lg relative overflow-hidden border border-outline-variant/10 hover:border-primary-container/30 transition-colors"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between">
                      <button
                        type="button"
                        onClick={() => onSelectApp(app)}
                        className="w-14 h-14 rounded-2xl bg-surface-container-lowest p-1.5 relative shadow-md shrink-0"
                      >
                        <AppIcon
                          src={app.iconUrl}
                          alt={app.arabicName}
                          fallbackSymbol={app.fallbackSymbol}
                          className="w-full h-full object-cover rounded-xl"
                        />
                        <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-secondary text-on-secondary text-[9px] font-bold">
                          {app.badge}
                        </span>
                      </button>

                      <div className="flex flex-col items-end tabular-nums">
                        <div className="flex items-center gap-1 text-tertiary-fixed text-xs font-bold">
                          <span className="material-symbols-outlined material-symbols-filled text-[14px]">
                            star
                          </span>
                          <span>{app.rating}</span>
                        </div>
                        <span className="text-[11px] text-on-surface-variant">{app.sizeLabel}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectApp(app)}
                      className="text-right group"
                    >
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-base font-bold text-on-surface truncate group-hover:text-primary-container transition-colors">
                          {app.arabicName}
                        </h4>
                        <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[15px] shrink-0">
                          verified
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                        {app.shortDesc}
                      </p>
                    </button>

                    <div className="text-[11px] text-on-surface-variant flex items-center gap-1.5 truncate">
                      <span className="text-tertiary-fixed">{app.highlights[0]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.highlights[1] || app.iosCompatibility}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onInstallApp(app)}
                      disabled={installState === 'signing'}
                      className={`flex-1 py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all min-h-[40px] ${
                        installState === 'done'
                          ? 'bg-tertiary-container text-on-tertiary'
                          : 'bg-primary-container text-on-primary-container shadow-[0_0_14px_rgba(0,242,254,0.35)]'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          installState === 'signing' ? 'animate-spin' : ''
                        }`}
                      >
                        {installState === 'signing'
                          ? 'sync'
                          : installState === 'done'
                          ? 'check_circle'
                          : 'download'}
                      </span>
                      <span>
                        {installState === 'signing'
                          ? 'جاري التوقيع...'
                          : installState === 'done'
                          ? 'تم إرسال التثبيت'
                          : 'تثبيت فوري'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenIpaSigner(app)}
                      title="توقيع أو تنزيل ملف IPA"
                      aria-label={`ملف IPA لـ ${app.arabicName}`}
                      className="min-w-[40px] min-h-[40px] rounded-full bg-surface-container text-primary hover:bg-surface-bright active:scale-90 transition-all flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">folder_zip</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Modified Games with Super Powers */}
      {featuredGames.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">
                sports_esports
              </span>
              <h3 className="text-lg font-bold text-on-surface">ألعاب معدلة بميزات خارقة</h3>
            </div>
            <span className="text-xs text-secondary font-semibold">تحديثات يومية</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {featuredGames.map((game) => {
              const installState = installingIds[game.id];
              return (
                <article
                  key={game.id}
                  className="rounded-2xl bg-surface-container-high/75 p-4 flex items-center justify-between gap-3 shadow-md hover:bg-surface-container-high transition-colors border border-outline-variant/10"
                >
                  <button
                    type="button"
                    onClick={() => onSelectApp(game)}
                    className="flex items-center gap-3 min-w-0 text-right flex-1"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest shrink-0 overflow-hidden shadow">
                      <AppIcon
                        src={game.iconUrl}
                        alt={game.arabicName}
                        fallbackSymbol={game.fallbackSymbol}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm md:text-base font-bold text-on-surface truncate">
                          {game.arabicName}
                        </h4>
                        <span className="text-[10px] font-bold text-error shrink-0">
                          {game.badge}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant truncate mt-0.5">
                        {game.shortDesc}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono tabular-nums text-on-surface-variant">
                        <span className="text-tertiary-fixed font-semibold">{game.version}</span>
                        <span aria-hidden="true">·</span>
                        <span>{game.sizeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{game.downloadsLabel}</span>
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onInstallApp(game)}
                      className="px-4 py-2 rounded-full bg-gradient-to-l from-primary-container to-surface-tint text-on-primary-container text-xs font-bold shadow-[0_0_10px_rgba(0,242,254,0.3)] active:scale-95 transition-all min-h-[40px]"
                    >
                      {installState === 'done'
                        ? 'تم'
                        : installState === 'signing'
                        ? '...'
                        : 'تثبيت'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenIpaSigner(game)}
                      className="text-on-surface-variant hover:text-primary flex items-center gap-1 text-[11px]"
                    >
                      <span className="material-symbols-outlined text-[13px]">download</span>
                      <span>ملف IPA</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 3: Developer Notifications & Live Updates */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[20px]">
              campaign
            </span>
            <h3 className="text-lg font-bold text-on-surface">تحديثات وإشعارات المطورين</h3>
          </div>
          <span className="text-xs text-on-surface-variant">مباشر الآن</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="p-4 rounded-xl bg-surface-container/70 flex items-start gap-3 border border-outline-variant/10"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  notice.tone === 'emerald'
                    ? 'bg-tertiary-container/15 text-tertiary-fixed'
                    : notice.tone === 'purple'
                    ? 'bg-secondary-container/25 text-secondary'
                    : 'bg-primary-container/15 text-primary-container'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{notice.icon}</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-on-surface truncate">
                    {notice.title}
                  </span>
                  <span className="text-[11px] text-on-surface-variant shrink-0">
                    {notice.timeAgo}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {notice.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
