export type TabRoute =
  | 'store-catalog'
  | 'apps-library'
  | 'certificate-signing-management'
  | 'search-discovery'
  | 'subscription-packages'
  | 'my-account-activation'
  | 'app-details'
  | 'ipa-signer';

export type AppCategory = 'social' | 'games' | 'design' | 'tools' | 'emulators';

export type SortOption = 'latest' | 'downloads' | 'rating' | 'size';

export interface AppFeature {
  title: string;
  badge: string;
  description: string;
  icon: string;
  accentColor: 'cyan' | 'purple' | 'emerald';
}

export interface AppScreenshot {
  title: string;
  imageUrl: string;
}

export interface AppReview {
  id: string;
  author: string;
  initial: string;
  memberSince: string;
  rating: number;
  comment: string;
  avatarColor: 'purple' | 'cyan' | 'emerald';
}

export interface AppItem {
  id: string;
  name: string;
  arabicName: string;
  developer: string;
  version: string;
  sizeMB: number;
  sizeLabel: string;
  rating: number;
  ratingCount: string;
  downloadsCount: number;
  downloadsLabel: string;
  category: AppCategory;
  categoryLabel: string;
  iosCompatibility: string;
  iosTags: string[];
  badge: string;
  badgeTone: 'cyan' | 'purple' | 'emerald' | 'error';
  statusTag: string;
  shortDesc: string;
  iconUrl: string;
  fallbackSymbol: string;
  supportsClone: boolean;
  antiBan: boolean;
  noAds: boolean;
  trollStoreCompatible: boolean;
  jailbreakSupported: boolean;
  ipaFilename: string;
  bundleId: string;
  lastUpdated: string;
  featuredWeekly?: boolean;
  featuredGame?: boolean;
  highlights: string[];
  serverStatus: string;
  features: AppFeature[];
  changelog: string[];
  screenshots: AppScreenshot[];
  reviews: AppReview[];
}

export interface CertificateInfo {
  id: string;
  name: string;
  company: string;
  type: string;
  udid: string;
  remainingDays: number;
  expiresAt: string;
  status: 'active' | 'verifying';
  p12FileName?: string;
  provisionFileName?: string;
}

export interface DeviceItem {
  id: string;
  name: string;
  osVersion: string;
  linkedSince: string;
  udid: string;
  isCurrent: boolean;
  deviceType: 'iphone' | 'ipad';
  status: 'active' | 'pending';
}

export interface SubscriptionPackage {
  id: 'standard' | 'vip-gold' | 'platinum-pro';
  name: string;
  tierBadge: string;
  subtitle: string;
  priceSAR: number;
  originalPriceSAR?: number;
  discountLabel?: string;
  featured?: boolean;
  ctaLabel: string;
  features: {
    icon: string;
    text: string;
    tone?: 'default' | 'emerald' | 'purple';
  }[];
}

export interface DeveloperNotice {
  id: string;
  title: string;
  timeAgo: string;
  description: string;
  icon: string;
  tone: 'emerald' | 'purple' | 'cyan';
  unread?: boolean;
}
