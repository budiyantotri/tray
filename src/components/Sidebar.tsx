import React from 'react';
import { 
  Camera, 
  Scaling, 
  Wand2, 
  Mic2, 
  Palette, 
  ShoppingCart, 
  Shirt, 
  TvMinimalPlay, 
  Sparkles,
  X,
  Database,
  History,
  ShieldCheck,
  Star,
  Layers,
  Film,
  Video,
  Settings
} from 'lucide-react';
import { NavTabType, AppConfig, AdminMenuItem } from '../types';

interface SidebarProps {
  activeTab: NavTabType;
  onSelectTab: (tab: NavTabType) => void;
  onOpenUpgradeModal: () => void;
  onOpenHistory?: () => void;
  onOpenDatabaseSchema?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  config: AppConfig;
  isAdminLoggedIn: boolean;
  onOpenAdminPortal: () => void;
  onOpenAdminLogin: () => void;
}

export const LOGO_IMG_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDcC7M0BVfKwfgEyllx9hQm6cf6h2rTY0Pt7ReQ-Wwr0N_QuS1GxFdN-5GWEkm2FFpXydIzvZAm6C55yyV_GrBc2UdXNDv1Wg6gYLdPeWq44ncwvYmMzDjwOpC5kyyjfCK9oUEyFQawsbx7rSK6ZobFpSSSsUQ81NjIAjFe19E9g33-sn7_f7RELP0_yMqb_5klMYAaJu3LqoWXIHnqBytJ5o3cF1jizVXu258Fz-YVd5yjg2tSbz6y";

// Helper to get Lucide icon component dynamically
const getIconComponent = (iconName: string, active: boolean) => {
  const props = { className: `w-5 h-5 flex-shrink-0 ${active ? 'text-[#71f8e4]' : 'text-[#9ca3af]'}` };
  switch (iconName?.toLowerCase()) {
    case 'camera':
    case 'foto-ke-video':
      return <Camera {...props} />;
    case 'scaling':
    case 'perluas-video':
      return <Scaling {...props} />;
    case 'wand':
    case 'perbaiki-video':
      return <Wand2 {...props} />;
    case 'mic':
    case 'lipsync-ai':
      return <Mic2 {...props} />;
    case 'palette':
    case 'ganti-gaya':
      return <Palette {...props} />;
    case 'shop':
    case 'ecommerce':
      return <ShoppingCart {...props} />;
    case 'shirt':
    case 'fashion':
      return <Shirt {...props} />;
    case 'ads':
    case 'banner-ads':
      return <TvMinimalPlay {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'film':
      return <Film {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenUpgradeModal,
  onOpenHistory,
  onOpenDatabaseSchema,
  isMobileOpen,
  onCloseMobile,
  config,
  isAdminLoggedIn,
  onOpenAdminPortal,
  onOpenAdminLogin
}) => {
  const { design, menus } = config;

  // Filter enabled menus and sort by order
  const activeMenus = [...menus]
    .filter(m => m.enabled)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const mainMenus = activeMenus.filter(m => m.section === 'main');
  const useCaseMenus = activeMenus.filter(m => m.section === 'usecase');

  const sidebarContent = (
    <div className="flex flex-col h-full py-5 select-none overflow-y-auto">
      {/* Header with App Logo and Close button for mobile */}
      <div className="px-5 mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="relative group cursor-pointer" 
            onClick={() => onSelectTab('foto-ke-video')}
          >
            <img 
              src={design.logoUrl || LOGO_IMG_URL} 
              alt={`${design.appName} Logo`} 
              className="w-10 h-10 rounded-xl object-cover shadow-sm bg-white p-0.5"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="font-bold text-[17px] leading-tight text-[#71f8e4] tracking-tight flex items-center gap-1.5">
              {design.appName || 'Sulap Video AI'}
            </h1>
            <p className="font-mono text-[10.5px] text-[#9ca3af] tracking-wide mt-0.5 truncate max-w-[170px]">
              {design.appTagline || 'AI Video Generator'}
            </p>
          </div>
        </div>
        {onCloseMobile && (
          <button 
            onClick={onCloseMobile}
            className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Admin Panel Quick Trigger Button */}
      <div className="px-3 mb-3">
        {isAdminLoggedIn ? (
          <button
            onClick={() => {
              onOpenAdminPortal();
              if (onCloseMobile) onCloseMobile();
            }}
            className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${
              activeTab === 'admin-portal'
                ? 'bg-purple-950/70 border-purple-500 text-purple-200 shadow-md font-bold'
                : 'bg-purple-950/30 border-purple-800/60 hover:bg-purple-900/40 text-purple-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span className="font-mono text-xs font-semibold">Panel Admin</span>
            </div>
            <span className="text-[9.5px] font-mono bg-purple-500/30 text-purple-200 px-1.5 py-0.5 rounded uppercase font-bold">
              Trayrone16
            </span>
          </button>
        ) : (
          <button
            onClick={() => {
              onOpenAdminLogin();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-[#202530] hover:bg-[#283040] border border-slate-700/60 text-slate-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#71f8e4]" />
              <span>Login Admin</span>
            </div>
            <span className="text-[10px] text-slate-500">Kelola</span>
          </button>
        )}
      </div>

      {/* Main Dynamic Navigation Menus */}
      <nav className="flex flex-col gap-1 px-3 mb-4">
        {mainMenus.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => {
                onSelectTab(item.id as NavTabType);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-[13px] font-medium transition-all text-left cursor-pointer ${
                isActive
                  ? 'text-[#71f8e4] font-bold border-l-4 border-[#71f8e4] bg-[#222834] pl-2.5'
                  : 'text-[#9ca3af] hover:text-[#f3f4f6] hover:bg-[#202530]'
              }`}
            >
              <div className="flex items-center gap-3">
                {getIconComponent(item.iconName, isActive)}
                <span className="font-mono text-[12px]">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-mono bg-teal-500/20 text-[#71f8e4] px-1.5 py-0.5 rounded font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Database & History Quick Section */}
      <div className="px-3 mb-4">
        <div className="p-3 bg-[#202530] border border-[#2d3748] rounded-xl space-y-1.5">
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="text-[10px] font-mono uppercase text-[#71f8e4] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Supabase Cloud
            </span>
          </div>
          {onOpenHistory && (
            <button
              onClick={() => {
                onOpenHistory();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-xs font-mono text-slate-300 hover:text-white hover:bg-[#2a3140] transition-colors text-left cursor-pointer"
            >
              <History className="w-4 h-4 text-[#71f8e4]" />
              <span>Riwayat Video</span>
            </button>
          )}
          {onOpenDatabaseSchema && (
            <button
              onClick={() => {
                onOpenDatabaseSchema();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-xs font-mono text-slate-300 hover:text-white hover:bg-[#2a3140] transition-colors text-left cursor-pointer"
            >
              <Database className="w-4 h-4 text-emerald-400" />
              <span>Skema & SQL</span>
            </button>
          )}
        </div>
      </div>

      {/* Use Cases Section */}
      {useCaseMenus.length > 0 && (
        <div className="mt-auto flex flex-col gap-1 px-3 border-t border-[#2d3748] pt-3 mx-3">
          <h2 className="font-mono text-[10.5px] text-[#6b7280] px-3 py-1 uppercase tracking-wider font-semibold">
            USE CASES & FITUR
          </h2>
          {useCaseMenus.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-usecase-${item.id}`}
                onClick={() => {
                  onSelectTab(item.id as NavTabType);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`flex items-center justify-between py-2 px-3 rounded-lg text-[12.5px] transition-colors text-left cursor-pointer ${
                  isActive
                    ? 'text-[#71f8e4] bg-[#222834] font-semibold'
                    : 'text-[#9ca3af] hover:text-[#f3f4f6] hover:bg-[#202530]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {getIconComponent(item.iconName, isActive)}
                  <span className="font-mono text-[11.5px]">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Upgrade Pro Button */}
      <div className="px-5 mt-4">
        <button
          id="btn-upgrade-pro"
          onClick={onOpenUpgradeModal}
          className="w-full py-2.5 bg-[#71f8e4] text-[#00201c] font-bold text-[13.5px] rounded-xl hover:bg-[#4fdbc8] active:scale-[0.98] transition-all shadow-[0_4px_16px_rgba(113,248,228,0.25)] flex items-center justify-center gap-2 cursor-pointer font-mono"
        >
          <Sparkles className="w-4 h-4 fill-current" />
          <span>Upgrade Pro</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside 
        style={{ backgroundColor: design.sidebarBg || '#191c1e' }}
        className="fixed left-0 top-0 h-full w-[280px] text-white shadow-xl flex flex-col z-30 hidden md:flex border-r border-[#262c36]"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside 
            style={{ backgroundColor: design.sidebarBg || '#191c1e' }}
            className="relative w-[280px] h-full text-white shadow-2xl z-10 flex flex-col"
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

