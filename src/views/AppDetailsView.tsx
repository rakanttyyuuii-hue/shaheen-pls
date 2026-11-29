import React, { useState } from 'react';
import { AppIcon } from '../components/AppIcon';
import { AppItem, AppReview, AppScreenshot } from '../types';

interface AppDetailsViewProps {
  app: AppItem;
  installingState?: 'signing' | 'done';
  isBookmarked: boolean;
  onToggleBookmark: (appId: string) => void;
  onInstallApp: (app: AppItem, cloneIndex: number) => void;
  onOpenIpaSigner: (app: AppItem) => void;
  onPreviewScreenshot: (shot: AppScreenshot) => void;
  onAddReview: (appId: string, author: string, comment: string) => void;
}

export const AppDetailsView: React.FC<AppDetailsViewProps> = ({
  app,
  installingState,
  isBookmarked,
  onToggleBookmark,
  onInstallApp,
  onOpenIpaSigner,
  onPreviewScreenshot,
  onAddReview,
}) => {
  const [cloneIndex, setCloneIndex] = useState<number>(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview(app.id, reviewerName.trim(), reviewComment.trim());
    setReviewerName('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div className="flex flex-col w-full gap-8 pb-12 max-w-4xl mx-auto">
      {/* App Header & Identification */}
      <section className="flex flex-col items-center text-center pt-2">
        <div className="relative mb-4 group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-container to-secondary-container rounded-[28px] blur-xl opacity-55 group-hover:opacity-85 transition-opacity" />
          <div className="relative w-24 h-24 rounded-[26px] bg-surface-container-high p-1 shadow-2xl flex items-center justify-center">
            <AppIcon
              src={app.iconUrl}
              alt={app.name}
              fallbackSymbol={app.fallbackSymbol}
              className="w-full h-full object-cover rounded-[22px]"
            />
            <div className="absolute -top-2 -left-2 bg-gradient-to-r from-secondary-container to-primary-container text-on-primary rounded-full px-2.5 py-0.5 shadow-md flex items-center gap-1">
              <span className="material-symbols-outlined material-symbols-filled text-[13px]">
                workspace_premium
              </span>
              <span className="text-[10px] font-bold">{app.badge}</span>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-on-surface tracking-tight">
          {app.name}{' '}
          <span className="text-primary-fixed-dim text-lg font-mono">{app.version}</span>
        </h2>

        <div className="flex items-center gap-2 mt-2 text-xs text-on-surface-variant">
          <span>بواسطة</span>
          <span className="font-bold text-primary-fixed">{app.developer}</span>
          <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[16px]">
            verified
          </span>
        </div>

        {/* Clean Unboxed Stats Row */}
        <div className="flex items-center justify-center flex-wrap gap-4 text-xs text-on-surface-variant mt-4 tabular-nums">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[16px]">
              star
            </span>
            <span className="text-on-surface font-bold">{app.rating}</span>
            <span>{app.ratingCount}</span>
          </div>
          <span aria-hidden="true">·</span>
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
              download_done
            </span>
            <span className="text-on-surface font-bold">
              {app.downloadsCount.toLocaleString('en-US')}+
            </span>
            <span>تثبيت</span>
          </div>
          <span aria-hidden="true">·</span>
          <span className="font-bold text-tertiary-fixed">{app.statusTag}</span>
        </div>
      </section>

      {/* Quick Info Glassmorphic Strip */}
      <section className="bg-surface-container-high/70 backdrop-blur-xl rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center shadow-lg border border-outline-variant/10 tabular-nums">
        <div className="flex flex-col items-center">
          <span className="text-[11px] text-on-surface-variant mb-1">الحجم</span>
          <span className="text-lg font-bold text-on-surface font-mono">{app.sizeMB}</span>
          <span className="text-[11px] text-primary-fixed-dim">ميجابايت</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[11px] text-on-surface-variant mb-1">التوافق</span>
          <span className="text-lg font-bold text-on-surface font-mono">
            {app.iosCompatibility}
          </span>
          <span className="text-[11px] text-on-surface-variant">بدون جلبريك</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[11px] text-on-surface-variant mb-1">الشهادة</span>
          <span className="text-lg font-bold text-tertiary-fixed">رسمية</span>
          <span className="text-[11px] text-tertiary-container font-mono">Enterprise</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[11px] text-on-surface-variant mb-1">آخر تحديث</span>
          <span className="text-lg font-bold text-on-surface">{app.lastUpdated}</span>
          <span className="text-[11px] text-on-surface-variant">مفحوص بالكامل</span>
        </div>
      </section>

      {/* Primary Action Center: Install & Clone */}
      <section className="flex flex-col gap-3">
        {app.supportsClone && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-surface-container/90 backdrop-blur-md px-4 py-3 rounded-xl">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-primary-container">
                content_copy
              </span>
              <span className="text-xs font-medium text-on-surface">
                نسخة التثبيت (تكرار التطبيق):
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCloneIndex(num)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-all min-h-[36px] ${
                    cloneIndex === num
                      ? 'bg-primary-container text-on-primary font-bold shadow-[0_0_12px_rgba(0,242,254,0.4)]'
                      : 'bg-surface-container-highest text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {num === 1 ? 'الأساسية' : `نسخة ${num}`}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onInstallApp(app, cloneIndex)}
            disabled={installingState === 'signing'}
            className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-primary-container via-surface-tint to-secondary-container text-on-primary text-sm md:text-base font-extrabold flex items-center justify-center gap-2.5 shadow-[0_4px_26px_rgba(0,242,254,0.35)] active:scale-[0.98] transition-all min-h-[56px]"
          >
            <span
              className={`material-symbols-outlined text-[24px] ${
                installingState === 'signing' ? 'animate-spin' : ''
              }`}
            >
              {installingState === 'signing'
                ? 'sync'
                : installingState === 'done'
                ? 'task_alt'
                : 'install_mobile'}
            </span>
            <span>
              {installingState === 'signing'
                ? 'جاري إعداد شهادة التثبيت الفوري...'
                : installingState === 'done'
                ? 'تم إرسال أمر التثبيت! توجه للشاشة الرئيسية'
                : cloneIndex === 1
                ? 'تثبيت التطبيق على الجوال الآن (OTA)'
                : `تثبيت نسخة مكررة ${cloneIndex} (OTA Install)`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(app.id)}
            aria-label={isBookmarked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
            className={`w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center transition-colors shrink-0 ${
              isBookmarked
                ? 'text-primary-container ring-1 ring-primary-container/40'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                isBookmarked ? 'material-symbols-filled' : ''
              }`}
            >
              {isBookmarked ? 'bookmark' : 'bookmark_border'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenIpaSigner(app)}
          className="w-full py-3 px-4 rounded-xl bg-surface-container-high/80 hover:bg-surface-container-highest text-primary-fixed text-sm font-semibold flex items-center justify-center gap-2 transition-colors min-h-[48px]"
        >
          <span className="material-symbols-outlined text-[18px]">file_download</span>
          <span>فحص وتوقيع أو تحميل ملف IPA المباشر ({app.ipaFilename})</span>
        </button>

        <div className="flex items-center justify-center gap-2 text-center text-on-surface-variant text-xs pt-1">
          <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
            security
          </span>
          <span>توقيع فوري مشفر بنظام التثبيت المباشر دون الحاجة إلى كمبيوتر</span>
        </div>
      </section>

      {/* Exclusive VIP Features */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">مزايا النسخة الحصرية (VIP)</h3>
          <span className="text-xs font-bold text-secondary-fixed tabular-nums">
            {app.features.length} مزايا رئيسية مفعّلة
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {app.features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-surface-container-high/60 backdrop-blur-md p-4 rounded-2xl flex items-start gap-3 shadow-sm hover:bg-surface-container-high transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  feat.accentColor === 'purple'
                    ? 'bg-secondary-container/25 text-secondary-fixed'
                    : feat.accentColor === 'emerald'
                    ? 'bg-tertiary-container/15 text-tertiary-fixed'
                    : 'bg-primary-container/15 text-primary-container'
                }`}
              >
                <span className="material-symbols-outlined text-[21px]">{feat.icon}</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold text-on-surface">{feat.title}</span>
                  <span className="text-[11px] font-semibold text-tertiary-fixed shrink-0">
                    {feat.badge}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots Carousel */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">معاينة واجهة بلس والإعدادات</h3>
          <span className="text-xs text-on-surface-variant">اضغط للتكبير</span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
          {app.screenshots.map((shot, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onPreviewScreenshot(shot)}
              className="snap-start shrink-0 w-48 h-80 rounded-2xl bg-surface-container-high overflow-hidden shadow-xl relative group text-right"
            >
              <AppIcon
                src={shot.imageUrl}
                alt={shot.title}
                fallbackSymbol="smartphone"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent flex items-end p-3">
                <span className="text-xs text-on-surface font-bold bg-surface-container/85 backdrop-blur-md px-2.5 py-1 rounded-lg">
                  {shot.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Changelog */}
      <section className="bg-surface-container-high/70 backdrop-blur-xl rounded-2xl p-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[20px]">
              history_edu
            </span>
            <h4 className="text-base font-bold text-on-surface">
              سجل التغييرات ({app.version})
            </h4>
          </div>
          <span className="text-xs text-primary-fixed-dim">{app.lastUpdated}</span>
        </div>
        <ul className="flex flex-col gap-2 text-xs text-on-surface-variant">
          {app.changelog.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="material-symbols-outlined text-tertiary-fixed text-[16px] shrink-0 mt-0.5">
                check_circle
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Verified Subscriber Reviews */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">
            تقييمات وآراء المشتركين الموثقين
          </h3>
          <button
            type="button"
            onClick={() => setShowReviewForm((prev) => !prev)}
            className="text-xs text-primary-container font-bold hover:underline min-h-[36px]"
          >
            {showReviewForm ? 'إلغاء' : '+ أضف تقييمك'}
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="p-4 rounded-2xl bg-surface-container flex flex-col gap-3 border border-primary-container/25"
          >
            <input
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="اسمك (مثال: عبدالله الدوسري)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none focus:ring-1 focus:ring-primary-container"
              required
            />
            <textarea
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="شارك تجربتك مع هذا التطبيق..."
              rows={2}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none focus:ring-1 focus:ring-primary-container resize-none"
              required
            />
            <button
              type="submit"
              className="self-end px-5 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold"
            >
              نشر التقييم
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {app.reviews.map((rev: AppReview) => (
            <div key={rev.id} className="bg-surface-container/75 p-4 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                      rev.avatarColor === 'purple'
                        ? 'bg-secondary-container/30 text-secondary-fixed'
                        : 'bg-primary-container/20 text-primary-fixed'
                    }`}
                  >
                    {rev.initial}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-on-surface">{rev.author}</span>
                      <span className="material-symbols-outlined material-symbols-filled text-[14px] text-tertiary-fixed">
                        check_circle
                      </span>
                    </div>
                    <span className="text-[11px] text-on-surface-variant">{rev.memberSince}</span>
                  </div>
                </div>

                <div className="flex items-center text-primary-container">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined material-symbols-filled text-[14px]"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
