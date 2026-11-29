import React, { useState } from 'react';
import { AppIcon } from '../components/AppIcon';
import { AppItem, CertificateInfo } from '../types';

interface CertificatesViewProps {
  certificate: CertificateInfo;
  readyApps: AppItem[];
  installingIds: Record<string, 'signing' | 'done'>;
  onSaveCertificate: (data: {
    p12FileName?: string;
    provisionFileName?: string;
    password: string;
  }) => void;
  onCheckValidity: () => void;
  onOpenIpaSigner: (app?: AppItem) => void;
  onSignAndInstallApp: (app: AppItem) => void;
  onCopyUdid: (udid: string) => void;
}

export const CertificatesView: React.FC<CertificatesViewProps> = ({
  certificate,
  readyApps,
  installingIds,
  onSaveCertificate,
  onCheckValidity,
  onOpenIpaSigner,
  onSignAndInstallApp,
  onCopyUdid,
}) => {
  const [p12File, setP12File] = useState<string>(certificate.p12FileName || '');
  const [provisionFile, setProvisionFile] = useState<string>(certificate.provisionFileName || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col w-full gap-6 pb-8">
      {/* Top Header Intro */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-container shadow-[0_0_15px_rgba(0,242,254,0.22)] shrink-0">
            <span className="material-symbols-outlined text-[24px]">verified</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-on-surface">إدارة الشهادات والتوقيع</h1>
            <p className="text-xs text-on-surface-variant mt-0.5">
              تحكم كامل في شهادات التوقيع الذاتي وملفات التوزيع الخاصة بك
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-container/15 text-tertiary-fixed shadow-[0_0_12px_rgba(0,255,163,0.2)]">
          <span className="material-symbols-outlined text-[15px]">verified_user</span>
          <span className="text-xs font-bold">نشطة وموثوقة</span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Current Certificate Card + Ready Apps */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Current Certificate Card */}
          <section className="relative overflow-hidden rounded-2xl bg-surface-container-high p-5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] border border-outline-variant/15">
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined text-primary-container text-[22px] shrink-0">
                    workspace_premium
                  </span>
                  <span className="text-base font-bold text-on-surface truncate">
                    {certificate.name}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-primary-container shrink-0 tabular-nums">
                  متبقي {certificate.remainingDays} يوم
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-surface-container/70 p-3.5 rounded-xl">
                <div className="flex flex-col">
                  <span className="text-[11px] text-on-surface-variant">اسم المطور / الشركة</span>
                  <span className="text-xs md:text-sm font-semibold text-on-surface truncate mt-0.5">
                    {certificate.company}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-on-surface-variant">نوع الشهادة</span>
                  <span className="text-xs md:text-sm font-semibold text-tertiary-fixed mt-0.5">
                    {certificate.type}
                  </span>
                </div>
                <div className="flex flex-col col-span-2 pt-2 border-t border-outline-variant/15">
                  <span className="text-[11px] text-on-surface-variant">معرف الجهاز (UDID)</span>
                  <div className="flex items-center justify-between bg-surface-container-lowest px-3 py-2 rounded-lg mt-1.5 gap-2">
                    <span className="text-xs font-mono text-primary-container tracking-wider truncate tabular-nums">
                      {certificate.udid}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyUdid(certificate.udid)}
                      aria-label="نسخ معرف UDID"
                      className="text-on-surface-variant hover:text-primary-container transition-colors min-w-[32px] min-h-[32px] flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[17px]">content_copy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ready Apps for Instant Signing */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  bolt
                </span>
                <h2 className="text-base font-bold text-on-surface">
                  تطبيقات جاهزة للتوقيع الفوري
                </h2>
              </div>
              <span className="text-xs text-on-surface-variant">باستخدام شهادتك</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {readyApps.map((app) => {
                const state = installingIds[app.id];
                return (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/75 hover:bg-surface-container-high transition-colors gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md shrink-0">
                        <AppIcon
                          src={app.iconUrl}
                          alt={app.arabicName}
                          fallbackSymbol={app.fallbackSymbol}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-on-surface truncate">
                            {app.arabicName}
                          </span>
                          <span className="text-[11px] font-mono text-primary-container">
                            {app.version}
                          </span>
                        </div>
                        <span className="text-xs text-on-surface-variant truncate">
                          {app.highlights.slice(0, 2).join(' · ')}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSignAndInstallApp(app)}
                      disabled={state === 'signing'}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold shadow-[0_0_12px_rgba(0,242,254,0.25)] hover:scale-105 transition-transform flex items-center gap-1 shrink-0 min-h-[40px] ${
                        state === 'done'
                          ? 'bg-tertiary-container text-on-tertiary'
                          : 'bg-primary-container text-on-primary'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          state === 'signing' ? 'animate-spin' : ''
                        }`}
                      >
                        {state === 'signing' ? 'sync' : state === 'done' ? 'done' : 'download'}
                      </span>
                      <span>
                        {state === 'signing'
                          ? 'توقيع...'
                          : state === 'done'
                          ? 'تم التثبيت'
                          : 'توقيع وتثبيت'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Upload New Certificate + Action Controls */}
        <div className="lg:col-span-6 flex flex-col gap-4 rounded-2xl bg-surface-container/60 p-5 border border-outline-variant/15">
          <h2 className="text-base font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[20px]">
              upload_file
            </span>
            <span>رفع ملفات الشهادة الجديدة</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* .p12 file drop */}
            <label
              className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer group text-center min-h-[130px] ${
                p12File
                  ? 'border-primary-container bg-primary-container/10'
                  : 'bg-surface-container-high/80 border-outline-variant/40 hover:border-primary-container/50'
              }`}
            >
              <span className="material-symbols-outlined text-[30px] text-secondary mb-2 group-hover:scale-110 transition-transform">
                key
              </span>
              <span className="text-xs font-bold text-on-surface truncate max-w-full">
                {p12File || 'ملف الشهادة (.p12)'}
              </span>
              <span className="text-[11px] text-on-surface-variant mt-1">
                اسحب ملف المفتاح الخاص أو اضغط للاختيار
              </span>
              <input
                type="file"
                accept=".p12"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setP12File(f.name);
                }}
              />
            </label>

            {/* .mobileprovision file drop */}
            <label
              className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer group text-center min-h-[130px] ${
                provisionFile
                  ? 'border-tertiary-fixed bg-tertiary-container/10'
                  : 'bg-surface-container-high/80 border-outline-variant/40 hover:border-primary-container/50'
              }`}
            >
              <span className="material-symbols-outlined text-[30px] text-tertiary-fixed mb-2 group-hover:scale-110 transition-transform">
                verified_user
              </span>
              <span className="text-xs font-bold text-on-surface truncate max-w-full">
                {provisionFile || 'ملف التوزيع (.mobileprovision)'}
              </span>
              <span className="text-[11px] text-on-surface-variant mt-1">
                اسحب ملف البروفايل هنا أو اضغط للاختيار
              </span>
              <input
                type="file"
                accept=".mobileprovision"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setProvisionFile(f.name);
                }}
              />
            </label>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface">
              كلمة مرور الشهادة (Password)
            </label>
            <div className="relative flex items-center">
              <span className="absolute right-3.5 text-outline material-symbols-outlined text-[20px]">
                lock
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة مرور ملف p12 إن وجدت..."
                className="w-full h-12 pr-11 pl-11 rounded-xl bg-surface-container-high text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                className="absolute left-2 w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-col gap-2.5 pt-1">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onCheckValidity}
                className="flex items-center justify-center gap-2 h-12 rounded-xl bg-surface-container-high text-primary-container text-xs md:text-sm font-bold hover:bg-surface-bright transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">shield_question</span>
                <span>فحص الصلاحية</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSaveCertificate({
                    p12FileName: p12File || 'Enterprise_VIP_2025.p12',
                    provisionFileName: provisionFile || 'PlusStore_Enterprise.mobileprovision',
                    password,
                  })
                }
                className="flex items-center justify-center gap-2 h-12 rounded-xl bg-gradient-to-r from-primary-container to-secondary-container text-on-primary text-xs md:text-sm font-bold shadow-[0_4px_20px_rgba(0,242,254,0.3)] hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]">save</span>
                <span>حفظ وتطبيق</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenIpaSigner()}
              className="flex items-center justify-center gap-2 h-12 rounded-xl bg-tertiary-container/20 text-tertiary-fixed text-xs md:text-sm font-bold hover:bg-tertiary-container/30 transition-colors border border-tertiary-fixed/30"
            >
              <span className="material-symbols-outlined text-[20px]">signature</span>
              <span>توقيع ملفات IPA مخصصة من هاتفك</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
