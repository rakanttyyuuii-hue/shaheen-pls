import React, { useState } from 'react';
import { DeviceItem } from '../types';

interface DevicesAccountViewProps {
  devices: DeviceItem[];
  maxDevices: number;
  activePlanLabel: string;
  onAddDevice: (udid: string, name?: string) => void;
  onUnlinkDevice: (deviceId: string) => void;
  onOpenQrScanner: () => void;
  onCopyUdid: (udid: string) => void;
}

export const DevicesAccountView: React.FC<DevicesAccountViewProps> = ({
  devices,
  maxDevices,
  activePlanLabel,
  onAddDevice,
  onUnlinkDevice,
  onOpenQrScanner,
  onCopyUdid,
}) => {
  const [manualUdid, setManualUdid] = useState('');
  const [deviceName, setDeviceName] = useState('');

  const usagePercent = Math.min(100, Math.round((devices.length / maxDevices) * 100));
  const remaining = Math.max(0, maxDevices - devices.length);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualUdid.trim()) return;
    onAddDevice(manualUdid.trim(), deviceName.trim() || undefined);
    setManualUdid('');
    setDeviceName('');
  };

  return (
    <div className="flex flex-col w-full gap-6 pb-8">
      {/* Page Header */}
      <section className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-xl md:text-2xl font-bold text-primary">إدارة الأجهزة و UDID</h1>
          <span className="text-xs font-bold text-secondary">{activePlanLabel}</span>
        </div>
        <p className="text-xs md:text-sm text-on-surface-variant">
          إدارة الأجهزة المرتبطة باقتك، إضافة جهاز جديد تلقائياً، ومتابعة حد الأجهزة المتاح بكل
          سهولة.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Device Quota + Manual Registration */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Account Status Card */}
          <section className="relative overflow-hidden rounded-2xl bg-surface-container/85 backdrop-blur-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col gap-4 border border-outline-variant/15">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined material-symbols-filled text-[26px]">
                    devices
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">استهلاك الأجهزة</span>
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    {devices.length} من {maxDevices} أجهزة مرتبطة حالياً
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end tabular-nums">
                <span className="text-xl font-bold text-primary-container font-mono">
                  {usagePercent}%
                </span>
                <span className="text-[11px] text-tertiary-fixed">
                  {remaining > 0 ? `متبقي ${remaining} أجهزة` : 'الحد مكتمل'}
                </span>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-secondary-container to-primary-container rounded-full transition-all duration-300"
                style={{ width: `${usagePercent}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() =>
                onAddDevice(
                  `00008140-${Math.random().toString(16).slice(2, 10).toUpperCase()}`,
                  'iPhone 16 Pro'
                )
              }
              disabled={remaining === 0}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-primary-container to-secondary-container text-on-primary text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_20px_-2px_rgba(0,242,254,0.35)] active:scale-[0.98] transition-all disabled:opacity-50 min-h-[48px]"
            >
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              <span>إضافة الجهاز الحالي (تسجيل UDID)</span>
            </button>
          </section>

          {/* Manual UDID Registration */}
          <section className="rounded-2xl bg-surface-container/70 backdrop-blur-xl p-5 flex flex-col gap-4 border border-outline-variant/15">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary-container">
                  terminal
                </span>
                <h2 className="text-base font-bold text-on-surface">ربط UDID يدوياً</h2>
              </div>
              <button
                type="button"
                onClick={onOpenQrScanner}
                className="flex items-center gap-1 text-primary-container text-xs font-semibold hover:underline min-h-[36px]"
              >
                <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                <span>مسح QR Code</span>
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                placeholder="اسم الجهاز (اختياري، مثلاً: iPhone 16 Pro)"
                className="w-full h-11 bg-surface-container-lowest text-on-surface placeholder:text-outline text-xs px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-container/50"
              />
              <div className="relative flex items-center">
                <input
                  type="text"
                  dir="ltr"
                  value={manualUdid}
                  onChange={(e) => setManualUdid(e.target.value)}
                  placeholder="00008130-001C251C0238001C"
                  className="w-full h-12 bg-surface-container-lowest text-on-surface placeholder:text-outline text-xs font-mono px-4 pl-11 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-container/50 text-left"
                  required
                />
                <span className="absolute left-3.5 material-symbols-outlined text-outline text-[20px]">
                  fingerprint
                </span>
              </div>
              <button
                type="submit"
                disabled={remaining === 0}
                className="w-full py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary-container text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 min-h-[46px]"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>ربط الجهاز وتوثيق الشهادة</span>
              </button>
            </form>
          </section>
        </div>

        {/* Right Column: Active Devices List + Policy */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-lg font-bold text-on-surface tabular-nums">
              الأجهزة المسجلة ({devices.length}/{maxDevices})
            </h2>
            <span className="text-xs text-on-surface-variant">تحديث تلقائي</span>
          </div>

          <div className="flex flex-col gap-3">
            {devices.map((device) => (
              <article
                key={device.id}
                className="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-4 flex flex-col gap-3 shadow-md border border-outline-variant/15"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 ${
                        device.isCurrent ? 'text-primary-container' : 'text-secondary'
                      }`}
                    >
                      <span className="material-symbols-outlined material-symbols-filled text-[24px]">
                        {device.deviceType === 'ipad' ? 'tablet_mac' : 'phone_iphone'}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-bold text-on-surface truncate">
                          {device.name}
                        </span>
                        {device.isCurrent && (
                          <span className="text-[11px] font-semibold text-tertiary-fixed">
                            الجهاز الحالي
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-on-surface-variant">
                        {device.osVersion} · {device.linkedSince}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-surface-container-lowest/70 px-3 py-2.5 rounded-xl gap-2">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] text-outline">UDID المعرّف الفريد</span>
                    <span
                      dir="ltr"
                      className="text-xs font-mono text-primary-container tracking-wider select-all truncate text-left tabular-nums"
                    >
                      {device.udid}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopyUdid(device.udid)}
                    aria-label="نسخ UDID"
                    className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-on-surface-variant hover:text-primary-container transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]">content_copy</span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="inline-flex items-center gap-1.5 text-tertiary-fixed text-xs font-semibold">
                    <span className="material-symbols-outlined text-[15px]">verified</span>
                    <span>{device.isCurrent ? 'نشط وموثوق بالكامل' : 'نشط'}</span>
                  </div>
                  {!device.isCurrent && (
                    <button
                      type="button"
                      onClick={() => onUnlinkDevice(device.id)}
                      className="text-error text-xs font-semibold hover:underline flex items-center gap-1 min-h-[36px]"
                    >
                      <span className="material-symbols-outlined text-[16px]">link_off</span>
                      <span>إلغاء الربط</span>
                    </button>
                  )}
                </div>
              </article>
            ))}

            {remaining > 0 && (
              <div className="rounded-2xl border border-dashed border-outline/40 bg-surface-container/30 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high/50 flex items-center justify-center text-outline shrink-0">
                    <span className="material-symbols-outlined text-[24px]">devices_other</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-on-surface-variant">
                      جهاز ثانوي متاح
                    </span>
                    <span className="text-xs text-outline">جاهز للربط الفوري عند الحاجة</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onAddDevice(
                      `00008120-${Math.random().toString(16).slice(2, 10).toUpperCase()}`,
                      'iPad Air M2'
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary-container text-xs font-bold transition-colors shrink-0 min-h-[40px]"
                >
                  إضافة جهاز
                </button>
              </div>
            )}
          </div>

          {/* Policies Card */}
          <section className="rounded-2xl bg-secondary-container/10 p-4 flex flex-col gap-2 border border-secondary-container/25">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                info
              </span>
              <h3 className="text-sm font-bold">سياسة تغيير وإدارة الأجهزة</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              وفقاً لسياسة باقات المطورين المعتمدة، يمكنك استبدال أو إعادة تعيين الأجهزة بعد انتهاء
              مدة الباقة الحالية، أو استبدال جهاز واحد كل 30 يوماً. يرجى التأكد من UDID قبل التوثيق
              لتجنب استهلاك حد الأجهزة المتاح.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
