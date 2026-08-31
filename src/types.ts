export type AspectRatioType = '1:1' | '9:16' | '16:9' | '4:3' | '3:4';

export type DurationType = '3s' | '5s' | '10s';

export type CameraMotionType = 'tilt-up' | 'zoom-in' | 'tilt-down' | 'pan-left' | 'auto' | 'pan-right';

export type SubtitleStyleType = 'clean' | 'outline' | 'box';

export type SubtitlePositionType = 'top' | 'mid' | 'bot';

export type NavTabType = 
  | 'foto-ke-video' 
  | 'perluas-video' 
  | 'perbaiki-video' 
  | 'lipsync-ai' 
  | 'ganti-gaya'
  | 'ecommerce'
  | 'fashion'
  | 'banner-ads'
  | 'admin-portal'
  | string;

export interface GenerationSettings {
  imageSrc: string | null;
  imageName: string | null;
  prompt: string;
  aspectRatio: AspectRatioType;
  duration: DurationType;
  subtitleEnabled: boolean;
  subtitleText: string;
  subtitleStyle: SubtitleStyleType;
  subtitlePosition: SubtitlePositionType;
  cameraMotion: CameraMotionType;
}

export interface GeneratedVideoResult {
  id: string;
  imageSrc: string;
  prompt: string;
  aspectRatio: AspectRatioType;
  duration: number; // in seconds (3, 5, 10)
  cameraMotion: CameraMotionType;
  subtitleEnabled: boolean;
  subtitleText: string;
  subtitleStyle: SubtitleStyleType;
  subtitlePosition: SubtitlePositionType;
  createdAt: Date;
}

/* Dynamic Admin Config Types */
export interface AdminMenuItem {
  id: string;
  label: string;
  description: string;
  iconName: string;
  badge: string;
  badgeColor?: string;
  enabled: boolean;
  order: number;
  section: 'main' | 'usecase';
  isCustom?: boolean;
  customContent?: string;
}

export interface AdminDesignConfig {
  appName: string;
  appTagline: string;
  logoUrl: string;
  primaryColor: string; // e.g. '#006b5f'
  accentColor: string;  // e.g. '#71f8e4'
  sidebarBg: string;    // e.g. '#191c1e'
  heroTitle: string;
  heroSubtitle: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementBadge: string;
  watermarkEnabled: boolean;
  watermarkText: string;
}

export interface AdminUserAccount {
  id: string;
  username: string;
  email: string;
  role: 'SUPER_ADMIN' | 'USER';
  credits: number;
  isPro: boolean;
  joinedAt: string;
  avatarUrl?: string;
}

export interface AdminSystemConfig {
  defaultResolution: '720p HD' | '1080p FHD' | '4K UHD';
  defaultModel: 'v2-turbo' | 'v3-ultra' | 'v1-stable';
  freeDailyCredits: number;
  costPerGeneration: number;
  proPriceMonthlyIDR: number;
  enableGuestGeneration: boolean;
  maxUploadSizeMB: number;
}

export interface AppConfig {
  design: AdminDesignConfig;
  menus: AdminMenuItem[];
  users: AdminUserAccount[];
  system: AdminSystemConfig;
  quickPrompts: string[];
}
