import React, { useMemo, useState } from 'react';
import { AppIcon } from '../components/AppIcon';
import { AppCategory, AppItem, SortOption } from '../types';

interface SearchDiscoveryViewProps {
  apps: AppItem[];
  installingIds: Record<string, 'signing' | 'done'>;
  onSelectApp: (app: AppItem) => void;
  onInstallApp: (app: AppItem) => void;
  onOpenIpaSigner: (app: AppItem) => void;
  onOpenRequestModal: () => void;
}

const DISCOVERY_CHIPS: { id: AppCategory | 'all' | 'deleted'; label: string; count: string }[] = [
  { id: 'all', label: 'الكل', count: '10,482+' },
  { id: 'social', label: 'برامج التواصل بلس', count: '240+' },
  { id: 'games', label: 'ألعاب مهكرة VIP', count: '1,850+' },
  { id: 'deleted', label: 'تطبيقات محذوفة من App Store', count: '930+' },
  { id: 'design', label: 'برامج التصميم Pro', count: '410+' },
  { id: 'emulators', label: 'محاكيات Emulators', count: '120+' },
  { id: 'tools', label: 'أدوات TrollStore والجيلبريك', count: '680+' },
];

export const SearchDiscoveryView: React.FC<SearchDiscoveryViewProps> = ({
  apps,
  installingIds,
  onSelectApp,
  onInstallApp,
  onOpenIpaSigner,
  onOpenRequestModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedChip, setSelectedChip] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('downloads');
  const [selectedIos, setSelectedIos] = useState<string[]>(['iOS 18+']);
  const [featureFlags, setFeatureFlags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const toggleIosTag = (tag: string) => {
    setSelectedIos((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleFeatureFlag = (flag: string) => {
    setFeatureFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedChip('all');
    setSortBy('downloads');
    setSelectedIos([]);
    setFeatureFlags([]);
  };

  const activeFilterCount =
    selectedIos.length + featureFlags.length + (selectedChip !== 'all' ? 1 : 0);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = apps.filter((app) => {
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.arabicName.toLowerCase().includes(q) ||
        app.shortDesc.toLowerCase().includes(q) ||
        app.categoryLabel.toLowerCase().includes(q);
      if (!matchesSearch) return false;

      if (selectedChip === 'deleted') {
        if (app.category !== 'emulators' && app.category !== 'tools') return false;
      } else if (selectedChip !== 'all') {
        if (app.category !== selectedChip) return false;
      }

      if (selectedIos.length > 0) {
        const matchesIos = selectedIos.some((tag) => {
          if (tag === 'TrollStore 2') return app.trollStoreCompatible;
          if (tag === 'يدعم الجيلبريك') return app.jailbreakSupported;
          return app.iosTags.includes(tag);
        });
        if (!matchesIos) return false;
      }

      if (featureFlags.includes('antiban') && !app.antiBan) return false;
      if (featureFlags.includes('clone') && !app.supportsClone) return false;
      if (featureFlags.includes('noads') && !app.noAds) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'downloads') return b.downloadsCount - a.downloadsCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'size') return a.sizeMB - b.sizeMB;
      return 0;
    });
  }, [apps, searchQuery, selectedChip, selectedIos, featureFlags, sortBy]);

  return (
    <div className="flex flex-col w-full gap-5 pb-8">
      {/* 1. Search Header & Filter Toggle */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5 w-full">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[21px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في أكثر من 10,000 تطبيق، لعبة، أو أداة IPA..."
              className="w-full h-12 pr-11 pl-10 rounded-xl bg-surface-container text-on-surface placeholder:text-on-surface-variant/60 text-sm shadow-sm focus:outline-none focus:bg-surface-container-high focus:ring-1 focus:ring-primary-container/50 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant hover:text-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((p) => !p)}
            className="h-12 px-4 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface flex items-center gap-2 shadow-sm active:scale-95 transition-all shrink-0"
          >
            <span className="material-symbols-outlined text-primary-container text-[20px]">
              tune
            </span>
            <span className="text-xs font-semibold hidden sm:inline">فلاتر</span>
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-primary-container text-on-primary-container text-[11px] font-bold tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Database Status Banner */}
        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-container-low shadow-sm gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-tertiary-container text-[16px] shrink-0">
              database
            </span>
            <span className="text-xs text-on-surface font-semibold truncate tabular-nums">
              قاعدة بيانات بلس:{' '}
              <span className="text-tertiary-container">10,482 تطبيق مفحوص ومحدث</span>
            </span>
          </div>
          <div className="flex items-center gap-1 text-on-surface-variant shrink-0 text-[11px]">
            <span className="material-symbols-outlined text-tertiary-fixed-dim text-[15px]">
              verified
            </span>
            <span className="hidden sm:inline">تحديث فوري للشهادات</span>
          </div>
        </div>
      </section>

      {/* 2. Category Chips */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-on-surface-variant font-semibold">الفئات الشائعة</span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-primary-fixed-dim hover:underline min-h-[32px]"
          >
            إعادة الضبط
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DISCOVERY_CHIPS.map((chip) => {
            const active = selectedChip === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSelectedChip(chip.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors min-h-[40px] ${
                  active
                    ? 'bg-primary-container text-on-primary-container font-bold shadow-md'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                }`}
              >
                <span>{chip.label}</span>
                <span className="font-mono text-[10px] opacity-75 tabular-nums">{chip.count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Advanced Filter Panel */}
      {showFilters && (
        <section className="flex flex-col gap-4 p-4 rounded-2xl bg-surface-container-low shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[18px]">
                tune
              </span>
              <span className="text-sm font-bold text-on-surface">تخصيص الفرز والمعايير</span>
            </div>
            <span className="text-xs text-secondary font-semibold tabular-nums">
              نشط ({activeFilterCount} خيارات)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Sort */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-on-surface-variant">الترتيب حسب:</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'downloads' as SortOption, label: 'الأكثر تحميلاً', icon: 'local_fire_department' },
                  { id: 'latest' as SortOption, label: 'الأحدث تحديثاً', icon: 'update' },
                  { id: 'rating' as SortOption, label: 'التقييم الأعلى', icon: 'star' },
                  { id: 'size' as SortOption, label: 'حجم الملف', icon: 'data_saver_on' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    className={`py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors min-h-[40px] ${
                      sortBy === opt.id
                        ? 'bg-surface-container-highest text-primary-container font-bold shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Compatibility */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-on-surface-variant">توافق النظام والإصدار:</span>
              <div className="flex flex-wrap gap-1.5">
                {['iOS 18+', 'iOS 17', 'iOS 16', 'TrollStore 2', 'يدعم الجيلبريك'].map((tag) => {
                  const active = selectedIos.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleIosTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors min-h-[36px] ${
                        active
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {active && <span className="material-symbols-outlined text-[14px]">check</span>}
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mod Features */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-on-surface-variant">خصائص البلس المطلوبة:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'antiban', label: 'مضاد للحظر (Anti-Ban)', icon: 'security' },
                  { id: 'clone', label: 'تكرار النسخ (Clone)', icon: 'content_copy' },
                  { id: 'noads', label: 'بدون إعلانات', icon: 'block' },
                ].map((f) => {
                  const active = featureFlags.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeatureFlag(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors min-h-[36px] ${
                        active
                          ? 'bg-tertiary-container/20 text-tertiary-fixed font-semibold'
                          : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[15px]">{f.icon}</span>
                      <span>{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Search Results Header & View Toggle */}
      <section className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-base md:text-lg font-bold text-on-surface">نتائج البحث</h2>
          <span className="text-xs font-mono text-primary-fixed-dim font-bold tabular-nums">
            {filteredApps.length} تطبيق مطابق
          </span>
        </div>

        <div className="flex items-center gap-1 bg-surface-container p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="عرض قائمة"
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              viewMode === 'list'
                ? 'bg-surface-container-highest text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">view_list</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="عرض شبكة"
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              viewMode === 'grid'
                ? 'bg-surface-container-highest text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">grid_view</span>
          </button>
        </div>
      </section>

      {/* 5. Filtered Results */}
      {filteredApps.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-on-surface-variant">
            search_off
          </span>
          <p className="text-sm font-bold text-on-surface">لم يتم العثور على تطبيقات مطابقة</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>
      ) : (
        <section
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 gap-4'
          }
        >
          {filteredApps.map((app) => {
            const installState = installingIds[app.id];
            return (
              <article
                key={app.id}
                className="flex flex-col justify-between p-4 rounded-2xl bg-surface-container gap-3 shadow-md border border-outline-variant/10"
              >
                <button
                  type="button"
                  onClick={() => onSelectApp(app)}
                  className="flex items-start gap-3 text-right"
                >
                  <div className="relative w-16 h-16 shrink-0">
                    <AppIcon
                      src={app.iconUrl}
                      alt={app.name}
                      fallbackSymbol={app.fallbackSymbol}
                      className="w-full h-full object-cover rounded-2xl shadow-sm"
                    />
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[9px] font-bold shadow-sm">
                      {app.badge}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-on-surface truncate">{app.name}</h3>
                      <span className="text-[11px] font-semibold text-secondary shrink-0">
                        {app.categoryLabel}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant truncate mt-0.5">
                      {app.arabicName} {app.version} · {app.sizeLabel}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs tabular-nums">
                      <span className="text-primary-container font-bold">
                        {app.downloadsLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-tertiary-fixed">{app.statusTag}</span>
                    </div>
                  </div>
                </button>

                <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                  {app.highlights.join(' · ')}
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onInstallApp(app)}
                    disabled={installState === 'signing'}
                    className={`flex-1 h-10 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all ${
                      installState === 'done'
                        ? 'bg-tertiary-container text-on-tertiary'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        installState === 'signing' ? 'animate-spin' : ''
                      }`}
                    >
                      {installState === 'signing'
                        ? 'sync'
                        : installState === 'done'
                        ? 'check_circle'
                        : 'install_mobile'}
                    </span>
                    <span>
                      {installState === 'signing'
                        ? 'جارٍ التوقيع...'
                        : installState === 'done'
                        ? 'تم إرسال التثبيت'
                        : 'تثبيت OTA مباشر'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenIpaSigner(app)}
                    className="h-10 px-3.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-primary-fixed-dim text-[16px]">
                      file_download
                    </span>
                    <span>IPA</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Custom App Request Floating Box */}
      <section className="p-5 rounded-2xl bg-gradient-to-l from-surface-container via-surface-container-high to-surface-container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-md border border-outline-variant/15">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary-container/40 text-secondary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">psychology</span>
          </div>
          <div>
            <h4 className="text-base font-bold text-on-surface">لم تجد تطبيقك المفضل؟</h4>
            <p className="text-xs text-on-surface-variant">
              اطلب تعديل أي تطبيق أو لعبة وسيقوم المطورون بتجهيزه لك خلال 24 ساعة
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenRequestModal}
          className="py-2.5 px-5 rounded-xl bg-secondary-container text-on-secondary-container text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all min-h-[44px] shrink-0"
        >
          <span className="material-symbols-outlined text-[16px]">add_circle</span>
          <span>طلب تطبيق بلس مخصص</span>
        </button>
      </section>
    </div>
  );
};
