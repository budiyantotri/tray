import { AppConfig, AdminMenuItem, AdminDesignConfig, AdminUserAccount, AdminSystemConfig } from '../types';

export const ADMIN_USERNAME = 'Trayrone16';
export const ADMIN_PASSWORD = '161616';

export const DEFAULT_APP_CONFIG: AppConfig = {
  design: {
    appName: 'Sulap Video AI',
    appTagline: 'Ubah Foto Statis Menjadi Video Bergerak Sinematik dengan Kecerdasan Buatan',
    logoUrl: '',
    primaryColor: '#006b5f',
    accentColor: '#71f8e4',
    sidebarBg: '#191c1e',
    heroTitle: 'Ubah Foto Jadi Video',
    heroSubtitle: 'Tersinkronisasi otomatis dengan Database Supabase Cloud',
    announcementEnabled: true,
    announcementText: '✨ Selamat datang di Panel AI Video! Nikmati render cepat dengan model Sulap Diffusion V2.4 Turbo.',
    announcementBadge: 'PENGUMUMAN',
    watermarkEnabled: true,
    watermarkText: 'Sulap Video AI'
  },
  menus: [
    {
      id: 'foto-ke-video',
      label: 'Foto ke Video',
      description: 'Konversi foto potret, produk, pemandangan jadi video hidup',
      iconName: 'video',
      badge: 'UTAMA',
      badgeColor: 'teal',
      enabled: true,
      order: 1,
      section: 'main'
    },
    {
      id: 'perluas-video',
      label: 'Perluas Video AI',
      description: 'Outpainting AI untuk memperlebar rasio aspek video',
      iconName: 'scaling',
      badge: 'AI',
      badgeColor: 'blue',
      enabled: true,
      order: 2,
      section: 'main'
    },
    {
      id: 'perbaiki-video',
      label: 'Perbaiki & Upscale 4K',
      description: 'Tingkatkan resolusi, ketajaman, dan frame rate video',
      iconName: 'wand',
      badge: 'PRO',
      badgeColor: 'amber',
      enabled: true,
      order: 3,
      section: 'main'
    },
    {
      id: 'lipsync-ai',
      label: 'Lipsync & Dubbing',
      description: 'Sinkronkan gerakan bibir dan audio multi-bahasa',
      iconName: 'mic',
      badge: 'BARU',
      badgeColor: 'purple',
      enabled: true,
      order: 4,
      section: 'main'
    },
    {
      id: 'ganti-gaya',
      label: 'Ganti Gaya Sinematik',
      description: 'Neural style transfer ke 3D, Anime, Cyberpunk, dll.',
      iconName: 'palette',
      badge: 'HOT',
      badgeColor: 'rose',
      enabled: true,
      order: 5,
      section: 'main'
    },
    {
      id: 'ecommerce',
      label: 'E-commerce & Produk',
      description: 'Video showcase produk 360 derajat untuk marketplace',
      iconName: 'shop',
      badge: 'JUALAN',
      badgeColor: 'emerald',
      enabled: true,
      order: 6,
      section: 'usecase'
    },
    {
      id: 'fashion',
      label: 'Fashion & Model',
      description: 'Model busana bergerak dengan efek kain dramatis',
      iconName: 'shirt',
      badge: 'TREN',
      badgeColor: 'pink',
      enabled: true,
      order: 7,
      section: 'usecase'
    },
    {
      id: 'banner-ads',
      label: 'Iklan & Banner Ads',
      description: 'Video ads berdaya konversi tinggi untuk medsos',
      iconName: 'ads',
      badge: 'ADS',
      badgeColor: 'indigo',
      enabled: true,
      order: 8,
      section: 'usecase'
    }
  ],
  users: [
    {
      id: 'user-admin',
      username: 'Trayrone16',
      email: 'tr.onedesign2025@gmail.com',
      role: 'SUPER_ADMIN',
      credits: 9999,
      isPro: true,
      joinedAt: '2026-01-15'
    },
    {
      id: 'user-default',
      username: 'Pengguna Kreator',
      email: 'tr.onedesign2025@gmail.com',
      role: 'USER',
      credits: 85,
      isPro: false,
      joinedAt: '2026-08-30'
    },
    {
      id: 'user-demo-1',
      username: 'StudioDigital_JKT',
      email: 'studio@digitaljkt.id',
      role: 'USER',
      credits: 350,
      isPro: true,
      joinedAt: '2026-08-12'
    },
    {
      id: 'user-demo-2',
      username: 'FashionBrand_Official',
      email: 'marketing@fashionbrand.com',
      role: 'USER',
      credits: 120,
      isPro: true,
      joinedAt: '2026-08-20'
    }
  ],
  system: {
    defaultResolution: '1080p FHD',
    defaultModel: 'v2-turbo',
    freeDailyCredits: 50,
    costPerGeneration: 1,
    proPriceMonthlyIDR: 99000,
    enableGuestGeneration: true,
    maxUploadSizeMB: 25
  },
  quickPrompts: [
    'Kamera zoom in halus, angin bertiup lembut, pencahayaan golden hour',
    'Tilt up dramatis dengan pantulan cahaya sinematik dan bokeh',
    'Partikel debu emas melayang di udara, ekspresi hidup alami',
    'Ekspresi tersenyum lembut & kedipan mata alami 60fps',
    'Efek slow motion 60fps dengan latar belakang dinamis bergerak',
    'Kamera pan lembut dari kiri ke kanan, bayangan lembut fotorealistis'
  ]
};

const STORAGE_KEY = 'sulap_app_config_v2';
const AUTH_KEY = 'sulap_admin_session_v1';

export function loadAppConfig(): AppConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_APP_CONFIG,
      ...parsed,
      design: { ...DEFAULT_APP_CONFIG.design, ...(parsed.design || {}) },
      system: { ...DEFAULT_APP_CONFIG.system, ...(parsed.system || {}) }
    };
  } catch {
    return DEFAULT_APP_CONFIG;
  }
}

export function saveAppConfig(config: AppConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    applyThemeVariables(config.design);
  } catch (err) {
    console.error('Failed to save config to localStorage:', err);
  }
}

export function getAdminSession(): { isLoggedIn: boolean; username: string; loginAt?: string } {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return { isLoggedIn: false, username: '' };
    return JSON.parse(raw);
  } catch {
    return { isLoggedIn: false, username: '' };
  }
}

export function setAdminSession(isLoggedIn: boolean, username: string = 'Trayrone16'): void {
  try {
    if (isLoggedIn) {
      localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ isLoggedIn: true, username, loginAt: new Date().toISOString() })
      );
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch (err) {
    console.error('Failed to persist admin session:', err);
  }
}

export function resetAppConfig(): AppConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
    applyThemeVariables(DEFAULT_APP_CONFIG.design);
  } catch (err) {
    console.error('Failed to reset config:', err);
  }
  return DEFAULT_APP_CONFIG;
}

export function clearAdminSession(): void {
  setAdminSession(false);
}

export function applyThemeVariables(design: AdminDesignConfig): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--color-brand-primary', design.primaryColor || '#006b5f');
  root.style.setProperty('--color-brand-accent', design.accentColor || '#71f8e4');
  root.style.setProperty('--color-sidebar-bg', design.sidebarBg || '#191c1e');
}


