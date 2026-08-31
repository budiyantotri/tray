import React from 'react';
import { 
  Menu, 
  Bell, 
  Settings, 
  User, 
  Sparkles,
  Zap,
  Database,
  History,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { AppConfig } from '../types';

interface TopHeaderProps {
  onToggleMobileMenu: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onOpenHistory: () => void;
  onOpenDatabaseSchema: () => void;
  onQuickGenerate: () => void;
  isGenerating: boolean;
  creditCount: number;
  config: AppConfig;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  onOpenAdminPortal: () => void;
  onLogoutAdmin: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onToggleMobileMenu,
  onOpenNotifications,
  onOpenSettings,
  onOpenProfile,
  onOpenHistory,
  onOpenDatabaseSchema,
  onQuickGenerate,
  isGenerating,
  creditCount,
  config,
  isAdminLoggedIn,
  onOpenAdminLogin,
  onOpenAdminPortal,
  onLogoutAdmin
}) => {
  const { design } = config;

  return (
    <div className="sticky top-0 z-20">
      {/* Top Announcement Marquee Bar if enabled by Admin */}
      {design.announcementEnabled && (
        <div 
          className="px-4 py-1.5 text-xs font-mono flex items-center justify-between text-white transition-all overflow-hidden"
          style={{ backgroundColor: design.primaryColor || '#006b5f' }}
        >
          <div className="flex items-center gap-2 max-w-5xl mx-auto truncate text-[11.5px]">
            <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider flex-shrink-0">
              {design.announcementBadge || 'PENGUMUMAN'}
            </span>
            <span className="truncate">{design.announcementText}</span>
          </div>
          {isAdminLoggedIn && (
            <button
              onClick={onOpenAdminPortal}
              className="text-[10px] underline hover:text-[#71f8e4] font-bold ml-2 flex-shrink-0 cursor-pointer"
            >
              Ubah
            </button>
          )}
        </div>
      )}

      {/* Main Header */}
      <header className="bg-[#f7f9fb] flex justify-between items-center h-16 px-4 md:px-8 border-b border-[#e2e8f0] backdrop-blur-md bg-opacity-95">
        {/* Left side: Mobile menu toggle + Mobile title */}
        <div className="flex items-center gap-3">
          <button
            id="btn-mobile-menu"
            onClick={onToggleMobileMenu}
            aria-label="Buka menu navigasi"
            className="md:hidden text-[#191c1e] hover:bg-[#eceef0] p-2 rounded-lg transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-[18px] text-[#191c1e] md:hidden flex items-center gap-2">
            {design.appName || 'Sulap Video AI'}
          </span>
        </div>

        {/* Right side: Action buttons & Admin Controls */}
        <div className="flex items-center gap-1.5 md:gap-2.5">
          {/* Admin Badge / Login Button */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 rounded-full px-3 py-1 text-purple-900 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
              <span className="font-bold hidden sm:inline">Admin: Trayrone16</span>
              <button
                onClick={onOpenAdminPortal}
                className="bg-purple-600 hover:bg-purple-700 text-white text-[10.5px] px-2 py-0.5 rounded-full font-bold ml-1 transition-colors cursor-pointer"
                title="Buka Panel Admin"
              >
                Panel
              </button>
              <button
                onClick={onLogoutAdmin}
                className="text-purple-400 hover:text-rose-600 p-0.5 ml-0.5 cursor-pointer"
                title="Keluar Admin"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              id="btn-admin-login"
              onClick={onOpenAdminLogin}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[11.5px] font-mono font-medium transition-all shadow-xs cursor-pointer"
              title="Masuk sebagai Administrator (Trayrone16)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#71f8e4]" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          {/* Supabase Status Pill */}
          <button
            id="btn-supabase-status"
            onClick={onOpenDatabaseSchema}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 hover:border-emerald-300 text-emerald-800 rounded-full text-[11.5px] font-mono font-semibold cursor-pointer transition-colors"
            title="Supabase PostgreSQL Terhubung - Klik untuk lihat skema & SQL"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Database className="w-3.5 h-3.5 text-emerald-600" />
            <span>Supabase DB</span>
          </button>

          {/* History Drawer Trigger */}
          <button
            id="btn-history-drawer"
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[12px] font-mono font-medium transition-colors cursor-pointer"
            title="Riwayat Video Tersimpan di Supabase"
          >
            <History className="w-4 h-4 text-slate-600" />
            <span className="hidden md:inline">Riwayat</span>
          </button>

          {/* Credits Badge */}
          <div 
            onClick={onOpenProfile}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 text-teal-800 rounded-full text-[12px] font-mono font-medium cursor-pointer hover:bg-teal-100 transition-colors"
            title="Kredit AI Tersedia"
          >
            <Zap className="w-3.5 h-3.5 text-teal-600 fill-teal-500" />
            <span>{creditCount} Kredit</span>
          </div>

          {/* Notifications Icon Button */}
          <button
            id="btn-notifications"
            onClick={onOpenNotifications}
            aria-label="Notifikasi"
            className="relative text-[#565e74] hover:text-[#006b5f] transition-colors hover:bg-[#eceef0] p-2 rounded-full flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full ring-2 ring-white animate-pulse" />
          </button>

          {/* Settings Icon Button */}
          <button
            id="btn-settings"
            onClick={onOpenSettings}
            aria-label="Pengaturan"
            className="text-[#565e74] hover:text-[#006b5f] transition-colors hover:bg-[#eceef0] p-2 rounded-full flex items-center justify-center cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>

          {/* Profile Avatar Button */}
          <button
            id="btn-profile"
            onClick={onOpenProfile}
            aria-label="Profil Akun"
            className="text-[#565e74] hover:text-[#006b5f] transition-colors hover:bg-[#eceef0] p-1.5 rounded-full flex items-center justify-center cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 font-semibold text-xs overflow-hidden">
              <User className="w-4 h-4 text-slate-600" />
            </div>
          </button>

          {/* Quick Generate CTA Button */}
          <button 
            id="btn-header-generate"
            onClick={onQuickGenerate}
            disabled={isGenerating}
            style={{ backgroundColor: design.primaryColor || '#006b5f' }}
            className={`text-white px-4 md:px-5 py-2 rounded-xl text-[13px] font-medium font-mono hover:opacity-90 active:scale-[0.98] transition-all ml-1 md:ml-2 flex items-center gap-1.5 shadow-sm cursor-pointer ${
              isGenerating ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            <Sparkles className="w-4 h-4 fill-white" />
            <span>{isGenerating ? 'Memproses...' : 'Generate Video'}</span>
          </button>
        </div>
      </header>
    </div>
  );
};


