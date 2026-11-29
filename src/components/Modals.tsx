import React, { useState } from 'react';
import { AppIcon } from './AppIcon';
import { AppScreenshot, DeveloperNotice, SubscriptionPackage } from '../types';

interface CheckoutModalProps {
  pkg: SubscriptionPackage | null;
  onClose: () => void;
  onConfirmPayment: (pkg: SubscriptionPackage, method: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  pkg,
  onClose,
  onConfirmPayment,
}) => {
  const [method, setMethod] = useState('Apple Pay');

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-surface-container rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-outline-variant/20 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-surface-container-highest rounded-full mx-auto sm:hidden" />
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">تأكيد الاشتراك والتفعيل الفوري</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-high flex items-center justify-between">
          <div>
            <span className="text-sm font-bold text-primary block">{pkg.name}</span>
            <span className="text-xs text-on-surface-variant">{pkg.subtitle}</span>
          </div>
          <div className="text-left tabular-nums shrink-0">
            <span className="text-xl font-black text-primary-container">{pkg.priceSAR}</span>
            <span className="text-xs text-on-surface-variant block">ر.س / سنة</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-on-surface-variant">اختر وسيلة الدفع:</span>
          <div className="grid grid-cols-3 gap-2">
            {['Apple Pay', 'مدى', 'STC Pay'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all min-h-[44px] ${
                  method === m
                    ? 'bg-primary-container/15 border-primary-container text-primary-container'
                    : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onConfirmPayment(pkg, method)}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-primary-container to-secondary-container text-on-primary text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(0,242,254,0.35)] min-h-[48px]"
        >
          <span className="material-symbols-outlined text-[20px]">flash_on</span>
          <span>تفعيل الاشتراك عبر {method}</span>
        </button>
      </div>
    </div>
  );
};

interface CustomRequestModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitRequest: (appName: string, notes: string) => void;
}

export const CustomRequestModal: React.FC<CustomRequestModalProps> = ({
  open,
  onClose,
  onSubmitRequest,
}) => {
  const [appName, setAppName] = useState('');
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName.trim()) return;
    onSubmitRequest(appName.trim(), notes.trim());
    setAppName('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full sm:max-w-md bg-surface-container rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-outline-variant/20 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">طلب تطبيق بلس أو IPA مخصص</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <input
          type="text"
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          placeholder="اسم التطبيق أو اللعبة (مثال: Spotify++ أو LumaFusion)"
          className="w-full h-12 px-4 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none focus:ring-1 focus:ring-primary-container"
          required
        />
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="الميزات أو الإصدار المطلوب (اختياري)..."
          rows={3}
          className="w-full p-3.5 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none focus:ring-1 focus:ring-primary-container resize-none"
        />
        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-primary-container text-on-primary text-sm font-bold"
        >
          إرسال الطلب لفريق المطورين
        </button>
      </form>
    </div>
  );
};

interface NotificationsModalProps {
  open: boolean;
  notices: DeveloperNotice[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  open,
  notices,
  onClose,
  onMarkAllRead,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-surface-container rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-outline-variant/20 flex flex-col gap-4 max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">التنبيهات وتحديثات الشهادات</h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs text-primary-container font-semibold hover:underline"
            >
              تحديد كمقروء
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 overflow-y-auto no-scrollbar">
          {notices.map((n) => (
            <div
              key={n.id}
              className={`p-3.5 rounded-xl flex items-start gap-3 ${
                n.unread
                  ? 'bg-surface-container-high border border-primary-container/25'
                  : 'bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0">
                {n.icon}
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-on-surface">{n.title}</span>
                  <span className="text-[10px] text-on-surface-variant shrink-0">
                    {n.timeAgo}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {n.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface ScreenshotModalProps {
  screenshot: AppScreenshot | null;
  onClose: () => void;
}

export const ScreenshotModal: React.FC<ScreenshotModalProps> = ({ screenshot, onClose }) => {
  if (!screenshot) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-sm w-full flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق المعاينة"
          className="self-end w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
        <div className="w-full aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-surface-container">
          <AppIcon
            src={screenshot.imageUrl}
            alt={screenshot.title}
            fallbackSymbol="smartphone"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-sm font-bold text-on-surface">{screenshot.title}</span>
      </div>
    </div>
  );
};

interface EntitlementsModalProps {
  data: { bundleId: string; content: string } | null;
  onClose: () => void;
}

export const EntitlementsModal: React.FC<EntitlementsModalProps> = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface-container rounded-2xl p-5 shadow-2xl border border-outline-variant/25 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-on-surface">
            ملف الصلاحيات الكامل (Entitlements.plist)
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
        <pre
          dir="ltr"
          className="p-4 rounded-xl bg-surface-container-lowest font-mono text-xs text-tertiary-fixed overflow-x-auto text-left leading-relaxed"
        >
          {`<?xml version="1.0" encoding="UTF-8"?>\n<plist version="1.0">\n<dict>\n${data.content}\n</dict>\n</plist>`}
        </pre>
      </div>
    </div>
  );
};

interface QrModalProps {
  open: boolean;
  onClose: () => void;
  onDetectedUdid: (udid: string) => void;
}

export const QrScannerModal: React.FC<QrModalProps> = ({ open, onClose, onDetectedUdid }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-surface-container rounded-3xl p-5 shadow-2xl border border-outline-variant/25 flex flex-col items-center gap-4 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between">
          <h3 className="text-base font-bold text-on-surface">مسح رمز UDID عبر QR</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="w-48 h-48 rounded-2xl bg-surface-container-lowest border-2 border-dashed border-primary-container/60 flex flex-col items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[54px] text-primary-container">
            qr_code_2
          </span>
          <span className="text-xs text-on-surface-variant">وجه الكاميرا نحو رمز ملف التعريف</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onDetectedUdid(`00008140-${Math.random().toString(16).slice(2, 10).toUpperCase()}`);
            onClose();
          }}
          className="w-full py-3 rounded-xl bg-primary-container text-on-primary text-xs font-bold"
        >
          محاكاة قراءة UDID الآن
        </button>
      </div>
    </div>
  );
};
