import React, { useMemo, useState } from 'react';
import { AppIcon } from '../components/AppIcon';
import { AppCategory, AppItem, SortOption } from '../types';

interface AppsLibraryViewProps {
  apps: AppItem[];
  bookmarkedIds: string[];
  installingIds: Record<string, 'signing' | 'done'>;
  onToggleBookmark: (appId: string) => void;
  onSelectApp: (app: AppItem) => void;
  onInstallApp: (app: AppItem) => void;
  onOpenIpaSigner: (app: AppItem) => void;
  onOpenRequestModal: () => void;
}

const CATEGORIES: { id: AppCategory | 'all'; label: string; icon: string; count: number }[] = [
  { id: 'all', label: 'الكل', icon: 'apps', count: 142 },
  { id: 'social', label: 'تواصل بلس', icon: 'chat_bubble', count: 28 },
  { id: 'games', label: 'ألعاب مهكرة', icon: 'sports_esports', count: 45 },
  { id: 'tools', label: 'أدوات وجيلبريك', icon: 'build_circle', count: 31 },
  { id: 'design', label: 'مونتاج وتصميم', icon: 'movie_filter', count: 38 },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'latest', label: 'الأحدث' },
  { id: 'downloads', label: 'الأكثر تحميلاً' },
  { id: 'rating', label: 'الأعلى تقييماً' },
  { id: 'size', label: 'الحجم' },
];

export const AppsLibraryView: React.FC<AppsLibraryViewProps> = ({
  apps,
  bookmarkedIds,
  installingIds,
  onToggleBookmark,
  onSelectApp,
  onInstallApp,
  onOpenIpaSigner,
  onOpenRequestModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AppCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('latest');

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = apps.filter((app) => {
      const matchCat = activeCategory === 'all' || app.category === activeCategory;
      const matchQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.arabicName.toLowerCase().includes(q) ||
        app.developer.toLowerCase().includes(q) ||
        app.shortDesc.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'downloads') return b.downloadsCount - a.downloadsCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'size') return a.sizeMB - b.sizeMB;
      return 0;
    });
  }, [apps, searchQuery, activeCategory, sortBy]);

  return (
    <div className="flex flex-col w-full gap-5 pb-8">
      {/* Search & Sort Controls */}
      <section className="flex flex-col gap-3">
        <div className="relative flex items-center w-full">
          <div className="absolute right-3.5 flex items-center pointer-events-none text-primary-fixed-dim">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن ألعاب، أدوات، أو تطبيقات بلس..."
            className="w-full h-12 pr-11 pl-12 rounded-xl bg-surface-container-high/80 text-on-surface placeholder:text-on-surface-variant/70 text-sm shadow-md focus:outline-none focus:bg-surface-container-highest focus:ring-1 focus:ring-primary-container/40 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute left-3.5 w-7 h-7 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 overflow-x-auto no-scrollbar py-0.5">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">tune</span>
              <span>الترتيب:</span>
            </span>
            {SORT_OPTIONS.map((opt) => {
              const active = sortBy === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-all min-h-[36px] ${
                    active
                      ? 'bg-primary-container text-on-primary font-bold shadow-[0_2px_10px_rgba(0,242,254,0.3)]'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] font-mono text-primary-fixed-dim whitespace-nowrap shrink-0 tabular-nums">
            +10,000 تطبيق وهاك متاح
          </span>
        </div>
      </section>

      {/* Category Nav Tabs */}
      <section className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 transition-all min-h-[44px] ${
                active
                  ? 'bg-surface-container-high text-primary shadow-sm ring-1 ring-primary-container/30'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
              <span>{cat.label}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">{cat.count}</span>
            </button>
          );
        })}
      </section>

      {/* Apps Feed Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredApps.map((app) => {
          const isBookmarked = bookmarkedIds.includes(app.id);
          const installState = installingIds[app.id];

          return (
            <article
              key={app.id}
              className="relative p-4 rounded-2xl bg-surface-container/90 backdrop-blur-xl flex flex-col justify-between gap-3.5 shadow-md border border-outline-variant/10 hover:border-primary-container/25 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectApp(app)}
                  className="flex items-start gap-3 min-w-0 text-right flex-1"
                >
                  <div className="relative shrink-0 w-16 h-16 rounded-2xl bg-surface-container-high overflow-hidden shadow-inner">
                    <AppIcon
                      src={app.iconUrl}
                      alt={app.name}
                      fallbackSymbol={app.fallbackSymbol}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[9px] font-bold">
                      {app.badge}
                    </span>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base font-bold text-on-surface truncate">
                        {app.name}
                      </h2>
                      <span className="text-[11px] text-tertiary-fixed font-semibold">
                        {app.statusTag}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 text-on-surface-variant text-xs font-mono tabular-nums">
                      <span className="text-primary font-sans font-semibold">{app.developer}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.sizeLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5 text-[11px] text-on-surface-variant">
                      <span>{app.iosCompatibility}</span>
                      {app.supportsClone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-primary-fixed flex items-center gap-1">
                            <span className="material-symbols-outlined text-[13px]">
                              content_copy
                            </span>
                            <span>يدعم التكرار</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(app.id)}
                  aria-label={isBookmarked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
                  className={`min-w-[40px] min-h-[40px] rounded-full bg-surface-container-high flex items-center justify-center transition-colors shrink-0 ${
                    isBookmarked
                      ? 'text-primary-container'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[19px] ${
                      isBookmarked ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {isBookmarked ? 'bookmark' : 'bookmark_border'}
                  </span>
                </button>
              </div>

              {/* Mod Highlights */}
              <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1.5">
                <span className="text-[11px] text-on-surface-variant font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-primary-fixed-dim">
                    verified
                  </span>
                  <span>المزايا الحصرية المدمجة:</span>
                </span>
                <p className="text-xs text-on-surface leading-relaxed">
                  {app.highlights.join(' · ')}
                </p>
              </div>

              {/* Action Row */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] min-w-0">
                  <span className="material-symbols-outlined text-tertiary-fixed text-[14px] shrink-0">
                    dns
                  </span>
                  <span className="truncate">{app.serverStatus}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenIpaSigner(app)}
                    className="px-3 py-2 rounded-xl bg-surface-container-highest text-primary-fixed-dim text-xs font-semibold hover:bg-surface-bright transition-colors flex items-center gap-1 min-h-[40px]"
                  >
                    <span className="material-symbols-outlined text-[16px]">file_download</span>
                    <span>ملف IPA</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInstallApp(app)}
                    disabled={installState === 'signing'}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all min-h-[40px] ${
                      installState === 'done'
                        ? 'bg-tertiary-container text-on-tertiary'
                        : 'bg-primary-container text-on-primary shadow-[0_4px_16px_rgba(0,242,254,0.3)]'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[17px] ${
                        installState === 'signing' ? 'animate-spin' : ''
                      }`}
                    >
                      {installState === 'signing'
                        ? 'refresh'
                        : installState === 'done'
                        ? 'done'
                        : 'bolt'}
                    </span>
                    <span>
                      {installState === 'signing'
                        ? 'جارٍ التوقيع...'
                        : installState === 'done'
                        ? 'جاهز للتثبيت'
                        : 'تثبيت مباشر'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Request App Bottom CTA */}
      <section className="p-5 rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-high shadow-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-outline-variant/15">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary-fixed shrink-0">
            <span className="material-symbols-outlined text-[24px]">contact_support</span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-on-surface">تطبيقك المفضل غير متوفر؟</span>
            <span className="text-xs text-on-surface-variant">
              اطلب إضافة أي تطبيق بلس أو كراك مخصص وسنوفره لك خلال 24 ساعة
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenRequestModal}
            className="flex-1 sm:flex-initial py-2.5 px-4 rounded-xl bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity min-h-[44px]"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            <span>طلب تطبيق مخصص</span>
          </button>
          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-4 rounded-xl bg-surface-container-highest hover:bg-surface-bright text-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors min-h-[44px]"
          >
            <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
              send
            </span>
            <span>تيليجرام</span>
          </a>
        </div>
      </section>
    </div>
  );
};
