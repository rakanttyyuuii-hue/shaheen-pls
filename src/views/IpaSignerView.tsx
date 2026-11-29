import React, { useEffect, useRef, useState } from 'react';
import { AppItem, CertificateInfo } from '../types';

interface IpaSignerViewProps {
  certificate: CertificateInfo;
  preselectedApp?: AppItem | null;
  onSwitchCertificate: () => void;
  onOpenEntitlements: (bundleId: string, entitlements: string) => void;
  onNotify: (msg: string, icon?: string) => void;
}

export const IpaSignerView: React.FC<IpaSignerViewProps> = ({
  certificate,
  preselectedApp,
  onSwitchCertificate,
  onOpenEntitlements,
  onNotify,
}) => {
  const [selectedFile, setSelectedFile] = useState<{ name: string; meta: string } | null>(
    preselectedApp
      ? {
          name: preselectedApp.ipaFilename,
          meta: `${preselectedApp.sizeLabel} · الإصدار ${preselectedApp.version}`,
        }
      : null
  );
  const [modifyBundleId, setModifyBundleId] = useState(true);
  const [bundleId, setBundleId] = useState(
    preselectedApp ? `${preselectedApp.bundleId}.plus` : 'com.instagram.plus.v2'
  );
  const [customAppName, setCustomAppName] = useState(
    preselectedApp ? `${preselectedApp.arabicName}` : 'Instagram VIP'
  );
  const [injectDylib, setInjectDylib] = useState(true);
  const [iconPreset, setIconPreset] = useState('الافتراضية');

  const [signingProgress, setSigningProgress] = useState<number | null>(null);
  const [signingComplete, setSigningComplete] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  const entitlementsSnippet = `<key>get-task-allow</key><true/>
<key>application-identifier</key><string>TEAMID.${bundleId}</string>
<key>com.apple.developer.team-identifier</key><string>8A9X4VIP21</string>
<key>aps-environment</key><string>production</string>`;

  const handleSelectDemoOrFile = (file?: File) => {
    if (file) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      setSelectedFile({
        name: file.name,
        meta: `${sizeMB} MB · جاهز للفحص`,
      });
    } else {
      setSelectedFile({
        name: 'Instagram_v312.0_Mod.ipa',
        meta: '142.5 MB · الإصدار 312.0',
      });
    }
    setSigningProgress(null);
    setSigningComplete(false);
  };

  const handleStartSigning = () => {
    if (!selectedFile) {
      handleSelectDemoOrFile();
    }
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    setSigningComplete(false);
    setSigningProgress(0);

    let current = 0;
    intervalRef.current = window.setInterval(() => {
      current += 5;
      if (current >= 100) {
        setSigningProgress(100);
        setSigningComplete(true);
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        onNotify('تم توقيع ملف الـ IPA بنجاح وجاهز للتثبيت عبر OTA!', 'check_circle');
      } else {
        setSigningProgress(current);
      }
    }, 90);
  };

  const cycleIconPreset = () => {
    const presets = ['الافتراضية', 'أيقونة داكنة VIP', 'أيقونة نيون بلس', 'أيقونة ذهبية'];
    const next = presets[(presets.indexOf(iconPreset) + 1) % presets.length];
    setIconPreset(next);
    onNotify(`تم تحديد مظهر الأيقونة: ${next}`, 'palette');
  };

  return (
    <div className="flex flex-col w-full gap-6 pb-10 max-w-4xl mx-auto">
      {/* Header / Title Section */}
      <section className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined material-symbols-filled text-primary text-[28px]">
            developer_mode
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-primary">
            فحص وتوقيع ملفات IPA المتقدمة
          </h2>
        </div>
        <p className="text-xs md:text-sm text-on-surface-variant">
          فحص محتويات ملفات IPA، تعديل معرف التطبيق (Bundle ID)، حقن الإضافات، والتوقيع الفوري
          بالشهادة الخاصة.
        </p>
      </section>

      {/* Active Certificate Status Banner */}
      <section className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low shadow-[0_4px_20px_-2px_rgba(0,255,163,0.12)] border border-outline-variant/15 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-tertiary-container/15 flex items-center justify-center text-tertiary-fixed shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-[24px]">
              verified_user
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm md:text-base font-bold text-on-surface truncate">
              {certificate.name}
            </span>
            <span className="text-xs text-on-surface-variant truncate tabular-nums">
              تنتهي في: {certificate.expiresAt} (صالحة للتوقيع الفوري)
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onSwitchCertificate}
          className="px-4 py-2 rounded-full bg-surface-container-high text-primary text-xs font-bold hover:bg-surface-bright transition-colors shrink-0 min-h-[40px]"
        >
          تبديل
        </button>
      </section>

      {/* Upload / Drag & Drop Zone */}
      <section className="flex flex-col gap-3">
        <label className="flex flex-col items-center justify-center p-6 md:p-8 rounded-2xl bg-surface-container-low border-2 border-dashed border-outline-variant/40 hover:border-primary-container transition-all cursor-pointer group text-center">
          <div className="w-16 h-16 rounded-full bg-primary-container/15 flex items-center justify-center text-primary-container mb-3 shadow-[0_0_16px_rgba(0,242,254,0.25)]">
            <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
          </div>
          <span className="text-base font-bold text-on-surface mb-1">
            اسحب ملف الـ IPA هنا أو اضغط للاختيار
          </span>
          <span className="text-xs text-on-surface-variant mb-4">
            يدعم ملفات .ipa حتى حجم 4 جيجابايت مع الفحص التلقائي
          </span>
          <div className="flex items-center gap-2 text-[11px] font-mono text-on-surface-variant">
            <span>ARM64</span>
            <span aria-hidden="true">·</span>
            <span>iOS 14.0+</span>
            <span aria-hidden="true">·</span>
            <span>Decrypted</span>
          </div>
          <input
            type="file"
            accept=".ipa"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleSelectDemoOrFile(file);
            }}
          />
        </label>

        <div className="flex items-center justify-between gap-3">
          {!selectedFile ? (
            <button
              type="button"
              onClick={() => handleSelectDemoOrFile()}
              className="text-xs text-primary-container hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">package_2</span>
              <span>تجربة سريعة بملف نموذج (Instagram_v312.0_Mod.ipa)</span>
            </button>
          ) : (
            <div className="w-full p-3.5 rounded-xl bg-surface-container flex items-center justify-between gap-3 border border-primary-container/25">
              <div className="flex items-center gap-3 min-w-0">
                <span className="material-symbols-outlined text-primary-container text-[24px] shrink-0">
                  package_2
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs md:text-sm font-mono font-semibold text-on-surface truncate">
                    {selectedFile.name}
                  </span>
                  <span className="text-xs text-on-surface-variant">{selectedFile.meta}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setSigningProgress(null);
                  setSigningComplete(false);
                }}
                aria-label="إزالة الملف"
                className="w-9 h-9 rounded-full flex items-center justify-center text-error hover:bg-error-container/25 transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* IPA Inspection Configuration Grid */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-on-surface">إعدادات الفحص والتعديل</h3>
          <span className="text-xs font-semibold text-primary-container">خيارات متقدمة</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Tool 1: Bundle Identifier */}
          <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  fingerprint
                </span>
                <span className="text-xs md:text-sm font-bold text-on-surface">
                  تعديل معرف الحزمة (Bundle ID)
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={modifyBundleId}
                onClick={() => setModifyBundleId((p) => !p)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                  modifyBundleId
                    ? 'bg-secondary-container justify-start'
                    : 'bg-surface-container-highest justify-end'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow transition-transform" />
              </button>
            </div>
            <input
              type="text"
              dir="ltr"
              disabled={!modifyBundleId}
              value={bundleId}
              onChange={(e) => setBundleId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container text-on-surface font-mono text-xs outline-none focus:ring-1 focus:ring-secondary disabled:opacity-50"
            />
            <span className="text-[11px] text-on-surface-variant">
              يساعد في تثبيت النسخة المعدلة بجانب النسخة الرسمية دون تعارض.
            </span>
          </div>

          {/* Tool 2: App Name & Icon */}
          <div className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">palette</span>
              <span className="text-xs md:text-sm font-bold text-on-surface">
                تخصيص اسم التطبيق والأيقونة
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={customAppName}
                onChange={(e) => setCustomAppName(e.target.value)}
                placeholder="اسم التطبيق الجديد"
                className="w-full px-3 py-2.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold outline-none focus:ring-1 focus:ring-secondary"
              />
              <button
                type="button"
                onClick={cycleIconPreset}
                className="px-3 py-2.5 rounded-lg bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">image</span>
                <span className="truncate">{iconPreset}</span>
              </button>
            </div>
            <span className="text-[11px] text-on-surface-variant">
              تغيير الاسم الظاهر على الشاشة الرئيسية للآيفون.
            </span>
          </div>

          {/* Tool 3: Dylib Injection */}
          <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="material-symbols-outlined text-tertiary-fixed text-[20px] shrink-0">
                extension
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-xs md:text-sm font-bold text-on-surface">
                  حقن إضافات الـ Dylib والأدوات
                </span>
                <span className="text-[11px] text-on-surface-variant truncate">
                  تفعيل أدوات الحقن التلقائي (Rocket, Lynx, etc.)
                </span>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={injectDylib}
              onClick={() => setInjectDylib((p) => !p)}
              className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${
                injectDylib
                  ? 'bg-tertiary-container justify-start'
                  : 'bg-surface-container-highest justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow transition-transform" />
            </button>
          </div>

          {/* Tool 4: Entitlements Viewer */}
          <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  code
                </span>
                <span className="text-xs md:text-sm font-bold text-on-surface">
                  صلاحيات الـ Entitlements
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenEntitlements(bundleId, entitlementsSnippet)}
                className="text-primary-container text-xs font-semibold hover:underline"
              >
                عرض الملف الكامل
              </button>
            </div>
            <pre
              dir="ltr"
              className="p-2.5 rounded-lg bg-surface-container-lowest font-mono text-[10px] text-tertiary-fixed overflow-x-auto text-left leading-relaxed"
            >
              {`<key>get-task-allow</key><true/>\n<key>application-identifier</key><string>TEAMID.${bundleId}</string>`}
            </pre>
          </div>
        </div>
      </section>

      {/* Action & Progress Console */}
      <section className="flex flex-col gap-3">
        <button
          type="button"
          onClick={handleStartSigning}
          disabled={signingProgress !== null && !signingComplete}
          className="w-full h-14 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#8A2BE2] text-on-primary text-sm md:text-base font-bold shadow-[0_4px_20px_-2px_rgba(0,242,254,0.45)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-[22px]">bolt</span>
          <span>بدء عملية الفحص والتوقيع</span>
        </button>

        {signingProgress !== null && (
          <div className="p-4 rounded-2xl bg-surface-container-low flex flex-col gap-3 border border-outline-variant/20">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm font-bold text-on-surface flex items-center gap-2">
                <span
                  className={`material-symbols-outlined text-[18px] text-primary-container ${
                    !signingComplete ? 'animate-spin' : ''
                  }`}
                >
                  {signingComplete ? 'task_alt' : 'sync'}
                </span>
                <span>
                  {signingComplete ? 'اكتملت عملية التوقيع' : 'جاري تنفيذ العملية...'}
                </span>
              </span>
              <span className="text-sm font-mono font-bold text-primary-container tabular-nums">
                {signingProgress}%
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-container to-secondary-container transition-all duration-150"
                style={{ width: `${signingProgress}%` }}
              />
            </div>

            <div className="flex flex-col gap-2 text-xs text-on-surface-variant">
              {[
                { threshold: 25, text: '1. فك ضغط ملف الـ IPA وقراءة البنية التحتية' },
                { threshold: 50, text: '2. فحص وتعديل الـ Entitlements ومعرف الحزمة' },
                { threshold: 75, text: '3. حقن شهادة Enterprise VIP وتوقيع الملفات الفرعية' },
                { threshold: 100, text: '4. إعادة ضغط الحزمة بالصيغة النهائية وتوليد رابط التثبيت' },
              ].map((step) => {
                const done = signingProgress >= step.threshold;
                return (
                  <div key={step.threshold} className="flex items-center gap-2">
                    <span
                      className={`material-symbols-outlined text-[16px] ${
                        done ? 'text-tertiary-fixed' : 'text-outline'
                      }`}
                    >
                      {done ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <span className={done ? 'text-on-surface font-medium' : ''}>{step.text}</span>
                  </div>
                );
              })}
            </div>

            {signingComplete && (
              <div className="flex flex-col gap-2.5 pt-2">
                <div className="p-3 rounded-xl bg-tertiary-container/15 text-tertiary-fixed flex items-center gap-2 text-xs font-bold">
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>
                    تم توقيع {customAppName || selectedFile?.name} بنجاح وجاهز للتثبيت الفوري!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNotify(
                      `تم إرسال رابط التثبيت المباشر لـ ${customAppName} إلى شاشة جهازك`,
                      'install_mobile'
                    )
                  }
                  className="w-full h-12 rounded-xl bg-tertiary-container text-on-tertiary text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(0,255,163,0.3)] hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[20px]">install_mobile</span>
                  <span>تثبيت عبر الـ OTA الآن</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
