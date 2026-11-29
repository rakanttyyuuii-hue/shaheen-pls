import React, { useState } from 'react';
import { SubscriptionPackage } from '../types';

interface PackagesViewProps {
  packages: SubscriptionPackage[];
  activePlanId: string;
  onSelectPackage: (pkg: SubscriptionPackage) => void;
  onRedeemVoucher: (code: string) => void;
  onCheckCompatibility: () => void;
}

export const PackagesView: React.FC<PackagesViewProps> = ({
  packages,
  activePlanId,
  onSelectPackage,
  onRedeemVoucher,
  onCheckCompatibility,
}) => {
  const [billingMode, setBillingMode] = useState<'annual' | 'voucher'>('annual');
  const [voucherCode, setVoucherCode] = useState('');

  const handleVoucherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherCode.trim()) return;
    onRedeemVoucher(voucherCode.trim().toUpperCase());
    setVoucherCode('');
  };

  return (
    <div className="flex flex-col w-full gap-6 pb-8">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden rounded-2xl bg-surface-container-low p-5 shadow-xl border border-outline-variant/15">
        <div className="relative flex flex-col gap-3 z-10">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-tertiary-fixed text-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>ضمان التعويض التلقائي الذهبي</span>
            </div>
            <span className="text-xs font-semibold text-secondary">سنة كاملة</span>
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-2xl md:text-3xl font-extrabold text-primary leading-tight">
              باقات اشتراك متجر بلس
            </h1>
            <p className="text-xs md:text-sm text-on-surface-variant">
              استمتع بحرية الآيفون المطلقة بدون كمبيوتر مع تفعيل فوري وشهادات مطورين مؤسسية موثقة.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-surface-container-high/80 backdrop-blur-md p-3.5 rounded-xl mt-1 shadow-inner">
            <div className="w-9 h-9 rounded-full bg-primary-container/20 flex items-center justify-center shrink-0 text-primary-fixed">
              <span className="material-symbols-outlined text-[19px]">bolt</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-primary">
                ربط UDID تلقائي في أقل من دقيقة
              </span>
              <span className="text-xs text-on-surface-variant truncate">
                سحب المعرف الذكي وتجهيز البروفايل آلياً بنقرة واحدة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Billing Cycle Switcher */}
      <section className="max-w-lg mx-auto w-full flex items-center justify-between bg-surface-container p-1.5 rounded-full shadow-md">
        <button
          type="button"
          onClick={() => setBillingMode('annual')}
          className={`flex-1 py-2.5 rounded-full text-xs md:text-sm transition-all text-center min-h-[40px] ${
            billingMode === 'annual'
              ? 'bg-primary-container text-on-primary font-bold shadow-[0_2px_12px_rgba(0,242,254,0.35)]'
              : 'text-on-surface-variant hover:text-on-surface font-medium'
          }`}
        >
          اشتراك سنوي (وفر 40%)
        </button>
        <button
          type="button"
          onClick={() => setBillingMode('voucher')}
          className={`flex-1 py-2.5 rounded-full text-xs md:text-sm transition-all text-center min-h-[40px] ${
            billingMode === 'voucher'
              ? 'bg-primary-container text-on-primary font-bold shadow-[0_2px_12px_rgba(0,242,254,0.35)]'
              : 'text-on-surface-variant hover:text-on-surface font-medium'
          }`}
        >
          تجديد كود قسيمة
        </button>
      </section>

      {/* Voucher Redemption Mode */}
      {billingMode === 'voucher' && (
        <section className="max-w-xl mx-auto w-full p-5 rounded-2xl bg-surface-container-high border border-primary-container/30 shadow-lg">
          <form onSubmit={handleVoucherSubmit} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[22px]">
                confirmation_number
              </span>
              <h2 className="text-base font-bold text-on-surface">
                تفعيل أو تجديد الاشتراك بكود القسيمة
              </h2>
            </div>
            <p className="text-xs text-on-surface-variant">
              أدخل كود التفعيل المكون من 12 خانة لتجديد شهادتك تلقائياً (جرب: PLUS-VIP-2026)
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                dir="ltr"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder="PLUS-VIP-XXXX"
                className="flex-1 h-12 px-4 rounded-xl bg-surface-container-lowest text-on-surface font-mono text-sm outline-none focus:ring-2 focus:ring-primary-container uppercase"
                required
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-primary-container text-on-primary text-sm font-bold shadow-[0_0_14px_rgba(0,242,254,0.3)] hover:opacity-95 shrink-0"
              >
                تفعيل الكود الآن
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Pricing Cards Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch pt-2">
        {packages.map((pkg) => {
          const isCurrent = activePlanId === pkg.id;
          return (
            <article
              key={pkg.id}
              className={`relative flex flex-col justify-between p-5 rounded-2xl transition-all ${
                pkg.featured
                  ? 'bg-surface-container-high shadow-[0_4px_30px_rgba(0,242,254,0.22)] ring-2 ring-primary-container'
                  : 'bg-surface-container-low shadow-md hover:bg-surface-container border border-outline-variant/15'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-5 px-3 py-1 rounded-full bg-gradient-to-r from-primary-container to-secondary-container text-on-primary text-[11px] font-extrabold shadow-[0_0_15px_rgba(0,242,254,0.5)] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">star</span>
                  <span>الأكثر طلباً · VIP القيمة الذهبية</span>
                </div>
              )}

              <div>
                <div className={`flex items-start justify-between gap-2 ${pkg.featured ? 'mt-2' : ''}`}>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-lg font-extrabold ${
                          pkg.featured ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {pkg.name}
                      </span>
                      <span className="text-[11px] font-semibold text-secondary">
                        {pkg.tierBadge}
                      </span>
                    </div>
                    <span className="text-xs text-on-surface-variant mt-1">{pkg.subtitle}</span>
                  </div>

                  <div className="flex flex-col items-end shrink-0 tabular-nums">
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-3xl font-black ${
                          pkg.featured ? 'text-primary-container' : 'text-primary'
                        }`}
                      >
                        {pkg.priceSAR}
                      </span>
                      <span className="text-[11px] text-on-surface-variant">ر.س / سنة</span>
                    </div>
                    {pkg.originalPriceSAR && (
                      <span className="text-[11px] text-on-surface-variant line-through opacity-60">
                        {pkg.originalPriceSAR} ر.س
                      </span>
                    )}
                    {pkg.discountLabel && (
                      <span className="text-[11px] text-tertiary-fixed font-bold">
                        {pkg.discountLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="h-px w-full bg-surface-container-highest my-4" />

                <ul className="flex flex-col gap-3">
                  {pkg.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 text-xs leading-relaxed ${
                        feat.tone === 'emerald'
                          ? 'text-tertiary-fixed font-medium'
                          : feat.tone === 'purple'
                          ? 'text-secondary font-medium'
                          : 'text-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px] text-primary-fixed shrink-0">
                        {feat.icon}
                      </span>
                      <span>{feat.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`w-full mt-6 py-3.5 rounded-full text-xs md:text-sm font-extrabold active:scale-95 transition-all flex items-center justify-center gap-2 min-h-[48px] ${
                  isCurrent
                    ? 'bg-tertiary-container text-on-tertiary'
                    : pkg.featured
                    ? 'bg-gradient-to-r from-primary-container to-secondary-container text-on-primary shadow-[0_4px_20px_rgba(0,242,254,0.35)]'
                    : 'bg-surface-container-high text-on-surface hover:bg-surface-bright'
                }`}
              >
                <span>{isCurrent ? 'باقتك الحالية المفعلة' : pkg.ctaLabel}</span>
                <span className="material-symbols-outlined text-[18px]">
                  {isCurrent ? 'check_circle' : pkg.featured ? 'flash_on' : 'arrow_back'}
                </span>
              </button>
            </article>
          );
        })}
      </section>

      {/* Bottom 2-Column Info: Activation Flow + Guarantees */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* How It Works (3 Steps) */}
        <section className="flex flex-col p-5 rounded-2xl bg-surface-container gap-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[22px]">
                rocket_launch
              </span>
              <h2 className="text-lg font-bold text-on-surface">خطوات التفعيل السريع</h2>
            </div>
            <span className="text-xs font-bold text-tertiary-fixed">آلي 100%</span>
          </div>

          <div className="flex flex-col gap-4 relative">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-sm font-bold shrink-0">
                1
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <h3 className="text-sm font-bold text-on-surface">اختر باقتك وادفع بأمان</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  دفع مشفر وسهل عبر بطاقات مدى، Apple Pay، STC Pay، وفيزا مع فاتورة فورية.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-sm font-bold shrink-0">
                2
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <h3 className="text-sm font-bold text-on-surface">سماح بتثبيت بروفايل الربط</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  تنزيل ملف تعريف موثوق لقراءة UDID الخاص بجهازك وتوثيق اشتراكك فوراً.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-tertiary-container text-on-tertiary flex items-center justify-center text-sm font-bold shrink-0">
                3
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <h3 className="text-sm font-bold text-on-surface">انطلق وحمّل تطبيقاتك!</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  يتم توقيع المتجر وتثبيته مباشرة على الشاشة الرئيسية لتتمتع بجميع الإضافات.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Guarantees & Compatibility Check */}
        <div className="flex flex-col gap-4 justify-between">
          <section className="flex flex-col p-5 rounded-2xl bg-surface-container-low gap-3 shadow-md">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary-fixed text-[20px]">
                verified
              </span>
              <h3 className="text-base font-bold text-on-surface">ضمانات متجر بلس المعتمدة</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: 'workspace_premium',
                  title: 'تعويض آلي',
                  desc: 'تجديد فوري لأي شهادة تتعطل خلال فترة الضمان.',
                  color: 'text-primary',
                },
                {
                  icon: 'no_encryption',
                  title: 'بدون جلبريك',
                  desc: 'لا تؤثر على ضمان آبل الرسمي لجهازك.',
                  color: 'text-tertiary-fixed',
                },
                {
                  icon: 'headset_mic',
                  title: 'دعم مدار الساعة',
                  desc: 'فريق متخصص عبر الواتساب والتيليجرام.',
                  color: 'text-secondary',
                },
                {
                  icon: 'currency_exchange',
                  title: 'استرجاع مضمون',
                  desc: 'ضمان استرجاع المبلغ كاملاً عند تعذر التفعيل.',
                  color: 'text-primary-container',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col p-3 rounded-xl bg-surface-container gap-1"
                >
                  <div className={`flex items-center gap-1.5 ${item.color}`}>
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                    <span className="text-xs font-bold">{item.title}</span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex items-center justify-between p-4 rounded-2xl bg-surface-container gap-3 shadow-md">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">phone_iphone</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs md:text-sm font-bold text-on-surface truncate">
                  هل تحتاج فحص توافق جهازك أولاً؟
                </span>
                <span className="text-[11px] text-on-surface-variant truncate">
                  يدعم كافة أجهزة iPhone و iPad من iOS 14 حتى iOS 18
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onCheckCompatibility}
              className="px-4 py-2 rounded-full bg-surface-container-high text-primary text-xs font-bold shrink-0 hover:bg-surface-bright transition-colors min-h-[40px]"
            >
              فحص
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
