import React, { useState } from 'react';
import { 
  AppConfig, 
  AdminMenuItem, 
  AdminDesignConfig, 
  AdminUserAccount, 
  AdminSystemConfig,
  GeneratedVideoResult
} from '../types';
import { 
  ShieldCheck, 
  Palette, 
  LayoutList, 
  Sparkles, 
  Users, 
  Film, 
  Sliders, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  RotateCcw, 
  Save, 
  Download, 
  Upload, 
  Database, 
  Zap, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  Video,
  Wand2,
  Mic2,
  ShoppingCart,
  Shirt,
  TvMinimalPlay,
  Camera,
  Star,
  Globe,
  Settings,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { SAMPLE_PRESETS, SampleItem } from '../data/samples';
import { SUPABASE_URL } from '../lib/supabase';

interface AdminPortalProps {
  config: AppConfig;
  onUpdateConfig: (newConfig: AppConfig) => void;
  onResetDefaults: () => void;
  onExitAdmin: () => void;
  videoLogs: GeneratedVideoResult[];
  onDeleteVideoLog: (id: string) => void;
}

type AdminTab = 'design' | 'menus' | 'presets' | 'users' | 'videos' | 'system';

export const AdminPortal: React.FC<AdminPortalProps> = ({
  config,
  onUpdateConfig,
  onResetDefaults,
  onExitAdmin,
  videoLogs,
  onDeleteVideoLog
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('design');
  const [designForm, setDesignForm] = useState<AdminDesignConfig>({ ...config.design });
  const [menusList, setMenusList] = useState<AdminMenuItem[]>([ ...config.menus ]);
  const [usersList, setUsersList] = useState<AdminUserAccount[]>([ ...config.users ]);
  const [systemForm, setSystemForm] = useState<AdminSystemConfig>({ ...config.system });
  const [quickPromptsList, setQuickPromptsList] = useState<string[]>([ ...config.quickPrompts ]);
  const [presetsList, setPresetsList] = useState<SampleItem[]>([ ...SAMPLE_PRESETS ]);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Menu Modal State
  const [showAddMenuModal, setShowAddMenuModal] = useState(false);
  const [editingMenu, setEditingMenu] = useState<AdminMenuItem | null>(null);
  const [menuForm, setMenuForm] = useState<Partial<AdminMenuItem>>({
    label: '',
    description: '',
    iconName: 'sparkles',
    badge: 'BARU',
    badgeColor: 'teal',
    enabled: true,
    section: 'main',
    customContent: 'Konten kustom halaman ini dibuat oleh Administrator Trayrone16.'
  });

  // New Preset Modal State
  const [showAddPresetModal, setShowAddPresetModal] = useState(false);
  const [presetForm, setPresetForm] = useState<Partial<SampleItem>>({
    title: '',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    prompt: 'Kamera zoom in perlahan, tatapan mata hidup, pencahayaan golden hour',
    aspectRatio: '9:16',
    cameraMotion: 'zoom-in',
    subtitle: 'Koleksi Terbaru 2026'
  });

  // Prompt input
  const [newPromptText, setNewPromptText] = useState('');

  // User Add Modal
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [userForm, setUserForm] = useState({
    username: '',
    email: '',
    credits: 100,
    isPro: false
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Save All Changes
  const handleSaveDesign = () => {
    const updated: AppConfig = {
      ...config,
      design: designForm
    };
    onUpdateConfig(updated);
    showToast('Desain & Branding berhasil diperbarui!');
  };

  const handleSaveMenus = (newMenus: AdminMenuItem[]) => {
    setMenusList(newMenus);
    const updated: AppConfig = {
      ...config,
      menus: newMenus
    };
    onUpdateConfig(updated);
    showToast('Struktur menu & navigasi disimpan!');
  };

  const handleToggleMenu = (id: string) => {
    const next = menusList.map(m => m.id === id ? { ...m, enabled: !m.enabled } : m);
    handleSaveMenus(next);
  };

  const handleMoveMenu = (index: number, direction: 'up' | 'down') => {
    const next = [...menusList];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= next.length) return;
    const temp = next[index];
    next[index] = next[targetIndex];
    next[targetIndex] = temp;
    next.forEach((item, idx) => { item.order = idx + 1; });
    handleSaveMenus(next);
  };

  const handleSaveMenuModal = () => {
    if (!menuForm.label) return;

    if (editingMenu) {
      const next = menusList.map(m => m.id === editingMenu.id ? { ...m, ...menuForm } as AdminMenuItem : m);
      handleSaveMenus(next);
      setEditingMenu(null);
    } else {
      const newId = `custom-menu-${Date.now()}`;
      const newItem: AdminMenuItem = {
        id: newId,
        label: menuForm.label || 'Menu Kustom',
        description: menuForm.description || 'Halaman kustom admin',
        iconName: menuForm.iconName || 'sparkles',
        badge: menuForm.badge || 'BARU',
        badgeColor: menuForm.badgeColor || 'teal',
        enabled: true,
        order: menusList.length + 1,
        section: menuForm.section || 'main',
        isCustom: true,
        customContent: menuForm.customContent || 'Konten kustom halaman.'
      };
      handleSaveMenus([...menusList, newItem]);
    }
    setShowAddMenuModal(false);
    setMenuForm({
      label: '',
      description: '',
      iconName: 'sparkles',
      badge: 'BARU',
      badgeColor: 'teal',
      enabled: true,
      section: 'main',
      customContent: ''
    });
  };

  const handleDeleteMenu = (id: string) => {
    const next = menusList.filter(m => m.id !== id);
    handleSaveMenus(next);
    showToast('Menu berhasil dihapus.');
  };

  // Quick Prompts Save
  const handleAddPrompt = () => {
    if (!newPromptText.trim()) return;
    const next = [newPromptText.trim(), ...quickPromptsList];
    setQuickPromptsList(next);
    const updated: AppConfig = {
      ...config,
      quickPrompts: next
    };
    onUpdateConfig(updated);
    setNewPromptText('');
    showToast('Prompt inspirasi ditambahkan!');
  };

  const handleDeletePrompt = (index: number) => {
    const next = quickPromptsList.filter((_, i) => i !== index);
    setQuickPromptsList(next);
    const updated: AppConfig = {
      ...config,
      quickPrompts: next
    };
    onUpdateConfig(updated);
    showToast('Prompt dihapus.');
  };

  // System Save
  const handleSaveSystem = () => {
    const updated: AppConfig = {
      ...config,
      system: systemForm
    };
    onUpdateConfig(updated);
    showToast('Pengaturan sistem AI & kuota berhasil disimpan!');
  };

  // Users Save
  const handleAddCredits = (userId: string, amount: number) => {
    const next = usersList.map(u => u.id === userId ? { ...u, credits: u.credits + amount } : u);
    setUsersList(next);
    const updated: AppConfig = { ...config, users: next };
    onUpdateConfig(updated);
    showToast(`Kredit berhasil ditambahkan (+${amount})!`);
  };

  const handleToggleProUser = (userId: string) => {
    const next = usersList.map(u => u.id === userId ? { ...u, isPro: !u.isPro } : u);
    setUsersList(next);
    const updated: AppConfig = { ...config, users: next };
    onUpdateConfig(updated);
    showToast('Status keanggotaan PRO diperbarui!');
  };

  const handleSaveUserModal = () => {
    if (!userForm.username) return;
    const newUser: AdminUserAccount = {
      id: `user-${Date.now()}`,
      username: userForm.username,
      email: userForm.email || `${userForm.username.toLowerCase()}@user.id`,
      role: 'USER',
      credits: Number(userForm.credits) || 50,
      isPro: userForm.isPro,
      joinedAt: new Date().toISOString().split('T')[0]
    };
    const next = [...usersList, newUser];
    setUsersList(next);
    const updated: AppConfig = { ...config, users: next };
    onUpdateConfig(updated);
    setShowAddUserModal(false);
    setUserForm({ username: '', email: '', credits: 100, isPro: false });
    showToast('Pengguna baru berhasil ditambahkan!');
  };

  // Presets Save
  const handleSavePresetModal = () => {
    if (!presetForm.title || !presetForm.image) return;
    const newPreset: SampleItem = {
      id: `preset-${Date.now()}`,
      title: presetForm.title || 'Preset AI',
      category: presetForm.category || 'Fashion',
      image: presetForm.image || '',
      prompt: presetForm.prompt || 'Gerakan video dinamis alami',
      aspectRatio: (presetForm.aspectRatio as any) || '9:16',
      cameraMotion: (presetForm.cameraMotion as any) || 'zoom-in',
      subtitle: presetForm.subtitle || ''
    };
    setPresetsList([newPreset, ...presetsList]);
    setShowAddPresetModal(false);
    showToast('Preset sampel video berhasil ditambahkan!');
  };

  const handleDeletePreset = (id: string) => {
    setPresetsList(presetsList.filter(p => p.id !== id));
    showToast('Preset dihapus.');
  };

  // Export JSON Backup
  const handleExportBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sulap-video-ai-config-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Cadangan konfigurasi JSON berhasil diunduh!');
  };

  // Color Swatches Helper
  const colorPresets = [
    { name: 'Emerald AI (Default)', primary: '#006b5f', accent: '#71f8e4' },
    { name: 'Ocean Blue', primary: '#0284c7', accent: '#38bdf8' },
    { name: 'Indigo Cinematic', primary: '#4f46e5', accent: '#818cf8' },
    { name: 'Purple Luxury', primary: '#7c3aed', accent: '#c084fc' },
    { name: 'Rose Red', primary: '#e11d48', accent: '#fb7185' },
    { name: 'Sunset Amber', primary: '#d97706', accent: '#fcd34d' },
    { name: 'Cyber Dark', primary: '#0f172a', accent: '#00f2fe' }
  ];

  return (
    <div className="max-w-7xl mx-auto py-3 animate-in fade-in duration-200 select-none pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#191c1e] text-[#71f8e4] border border-teal-500/50 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="font-mono text-xs font-semibold text-white">{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Banner */}
      <div className="bg-[#191c1e] text-white rounded-2xl p-6 mb-8 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#006b5f] to-emerald-500 border border-teal-300/30 flex items-center justify-center text-white shadow-lg flex-shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white">
                  Panel Administrator
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-[#71f8e4] text-[11px] font-mono font-bold">
                  Akun: Trayrone16 (Super Admin)
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Kelola penuh desain visual, tema warna, navigasi menu, halaman, preset konten, pengguna & sistem AI.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleExportBackup}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-medium flex items-center gap-1.5 transition-colors border border-slate-700 cursor-pointer"
              title="Unduh file konfigurasi JSON"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor Cadangan</span>
            </button>
            <button
              onClick={onResetDefaults}
              className="px-3.5 py-2 bg-slate-800 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 rounded-xl text-xs font-mono font-medium flex items-center gap-1.5 transition-colors border border-slate-700 cursor-pointer"
              title="Kembalikan semua ke default awal"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Standar</span>
            </button>
            <button
              onClick={onExitAdmin}
              className="px-4 py-2 bg-[#006b5f] hover:bg-[#005048] text-white rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-all shadow-md cursor-pointer active:scale-95"
            >
              <Eye className="w-4 h-4" />
              <span>Kembali ke Aplikasi (Live)</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-slate-800/80 overflow-x-auto pb-1">
          {[
            { id: 'design', label: '1. Desain & Branding', icon: Palette },
            { id: 'menus', label: '2. Menu & Semua Halaman', icon: LayoutList },
            { id: 'presets', label: '3. Preset & Prompt AI', icon: Sparkles },
            { id: 'users', label: '4. Pengguna & Kredit', icon: Users },
            { id: 'videos', label: '5. Log Render Video', icon: Film },
            { id: 'system', label: '6. AI Engine & Supabase', icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#006b5f] text-white shadow-md font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: DESAIN & BRANDING ================= */}
      {activeTab === 'design' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-mono font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#006b5f]" />
                  <span>Identitas Brand & Tampilan Aplikasi</span>
                </h3>
                <span className="text-[11px] font-mono text-slate-400">Live Update</span>
              </div>

              {/* App Name & Tagline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Nama Aplikasi
                  </label>
                  <input
                    type="text"
                    value={designForm.appName}
                    onChange={(e) => setDesignForm({ ...designForm, appName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:border-teal-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Badge / Tagline Singkat
                  </label>
                  <input
                    type="text"
                    value={designForm.appTagline}
                    onChange={(e) => setDesignForm({ ...designForm, appTagline: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:border-teal-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Hero Title & Subtitle */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Judul Utama Halaman Depan (Hero Headline)
                  </label>
                  <input
                    type="text"
                    value={designForm.heroTitle}
                    onChange={(e) => setDesignForm({ ...designForm, heroTitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:border-teal-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Sub-Judul Deskripsi Hero
                  </label>
                  <input
                    type="text"
                    value={designForm.heroSubtitle}
                    onChange={(e) => setDesignForm({ ...designForm, heroSubtitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:border-teal-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Theme Color Picker Presets */}
              <div className="pt-3 border-t border-slate-100">
                <label className="block text-xs font-mono font-semibold text-slate-700 mb-2">
                  Palet Warna Tema Aplikasi
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                  {colorPresets.map((p) => {
                    const isSelected = designForm.primaryColor === p.primary;
                    return (
                      <button
                        key={p.name}
                        onClick={() => setDesignForm({ ...designForm, primaryColor: p.primary, accentColor: p.accent })}
                        className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                          isSelected ? 'border-2 border-slate-900 bg-slate-50 font-bold shadow-xs' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full border border-black/10 flex-shrink-0" style={{ backgroundColor: p.primary }} />
                        <div className="text-[10.5px] font-mono leading-tight">
                          <p className="truncate text-slate-800">{p.name}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Custom HEX Colors */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-500 mb-1">Warna Utama (HEX)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={designForm.primaryColor}
                        onChange={(e) => setDesignForm({ ...designForm, primaryColor: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                      />
                      <input
                        type="text"
                        value={designForm.primaryColor}
                        onChange={(e) => setDesignForm({ ...designForm, primaryColor: e.target.value })}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-500 mb-1">Warna Aksen (HEX)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={designForm.accentColor}
                        onChange={(e) => setDesignForm({ ...designForm, accentColor: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                      />
                      <input
                        type="text"
                        value={designForm.accentColor}
                        onChange={(e) => setDesignForm({ ...designForm, accentColor: e.target.value })}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-500 mb-1">Background Sidebar</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={designForm.sidebarBg}
                        onChange={(e) => setDesignForm({ ...designForm, sidebarBg: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                      />
                      <input
                        type="text"
                        value={designForm.sidebarBg}
                        onChange={(e) => setDesignForm({ ...designForm, sidebarBg: e.target.value })}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Announcement Banner Settings */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-semibold text-slate-800">Banner Pengumuman Atas (Marquee / Info)</span>
                    <p className="text-[11px] text-slate-500">Tampilkan pita informasi di bagian paling atas aplikasi</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDesignForm({ ...designForm, announcementEnabled: !designForm.announcementEnabled })}
                    className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                      designForm.announcementEnabled ? 'bg-[#006b5f]' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      designForm.announcementEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {designForm.announcementEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      placeholder="Label Badge (e.g. INFO)"
                      value={designForm.announcementBadge}
                      onChange={(e) => setDesignForm({ ...designForm, announcementBadge: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Isi teks pengumuman..."
                      value={designForm.announcementText}
                      onChange={(e) => setDesignForm({ ...designForm, announcementText: e.target.value })}
                      className="sm:col-span-3 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Watermark Settings */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-semibold text-slate-800">Watermark Video Output</span>
                    <p className="text-[11px] text-slate-500">Teks tanda air pojok video untuk lisensi kreator</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDesignForm({ ...designForm, watermarkEnabled: !designForm.watermarkEnabled })}
                    className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                      designForm.watermarkEnabled ? 'bg-[#006b5f]' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      designForm.watermarkEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {designForm.watermarkEnabled && (
                  <input
                    type="text"
                    value={designForm.watermarkText}
                    onChange={(e) => setDesignForm({ ...designForm, watermarkText: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono"
                  />
                )}
              </div>

              {/* Submit Save Design */}
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={handleSaveDesign}
                  className="bg-[#006b5f] hover:bg-[#005048] text-white px-6 py-2.5 rounded-xl font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan Desain</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Mockup Preview (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-6 space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                <h4 className="font-mono font-bold text-xs text-slate-900 mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#006b5f]" />
                  <span>Pratinjau Langsung (Live Preview)</span>
                </h4>

                {/* Simulated Header Mockup */}
                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                  {designForm.announcementEnabled && (
                    <div className="bg-amber-400 text-slate-900 px-3 py-1 text-[10px] font-mono flex items-center justify-between">
                      <span className="font-bold bg-black/10 px-1.5 py-0.2 rounded">{designForm.announcementBadge}</span>
                      <span className="truncate ml-2">{designForm.announcementText}</span>
                    </div>
                  )}

                  <div className="p-3 bg-white border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-teal-600 flex items-center justify-center text-white text-[10px] font-bold">
                        AI
                      </div>
                      <span className="font-bold text-xs text-slate-900">{designForm.appName}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono text-white font-semibold" style={{ backgroundColor: designForm.primaryColor }}>
                        Generate
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 space-y-3">
                    <div>
                      <h5 className="font-bold text-sm text-slate-900 leading-tight">{designForm.heroTitle}</h5>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">{designForm.heroSubtitle}</p>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-slate-200 text-center py-6">
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: `${designForm.primaryColor}15` }}>
                        <Sparkles className="w-5 h-5" style={{ color: designForm.primaryColor }} />
                      </div>
                      <span className="text-[11px] font-mono text-slate-700 block font-medium">Unggah Foto & Sulap Jadi Video</span>
                      {designForm.watermarkEnabled && (
                        <span className="inline-block mt-2 text-[9px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                          Watermark: {designForm.watermarkText}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: MENU & SEMUA HALAMAN ================= */}
      {activeTab === 'menus' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-mono font-bold text-base text-slate-900 flex items-center gap-2">
                  <LayoutList className="w-5 h-5 text-[#006b5f]" />
                  <span>Pengaturan Menu Sidebar & Semua Halaman</span>
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Atur visibilitas, urutan menu, ubah label, badge, ikon, atau tambahkan halaman baru.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingMenu(null);
                  setMenuForm({
                    label: '',
                    description: '',
                    iconName: 'sparkles',
                    badge: 'BARU',
                    badgeColor: 'teal',
                    enabled: true,
                    section: 'main',
                    customContent: 'Konten kustom halaman ini dibuat oleh Administrator Trayrone16.'
                  });
                  setShowAddMenuModal(true);
                }}
                className="bg-[#006b5f] hover:bg-[#005048] text-white px-4 py-2.5 rounded-xl font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Halaman / Menu Baru</span>
              </button>
            </div>

            {/* Menu List Table */}
            <div className="space-y-3">
              {menusList.map((menu, index) => {
                return (
                  <div
                    key={menu.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      menu.enabled ? 'bg-white border-slate-200' : 'bg-slate-50/70 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-mono text-xs font-bold">
                        {menu.order || index + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900 font-mono">{menu.label}</h4>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-50 text-teal-800 border border-teal-200">
                            {menu.badge}
                          </span>
                          {menu.isCustom && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-purple-50 text-purple-700 border border-purple-200">
                              Kustom
                            </span>
                          )}
                          <span className="text-[10px] font-mono text-slate-400 uppercase">
                            ({menu.section})
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">{menu.description}</p>
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex items-center gap-2 self-end md:self-auto">
                      {/* Reorder Buttons */}
                      <button
                        onClick={() => handleMoveMenu(index, 'up')}
                        disabled={index === 0}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 disabled:opacity-30 cursor-pointer"
                        title="Pindah ke Atas"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleMoveMenu(index, 'down')}
                        disabled={index === menusList.length - 1}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 disabled:opacity-30 cursor-pointer"
                        title="Pindah ke Bawah"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>

                      {/* Edit Button */}
                      <button
                        onClick={() => {
                          setEditingMenu(menu);
                          setMenuForm({ ...menu });
                          setShowAddMenuModal(true);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-medium flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      {/* Toggle Active Button */}
                      <button
                        onClick={() => handleToggleMenu(menu.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                          menu.enabled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                        }`}
                      >
                        {menu.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>{menu.enabled ? 'Aktif' : 'Nonaktif'}</span>
                      </button>

                      {/* Delete Custom Menu */}
                      {menu.isCustom && (
                        <button
                          onClick={() => handleDeleteMenu(menu.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                          title="Hapus Menu"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: PRESET & PROMPT AI ================= */}
      {activeTab === 'presets' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quick Prompts Manager (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-mono font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#006b5f]" />
                  <span>Kata Kunci Prompt Cepat</span>
                </h3>
                <span className="text-[11px] font-mono text-slate-500">{quickPromptsList.length} Kata Kunci</span>
              </div>

              {/* Add Prompt Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Tambahkan prompt sugesti baru..."
                  value={newPromptText}
                  onChange={(e) => setNewPromptText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddPrompt()}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-900"
                />
                <button
                  onClick={handleAddPrompt}
                  className="bg-[#006b5f] text-white px-3.5 py-2 rounded-xl text-xs font-mono font-bold hover:bg-[#005048] flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah</span>
                </button>
              </div>

              {/* List Prompts */}
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                {quickPromptsList.map((prompt, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-700 font-mono leading-relaxed">{prompt}</span>
                    <button
                      onClick={() => handleDeletePrompt(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sample Video Presets Manager (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-mono font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#006b5f]" />
                  <span>Template & Preset Video Unggulan</span>
                </h3>
                <button
                  onClick={() => setShowAddPresetModal(true)}
                  className="bg-[#006b5f] text-white px-3 py-1.5 rounded-xl text-xs font-mono font-bold hover:bg-[#005048] flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Preset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {presetsList.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                        {p.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-900 font-mono truncate">{p.title}</h4>
                      <button
                        onClick={() => handleDeletePreset(p.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2 font-mono">{p.prompt}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 4: PENGGUNA & KREDIT ================= */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-mono font-bold text-base text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#006b5f]" />
                  <span>Manajemen Pengguna & Alokasi Kredit</span>
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Atur saldo kredit AI, status keanggotaan PRO, atau tambahkan akun pengguna baru.
                </p>
              </div>

              <button
                onClick={() => setShowAddUserModal(true)}
                className="bg-[#006b5f] hover:bg-[#005048] text-white px-4 py-2 rounded-xl font-mono text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Pengguna</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 text-[11px]">
                    <th className="pb-3 font-semibold">PENGGUNA</th>
                    <th className="pb-3 font-semibold">EMAIL</th>
                    <th className="pb-3 font-semibold">ROLE</th>
                    <th className="pb-3 font-semibold">STATUS PRO</th>
                    <th className="pb-3 font-semibold">SALDO KREDIT</th>
                    <th className="pb-3 font-semibold text-right">AKSI KREDIT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 font-bold text-slate-900">
                        {u.username}
                        {u.username === 'Trayrone16' && (
                          <span className="ml-2 text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-bold">
                            ADMIN UTAMA
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 text-slate-600">{u.email}</td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          u.role === 'SUPER_ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <button
                          onClick={() => handleToggleProUser(u.id)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                            u.isPro ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {u.isPro ? 'PRO MEMBER' : 'FREE'}
                        </button>
                      </td>
                      <td className="py-3.5 font-bold text-teal-700">
                        <span className="flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 fill-teal-500 text-teal-600" />
                          {u.credits} Kredit
                        </span>
                      </td>
                      <td className="py-3.5 text-right space-x-1.5">
                        <button
                          onClick={() => handleAddCredits(u.id, 50)}
                          className="px-2 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-[11px] cursor-pointer"
                        >
                          +50
                        </button>
                        <button
                          onClick={() => handleAddCredits(u.id, 200)}
                          className="px-2 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-[11px] cursor-pointer"
                        >
                          +200
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: LOG & RIWAYAT VIDEO ================= */}
      {activeTab === 'videos' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-mono font-bold text-base text-slate-900 flex items-center gap-2">
                  <Film className="w-5 h-5 text-[#006b5f]" />
                  <span>Log & Riwayat Render Video Seluruh Sistem</span>
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Total {videoLogs.length} video tersimpan di Database Supabase.
                </p>
              </div>
            </div>

            {videoLogs.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
                <Film className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-mono text-slate-600 font-semibold">Belum ada video yang digenerate</p>
                <p className="text-[11px] font-mono text-slate-400 mt-1">Coba generate foto pertama di menu utama.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {videoLogs.map((vid) => (
                  <div key={vid.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900">
                      <img src={vid.imageSrc} alt="Preview" className="w-full h-full object-cover" />
                      <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                        {vid.duration}s • {vid.aspectRatio}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block">
                        ID: {vid.id}
                      </span>
                      <p className="text-xs text-slate-800 font-mono line-clamp-2 mt-1">
                        {vid.prompt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <span className="text-[10px] font-mono bg-teal-50 text-teal-800 px-2 py-0.5 rounded">
                        Motion: {vid.cameraMotion}
                      </span>
                      <button
                        onClick={() => onDeleteVideoLog(vid.id)}
                        className="text-rose-600 hover:text-rose-700 text-xs font-mono flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 6: AI ENGINE & SUPABASE ================= */}
      {activeTab === 'system' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100">
                <h3 className="font-mono font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#006b5f]" />
                  <span>Parameter AI Engine & Kuota Sistem</span>
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Model Mesin AI Default
                  </label>
                  <select
                    value={systemForm.defaultModel}
                    onChange={(e) => setSystemForm({ ...systemForm, defaultModel: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-900"
                  >
                    <option value="v2-turbo">Sulap Diffusion V2.4 Turbo (Cepat & Halus - Rekomendasi)</option>
                    <option value="v3-ultra">Sulap Cinematic V3.0 Ultra (Detail Ekstrem 4K)</option>
                    <option value="v1-stable">Sulap Classic V1.8 (Hemat Bandwidth)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                      Kredit Gratis Harian
                    </label>
                    <input
                      type="number"
                      value={systemForm.freeDailyCredits}
                      onChange={(e) => setSystemForm({ ...systemForm, freeDailyCredits: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                      Biaya Kredit Per Video
                    </label>
                    <input
                      type="number"
                      value={systemForm.costPerGeneration}
                      onChange={(e) => setSystemForm({ ...systemForm, costPerGeneration: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                    Harga Langganan PRO Bulanan (IDR)
                  </label>
                  <input
                    type="number"
                    value={systemForm.proPriceMonthlyIDR}
                    onChange={(e) => setSystemForm({ ...systemForm, proPriceMonthlyIDR: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-900"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={handleSaveSystem}
                    className="bg-[#006b5f] text-white px-5 py-2.5 rounded-xl font-mono text-xs font-bold hover:bg-[#005048] flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Konfigurasi Sistem</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <Database className="w-4 h-4 text-emerald-600" />
                <h3 className="font-mono font-bold text-sm text-slate-900">Koneksi Database Supabase</h3>
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-emerald-900">Cloud PostgreSQL</span>
                  <span className="text-[10px] font-mono bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                    Connected
                  </span>
                </div>
                <p className="text-[11px] font-mono text-emerald-800 break-all">
                  {SUPABASE_URL}
                </p>
              </div>

              <p className="text-xs font-mono text-slate-600 leading-relaxed">
                Database Supabase otomatis mengarsipkan setiap video hasil generate, profil pengguna, dan template preset.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT MENU ================= */}
      {showAddMenuModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddMenuModal(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-200 space-y-4">
            <h3 className="font-mono font-bold text-base text-slate-900">
              {editingMenu ? 'Edit Pengaturan Menu' : 'Tambah Halaman / Menu Baru'}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Judul / Label Menu</label>
                <input
                  type="text"
                  value={menuForm.label || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, label: e.target.value })}
                  placeholder="Contoh: Video Animasi 3D..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Deskripsi Singkat</label>
                <input
                  type="text"
                  value={menuForm.description || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                  placeholder="Deskripsi fungsi halaman..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={menuForm.badge || ''}
                    onChange={(e) => setMenuForm({ ...menuForm, badge: e.target.value })}
                    placeholder="BARU / PRO / HOT"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Kategori Bagian</label>
                  <select
                    value={menuForm.section || 'main'}
                    onChange={(e) => setMenuForm({ ...menuForm, section: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                  >
                    <option value="main">Menu Utama</option>
                    <option value="usecase">Use Cases</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Konten Halaman Kustom</label>
                <textarea
                  rows={3}
                  value={menuForm.customContent || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, customContent: e.target.value })}
                  placeholder="Deskripsi atau petunjuk isi halaman..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowAddMenuModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleSaveMenuModal}
                className="px-5 py-2 bg-[#006b5f] text-white rounded-xl text-xs font-mono font-bold hover:bg-[#005048] cursor-pointer"
              >
                Simpan Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD PRESET ================= */}
      {showAddPresetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddPresetModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-200 space-y-4">
            <h3 className="font-mono font-bold text-base text-slate-900">Tambah Preset Foto ke Video</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Judul Preset</label>
                <input
                  type="text"
                  value={presetForm.title || ''}
                  onChange={(e) => setPresetForm({ ...presetForm, title: e.target.value })}
                  placeholder="Contoh: Video Model Busana..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">URL Gambar Contoh</label>
                <input
                  type="text"
                  value={presetForm.image || ''}
                  onChange={(e) => setPresetForm({ ...presetForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Prompt Rekomendasi</label>
                <textarea
                  rows={2}
                  value={presetForm.prompt || ''}
                  onChange={(e) => setPresetForm({ ...presetForm, prompt: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowAddPresetModal(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-600">Batal</button>
              <button onClick={handleSavePresetModal} className="px-5 py-2 bg-[#006b5f] text-white rounded-xl text-xs font-mono font-bold">Simpan Preset</button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD USER ================= */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddUserModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-200 space-y-4">
            <h3 className="font-mono font-bold text-base text-slate-900">Tambah Akun Pengguna</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Username</label>
                <input
                  type="text"
                  value={userForm.username}
                  onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                  placeholder="Username pengguna..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  placeholder="user@gmail.com..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-700 font-semibold mb-1">Saldo Awal Kredit</label>
                <input
                  type="number"
                  value={userForm.credits}
                  onChange={(e) => setUserForm({ ...userForm, credits: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowAddUserModal(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-600">Batal</button>
              <button onClick={handleSaveUserModal} className="px-5 py-2 bg-[#006b5f] text-white rounded-xl text-xs font-mono font-bold">Tambah Akun</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
