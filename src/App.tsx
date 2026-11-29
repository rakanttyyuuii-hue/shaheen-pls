import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import {
  CheckoutModal,
  CustomRequestModal,
  EntitlementsModal,
  NotificationsModal,
  QrScannerModal,
  ScreenshotModal,
} from './components/Modals';
import { Toast } from './components/Toast';
import {
  APPS_CATALOG,
  INITIAL_CERTIFICATE,
  INITIAL_DEVICES,
  INITIAL_NOTICES,
  SUBSCRIPTION_PACKAGES,
} from './data/storeData';
import {
  AppItem,
  AppScreenshot,
  CertificateInfo,
  DeveloperNotice,
  DeviceItem,
  SubscriptionPackage,
  TabRoute,
} from './types';
import { AppDetailsView } from './views/AppDetailsView';
import { AppsLibraryView } from './views/AppsLibraryView';
import { CertificatesView } from './views/CertificatesView';
import { DevicesAccountView } from './views/DevicesAccountView';
import { IpaSignerView } from './views/IpaSignerView';
import { PackagesView } from './views/PackagesView';
import { SearchDiscoveryView } from './views/SearchDiscoveryView';
import { StoreCatalogView } from './views/StoreCatalogView';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<TabRoute>('store-catalog');
  const [previousRoute, setPreviousRoute] = useState<TabRoute>('store-catalog');

  const [apps, setApps] = useState<AppItem[]>(() =>
    loadStorage('plus_store_apps_v1', APPS_CATALOG)
  );
  const [selectedAppId, setSelectedAppId] = useState<string>(APPS_CATALOG[0].id);
  const [ipaSignerApp, setIpaSignerApp] = useState<AppItem | null>(null);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadStorage('plus_store_bookmarks_v1', ['snapchat-falcon'])
  );
  const [certificate, setCertificate] = useState<CertificateInfo>(() =>
    loadStorage('plus_store_certificate_v1', INITIAL_CERTIFICATE)
  );
  const [devices, setDevices] = useState<DeviceItem[]>(() =>
    loadStorage('plus_store_devices_v1', INITIAL_DEVICES)
  );
  const [activePlanId, setActivePlanId] = useState<string>(() =>
    loadStorage('plus_store_plan_v1', 'vip-gold')
  );
  const [notices, setNotices] = useState<DeveloperNotice[]>(() =>
    loadStorage('plus_store_notices_v1', INITIAL_NOTICES)
  );

  const [installingIds, setInstallingIds] = useState<Record<string, 'signing' | 'done'>>({});
  const [isCheckingCert, setIsCheckingCert] = useState(false);
  const [certVerifiedRecently, setCertVerifiedRecently] = useState(false);

  // Modals state
  const [checkoutPkg, setCheckoutPkg] = useState<SubscriptionPackage | null>(null);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [previewScreenshot, setPreviewScreenshot] = useState<AppScreenshot | null>(null);
  const [entitlementsData, setEntitlementsData] = useState<{
    bundleId: string;
    content: string;
  } | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{ visible: boolean; message: string; icon: string }>({
    visible: false,
    message: '',
    icon: 'info',
  });
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string, icon = 'info') => {
    setToast({ visible: true, message, icon });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  // Persist user data cleanly
  useEffect(() => {
    try {
      localStorage.setItem('plus_store_apps_v1', JSON.stringify(apps));
      localStorage.setItem('plus_store_bookmarks_v1', JSON.stringify(bookmarkedIds));
      localStorage.setItem('plus_store_certificate_v1', JSON.stringify(certificate));
      localStorage.setItem('plus_store_devices_v1', JSON.stringify(devices));
      localStorage.setItem('plus_store_plan_v1', JSON.stringify(activePlanId));
      localStorage.setItem('plus_store_notices_v1', JSON.stringify(notices));
    } catch {
      // Ignore storage quota issues
    }
  }, [apps, bookmarkedIds, certificate, devices, activePlanId, notices]);

  const navigateTo = useCallback(
    (route: TabRoute) => {
      if (route !== 'app-details' && route !== 'ipa-signer') {
        setPreviousRoute(route);
      } else if (activeRoute !== 'app-details' && activeRoute !== 'ipa-signer') {
        setPreviousRoute(activeRoute);
      }
      setActiveRoute(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeRoute]
  );

  const handleBack = useCallback(() => {
    setActiveRoute(previousRoute || 'store-catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [previousRoute]);

  const handleSelectApp = useCallback(
    (app: AppItem) => {
      setSelectedAppId(app.id);
      navigateTo('app-details');
    },
    [navigateTo]
  );

  const handleOpenIpaSigner = useCallback(
    (app?: AppItem) => {
      setIpaSignerApp(app || null);
      navigateTo('ipa-signer');
    },
    [navigateTo]
  );

  const handleInstallApp = useCallback(
    (app: AppItem, cloneIndex = 1) => {
      setInstallingIds((prev) => ({ ...prev, [app.id]: 'signing' }));
      const suffix = cloneIndex > 1 ? ` (نسخة ${cloneIndex})` : '';
      showToast(`يتم توقيع الشهادة وتجهيز ${app.arabicName}${suffix}...`, 'hourglass_top');

      window.setTimeout(() => {
        setInstallingIds((prev) => ({ ...prev, [app.id]: 'done' }));
        showToast(
          `تم إرسال أمر التثبيت لـ ${app.arabicName}${suffix}! وافق على التنزيل من الشاشة الرئيسية.`,
          'check_circle'
        );

        window.setTimeout(() => {
          setInstallingIds((prev) => {
            const copy = { ...prev };
            delete copy[app.id];
            return copy;
          });
        }, 3500);
      }, 1200);
    },
    [showToast]
  );

  const handleToggleBookmark = useCallback(
    (appId: string) => {
      setBookmarkedIds((prev) => {
        const exists = prev.includes(appId);
        const next = exists ? prev.filter((id) => id !== appId) : [...prev, appId];
        showToast(exists ? 'تمت الإزالة من المفضلة' : 'تم حفظ التطبيق في المفضلة', 'bookmark');
        return next;
      });
    },
    [showToast]
  );

  const handleCheckCertificate = useCallback(() => {
    setIsCheckingCert(true);
    setCertificate((prev) => ({ ...prev, status: 'verifying' }));
    window.setTimeout(() => {
      setIsCheckingCert(false);
      setCertVerifiedRecently(true);
      setCertificate((prev) => ({ ...prev, status: 'active' }));
      showToast('تم التحقق: الشهادة مطابقة لجهازك وسليمة 100% بدون حظر!', 'verified');
      window.setTimeout(() => setCertVerifiedRecently(false), 4000);
    }, 1100);
  }, [showToast]);

  const handleSaveCertificate = useCallback(
    (data: { p12FileName?: string; provisionFileName?: string; password: string }) => {
      setCertificate((prev) => ({
        ...prev,
        name: data.p12FileName ? `شهادة مخصصة (${data.p12FileName})` : prev.name,
        p12FileName: data.p12FileName,
        provisionFileName: data.provisionFileName,
        remainingDays: 365,
        status: 'active',
      }));
      showToast('تم حفظ وتطبيق الشهادة بنجاح على جميع التطبيقات!', 'verified_user');
    },
    [showToast]
  );

  const handleCopyUdid = useCallback(
    async (udid: string) => {
      try {
        await navigator.clipboard.writeText(udid);
      } catch {
        // Fallback if clipboard blocked
      }
      showToast('تم نسخ معرف الجهاز (UDID) إلى الحافظة', 'content_copy');
    },
    [showToast]
  );

  const handleAddDevice = useCallback(
    (udid: string, name?: string) => {
      if (devices.length >= 5) {
        showToast('لقد وصلت للحد الأقصى للأجهزة المتاحة في باقتك', 'warning');
        return;
      }
      const newDevice: DeviceItem = {
        id: `dev-${Date.now()}`,
        name: name || 'iPhone 15 Pro',
        osVersion: 'iOS 18.2',
        linkedSince: 'تم الربط الآن',
        udid,
        isCurrent: false,
        deviceType: name?.toLowerCase().includes('ipad') ? 'ipad' : 'iphone',
        status: 'active',
      };
      setDevices((prev) => [...prev, newDevice]);
      showToast(`تم توثيق وربط الجهاز ${newDevice.name} بنجاح!`, 'verified');
    },
    [devices.length, showToast]
  );

  const handleUnlinkDevice = useCallback(
    (deviceId: string) => {
      setDevices((prev) => prev.filter((d) => d.id !== deviceId));
      showToast('تم إلغاء ربط الجهاز وتحرير المقعد بنجاح', 'link_off');
    },
    [showToast]
  );

  const handleConfirmPayment = useCallback(
    (pkg: SubscriptionPackage, method: string) => {
      setActivePlanId(pkg.id);
      setCheckoutPkg(null);
      showToast(`تم تفعيل ${pkg.name} بنجاح عبر ${method}!`, 'workspace_premium');
    },
    [showToast]
  );

  const handleRedeemVoucher = useCallback(
    (code: string) => {
      setActivePlanId('vip-gold');
      showToast(`تم تفعيل القسيمة ${code} بنجاح! اشتراكك VIP الذهبي نشط لمدة سنة.`, 'verified');
    },
    [showToast]
  );

  const handleAddReview = useCallback(
    (appId: string, author: string, comment: string) => {
      setApps((prev) =>
        prev.map((a) =>
          a.id === appId
            ? {
                ...a,
                reviews: [
                  {
                    id: `rev-${Date.now()}`,
                    author,
                    initial: author.charAt(0),
                    memberSince: 'مشترك VIP موثق',
                    rating: 5,
                    comment,
                    avatarColor: 'cyan',
                  },
                  ...a.reviews,
                ],
              }
            : a
        )
      );
      showToast('شكراً لك! تم نشر تقييمك بنجاح.', 'star');
    },
    [showToast]
  );

  const selectedApp = apps.find((a) => a.id === selectedAppId) || apps[0];
  const activePlanLabel =
    activePlanId === 'platinum-pro'
      ? 'Platinum Pro'
      : activePlanId === 'standard'
      ? 'Standard'
      : 'VIP';

  const unreadNoticesCount = notices.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col relative overflow-x-hidden">
      {/* Ambient Glow Elements */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 w-80 h-48 bg-primary-container/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed top-96 -right-24 w-64 h-64 bg-secondary-container/15 rounded-full blur-[110px] pointer-events-none z-0" />

      <Header
        activeRoute={activeRoute}
        stackTitle={
          activeRoute === 'app-details'
            ? selectedApp.arabicName
            : activeRoute === 'ipa-signer'
            ? 'أداة فحص وتوقيع IPA'
            : undefined
        }
        onNavigate={navigateTo}
        onBack={handleBack}
        unreadCount={unreadNoticesCount}
        onOpenNotifications={() => setNotificationsOpen(true)}
        activePlanName={activePlanLabel}
        certStatus={certificate.status}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-20 md:pt-24 pb-24 md:pb-12 relative z-10">
        {activeRoute === 'store-catalog' && (
          <StoreCatalogView
            apps={apps}
            certificate={certificate}
            notices={notices}
            installingIds={installingIds}
            onSelectApp={handleSelectApp}
            onInstallApp={(app) => handleInstallApp(app)}
            onOpenIpaSigner={handleOpenIpaSigner}
            onNavigate={navigateTo}
            onCheckCertificate={handleCheckCertificate}
            isCheckingCert={isCheckingCert}
            certVerifiedRecently={certVerifiedRecently}
          />
        )}

        {activeRoute === 'apps-library' && (
          <AppsLibraryView
            apps={apps}
            bookmarkedIds={bookmarkedIds}
            installingIds={installingIds}
            onToggleBookmark={handleToggleBookmark}
            onSelectApp={handleSelectApp}
            onInstallApp={(app) => handleInstallApp(app)}
            onOpenIpaSigner={handleOpenIpaSigner}
            onOpenRequestModal={() => setRequestModalOpen(true)}
          />
        )}

        {activeRoute === 'app-details' && (
          <AppDetailsView
            app={selectedApp}
            installingState={installingIds[selectedApp.id]}
            isBookmarked={bookmarkedIds.includes(selectedApp.id)}
            onToggleBookmark={handleToggleBookmark}
            onInstallApp={handleInstallApp}
            onOpenIpaSigner={handleOpenIpaSigner}
            onPreviewScreenshot={setPreviewScreenshot}
            onAddReview={handleAddReview}
          />
        )}

        {activeRoute === 'search-discovery' && (
          <SearchDiscoveryView
            apps={apps}
            installingIds={installingIds}
            onSelectApp={handleSelectApp}
            onInstallApp={(app) => handleInstallApp(app)}
            onOpenIpaSigner={handleOpenIpaSigner}
            onOpenRequestModal={() => setRequestModalOpen(true)}
          />
        )}

        {activeRoute === 'certificate-signing-management' && (
          <CertificatesView
            certificate={certificate}
            readyApps={apps.slice(0, 3)}
            installingIds={installingIds}
            onSaveCertificate={handleSaveCertificate}
            onCheckValidity={handleCheckCertificate}
            onOpenIpaSigner={handleOpenIpaSigner}
            onSignAndInstallApp={(app) => handleInstallApp(app)}
            onCopyUdid={handleCopyUdid}
          />
        )}

        {activeRoute === 'ipa-signer' && (
          <IpaSignerView
            certificate={certificate}
            preselectedApp={ipaSignerApp}
            onSwitchCertificate={() => navigateTo('certificate-signing-management')}
            onOpenEntitlements={(bundleId, content) => setEntitlementsData({ bundleId, content })}
            onNotify={showToast}
          />
        )}

        {activeRoute === 'subscription-packages' && (
          <PackagesView
            packages={SUBSCRIPTION_PACKAGES}
            activePlanId={activePlanId}
            onSelectPackage={setCheckoutPkg}
            onRedeemVoucher={handleRedeemVoucher}
            onCheckCompatibility={() =>
              showToast('جهازك متوافق بالكامل مع نظام التوقيع السحابي (iOS 14 - 18)!', 'verified')
            }
          />
        )}

        {activeRoute === 'my-account-activation' && (
          <DevicesAccountView
            devices={devices}
            maxDevices={5}
            activePlanLabel={`Enterprise ${activePlanLabel}`}
            onAddDevice={handleAddDevice}
            onUnlinkDevice={handleUnlinkDevice}
            onOpenQrScanner={() => setQrModalOpen(true)}
            onCopyUdid={handleCopyUdid}
          />
        )}
      </main>

      <BottomNav activeRoute={activeRoute} onNavigate={navigateTo} />

      <Toast visible={toast.visible} message={toast.message} icon={toast.icon} />

      <CheckoutModal
        pkg={checkoutPkg}
        onClose={() => setCheckoutPkg(null)}
        onConfirmPayment={handleConfirmPayment}
      />

      <CustomRequestModal
        open={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        onSubmitRequest={(appName) =>
          showToast(`تم استلام طلب إضافة (${appName}) وسيتوفر خلال 24 ساعة!`, 'check_circle')
        }
      />

      <NotificationsModal
        open={notificationsOpen}
        notices={notices}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={() => {
          setNotices((prev) => prev.map((n) => ({ ...n, unread: false })));
          showToast('تم تحديد جميع الإشعارات كمقروءة', 'done_all');
        }}
      />

      <ScreenshotModal
        screenshot={previewScreenshot}
        onClose={() => setPreviewScreenshot(null)}
      />

      <EntitlementsModal
        data={entitlementsData}
        onClose={() => setEntitlementsData(null)}
      />

      <QrScannerModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        onDetectedUdid={(udid) => handleAddDevice(udid, 'iPhone 15 (QR)')}
      />
    </div>
  );
}
