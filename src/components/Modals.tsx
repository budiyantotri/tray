import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Sparkles, 
  Share2, 
  Copy, 
  CheckCheck, 
  Send, 
  Smartphone, 
  Instagram, 
  Twitter, 
  Sliders, 
  ShieldCheck, 
  CreditCard,
  Zap,
  Bell,
  Clock,
  Database,
  Table,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  Play,
  Film,
  ExternalLink
} from 'lucide-react';
import { GeneratedVideoResult } from '../types';
import { SUPABASE_URL, SUPABASE_SCHEMA_SQL, testSupabaseConnection } from '../lib/supabase';

/* Database Schema & Supabase Status Modal */
interface DatabaseSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DatabaseSchemaModal: React.FC<DatabaseSchemaModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ connected: boolean; message: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'tables' | 'sql' | 'instructions'>('tables');

  if (!isOpen) return null;

  const handleCopySQL = () => {
    navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    const result = await testSupabaseConnection();
    setTestResult(result);
    setTesting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200 flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#191c1e] text-white p-5 md:p-6 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-white">
                    Supabase PostgreSQL Database
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-semibold border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Terhubung
                  </span>
                </div>
                <p className="text-slate-400 text-xs font-mono mt-0.5 truncate max-w-md">
                  {SUPABASE_URL}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 mt-5">
            <button
              onClick={() => setActiveTab('tables')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'tables' ? 'bg-[#006b5f] text-white font-bold' : 'text-slate-400 hover:text-white bg-slate-800/60'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Struktur Tabel (4)</span>
            </button>
            <button
              onClick={() => setActiveTab('sql')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'sql' ? 'bg-[#006b5f] text-white font-bold' : 'text-slate-400 hover:text-white bg-slate-800/60'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Skrip SQL Skema</span>
            </button>
            <button
              onClick={() => setActiveTab('instructions')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'instructions' ? 'bg-[#006b5f] text-white font-bold' : 'text-slate-400 hover:text-white bg-slate-800/60'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Panduan Eksekusi</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 bg-slate-50 space-y-4">
          {/* Connection Test Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500">Status Endpoint:</span>
              <span className="text-xs font-mono font-bold text-slate-800 truncate max-w-xs">{SUPABASE_URL}</span>
            </div>
            <div className="flex items-center gap-2">
              {testResult && (
                <span className={`text-xs font-mono px-2 py-1 rounded-md flex items-center gap-1 ${
                  testResult.connected ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  {testResult.connected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                  {testResult.message}
                </span>
              )}
              <button
                onClick={handleTestConnection}
                disabled={testing}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testing ? 'animate-spin' : ''}`} />
                <span>{testing ? 'Menguji...' : 'Uji Koneksi'}</span>
              </button>
            </div>
          </div>

          {activeTab === 'tables' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Table 1: user_profiles */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-[#006b5f]" />
                    <h3 className="font-mono font-bold text-xs text-slate-900">public.user_profiles</h3>
                  </div>
                  <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Pengguna</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">Menyimpan profil kreator, saldo kredit AI, dan status langganan PRO.</p>
                <div className="space-y-1 font-mono text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="flex justify-between"><span>id</span><span className="text-slate-400">UUID (PK)</span></div>
                  <div className="flex justify-between"><span>user_id</span><span className="text-slate-400">TEXT (UNIQUE)</span></div>
                  <div className="flex justify-between"><span>email</span><span className="text-slate-400">TEXT</span></div>
                  <div className="flex justify-between"><span>credits</span><span className="text-slate-400">INTEGER DEFAULT 85</span></div>
                  <div className="flex justify-between"><span>is_pro</span><span className="text-slate-400">BOOLEAN DEFAULT FALSE</span></div>
                  <div className="flex justify-between"><span>created_at</span><span className="text-slate-400">TIMESTAMPTZ</span></div>
                </div>
              </div>

              {/* Table 2: video_generations */}
              <div className="bg-white p-4 rounded-xl border-2 border-teal-500/40 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-teal-600" />
                    <h3 className="font-mono font-bold text-xs text-slate-900">public.video_generations</h3>
                  </div>
                  <span className="text-[10px] font-mono bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded font-bold">Utama</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">Menyimpan riwayat hasil video AI, parameter prompt, aspek rasio, & subtitle.</p>
                <div className="space-y-1 font-mono text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="flex justify-between"><span>id</span><span className="text-slate-400">TEXT (PK)</span></div>
                  <div className="flex justify-between"><span>image_url</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>prompt</span><span className="text-slate-400">TEXT</span></div>
                  <div className="flex justify-between"><span>aspect_ratio</span><span className="text-slate-400">VARCHAR(10)</span></div>
                  <div className="flex justify-between"><span>duration</span><span className="text-slate-400">INTEGER</span></div>
                  <div className="flex justify-between"><span>camera_motion</span><span className="text-slate-400">VARCHAR(20)</span></div>
                  <div className="flex justify-between"><span>subtitle_text</span><span className="text-slate-400">TEXT</span></div>
                  <div className="flex justify-between"><span>status</span><span className="text-slate-400">VARCHAR(20)</span></div>
                </div>
              </div>

              {/* Table 3: preset_templates */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-[#006b5f]" />
                    <h3 className="font-mono font-bold text-xs text-slate-900">public.preset_templates</h3>
                  </div>
                  <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Preset</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">Menyimpan koleksi template inspirasi (Fashion, E-commerce, Landscape).</p>
                <div className="space-y-1 font-mono text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="flex justify-between"><span>id</span><span className="text-slate-400">TEXT (PK)</span></div>
                  <div className="flex justify-between"><span>title</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>category</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>image_url</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>prompt</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                </div>
              </div>

              {/* Table 4: system_notifications */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-[#006b5f]" />
                    <h3 className="font-mono font-bold text-xs text-slate-900">public.system_notifications</h3>
                  </div>
                  <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Notifikasi</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">Broadcast pengumuman sistem, bonus kredit, dan riwayat render.</p>
                <div className="space-y-1 font-mono text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="flex justify-between"><span>id</span><span className="text-slate-400">UUID (PK)</span></div>
                  <div className="flex justify-between"><span>title</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>description</span><span className="text-slate-400">TEXT NOT NULL</span></div>
                  <div className="flex justify-between"><span>is_read</span><span className="text-slate-400">BOOLEAN</span></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600 font-mono">
                  Skrip DDL SQL (Tabel, RLS Policies, Indexing, & Default Seed)
                </p>
                <button
                  onClick={handleCopySQL}
                  className="bg-[#006b5f] text-white px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium hover:bg-[#005048] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin ke Clipboard' : 'Salin Skrip SQL'}</span>
                </button>
              </div>

              <div className="relative bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-[11.5px] leading-relaxed overflow-x-auto max-h-96 border border-slate-800">
                <pre>{SUPABASE_SCHEMA_SQL}</pre>
              </div>
            </div>
          )}

          {activeTab === 'instructions' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">
                Cara Menjalankan Skrip di Dashboard Supabase:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700 leading-relaxed font-sans">
                <li>Buka dashboard proyek Supabase kamu di <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-[#006b5f] font-semibold underline inline-flex items-center gap-0.5">supabase.com/dashboard <ExternalLink className="w-3 h-3" /></a></li>
                <li>Pilih proyek dengan ID: <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-[#006b5f]">jqipbfwyikwmnaciycxx</code></li>
                <li>Klik menu <strong>SQL Editor</strong> di bilah navigasi sebelah kiri</li>
                <li>Klik tombol <strong>+ New query</strong></li>
                <li>Salin kode SQL dari tab <strong>Skrip SQL Skema</strong> di atas, lalu tempelkan ke editor</li>
                <li>Klik tombol hijau <strong>Run</strong> untuk mengeksekusi</li>
                <li>Semua tabel, indeks, dan aturan keamanan RLS akan aktif seketika!</li>
              </ol>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Row Level Security (RLS) Diaktifkan</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-mono font-medium hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

/* History Drawer */
interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  historyList: GeneratedVideoResult[];
  onSelectVideo: (video: GeneratedVideoResult) => void;
  onDeleteVideo: (id: string) => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  historyList,
  onSelectVideo,
  onDeleteVideo,
  onRefresh,
  isLoading
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-white shadow-2xl p-5 z-10 border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-[#006b5f]" />
            <h3 className="font-bold text-base text-slate-900">Riwayat Video (Supabase)</h3>
            <span className="px-2 py-0.5 bg-teal-50 text-teal-800 rounded-full text-xs font-mono font-bold border border-teal-200">
              {historyList.length}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onRefresh}
              className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
              title="Perbarui data dari Supabase"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer hover:bg-slate-100">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3.5">
          {historyList.length === 0 ? (
            <div className="text-center py-16 px-4">
              <Film className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="font-bold text-sm text-slate-800 mb-1">Belum Ada Video Tersimpan</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Setiap video yang kamu buat otomatis tersimpan ke database Supabase dan dapat diputar kembali kapan saja.
              </p>
            </div>
          ) : (
            historyList.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-slate-50 hover:bg-teal-50/40 rounded-xl border border-slate-200 transition-all flex gap-3 group"
              >
                {/* Thumbnail */}
                <div 
                  onClick={() => {
                    onSelectVideo(item);
                    onClose();
                  }}
                  className="w-20 h-24 rounded-lg bg-slate-800 overflow-hidden relative flex-shrink-0 cursor-pointer border border-slate-300"
                >
                  <img
                    src={item.imageSrc}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                  <span className="absolute bottom-1 right-1 bg-black/80 text-white font-mono text-[9px] px-1 py-0.2 rounded">
                    {item.duration}s
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="font-mono text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-semibold">
                        {item.aspectRatio}
                      </span>
                      <span className="font-mono text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.2 rounded font-semibold capitalize">
                        {item.cameraMotion}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 line-clamp-2 font-medium">
                      {item.prompt || 'Transformasi Sinematik Foto ke Video'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-200/60">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onSelectVideo(item);
                          onClose();
                        }}
                        className="text-xs font-mono text-[#006b5f] hover:underline font-semibold cursor-pointer"
                      >
                        Buka
                      </button>
                      <button
                        onClick={() => onDeleteVideo(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors cursor-pointer"
                        title="Hapus dari Supabase"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* Upgrade Pro Modal */
interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessUpgrade: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onSuccessUpgrade }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Header with teal gradient */}
        <div className="bg-[#191c1e] text-white p-6 pb-7 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/20 border border-teal-400/40 text-[#71f8e4] rounded-full text-xs font-mono font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SULAP VIDEO PRO</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white">
            Upgrade ke Sulap Video AI Pro
          </h2>
          <p className="text-slate-300 text-sm mt-1">
            Buka seluruh potensi kreativitas dengan render tak terbatas, resolusi 4K, dan durasi ekstra panjang.
          </p>

          {/* Billing Cycle Switcher */}
          <div className="mt-5 inline-flex p-1 bg-slate-800 rounded-xl border border-slate-700">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-[#006b5f] text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === 'yearly' ? 'bg-[#006b5f] text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Tahunan</span>
              <span className="px-1.5 py-0.2 bg-teal-400 text-slate-900 rounded text-[10px] font-bold">Hemat 30%</span>
            </button>
          </div>
        </div>

        {/* Content & Pricing Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50">
          {/* Plan Pro */}
          <div className="bg-white p-5 rounded-xl border-2 border-[#006b5f] shadow-md flex flex-col justify-between relative">
            <div className="absolute -top-3 right-4 px-2.5 py-0.5 bg-[#006b5f] text-white text-[11px] font-mono font-bold rounded-full">
              PALING POPULER
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">Pro Creator</h3>
              <div className="mt-2 mb-4">
                <span className="text-3xl font-extrabold text-[#006b5f]">
                  {billingCycle === 'yearly' ? 'Rp 69.000' : 'Rp 99.000'}
                </span>
                <span className="text-xs text-slate-500 font-mono"> / bulan</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#006b5f] flex-shrink-0" />
                  <span><strong>Unlimited</strong> AI Video Generation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#006b5f] flex-shrink-0" />
                  <span>Ekspor <strong>Ultra HD 4K 60FPS</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#006b5f] flex-shrink-0" />
                  <span>Durasi Panjang hingga <strong>30 Detik</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#006b5f] flex-shrink-0" />
                  <span><strong>Tanpa Watermark</strong> Logo</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#006b5f] flex-shrink-0" />
                  <span>Antrian Prioritas Server Turbo</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                onSuccessUpgrade();
                onClose();
              }}
              className="mt-6 w-full py-2.5 bg-[#006b5f] text-white font-bold text-sm rounded-xl hover:bg-[#005048] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Mulai Berlangganan</span>
            </button>
          </div>

          {/* Plan Enterprise / Team */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Studio Agency</h3>
              <div className="mt-2 mb-4">
                <span className="text-3xl font-extrabold text-slate-800">
                  {billingCycle === 'yearly' ? 'Rp 199.000' : 'Rp 279.000'}
                </span>
                <span className="text-xs text-slate-500 font-mono"> / bulan</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span>Semua fitur Pro Creator</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span>5 Akun Tim Kolaborasi</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span>Batch Video Generator (100+ Sekaligus)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span>API Akses & Webhook Komersial</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                onSuccessUpgrade();
                onClose();
              }}
              className="mt-6 w-full py-2.5 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-all cursor-pointer"
            >
              Hubungi Tim Sales
            </button>
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-200 text-center text-xs text-slate-500 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-teal-600" /> Garansi Uang Kembali 7 Hari</span>
          <span>•</span>
          <span className="flex items-center gap-1"><CreditCard className="w-4 h-4 text-teal-600" /> Pembayaran Aman QRIS / VA</span>
        </div>
      </div>
    </div>
  );
};

/* Share Modal */
interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = window.location.href;

  if (!isOpen) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#006b5f]" />
            <h3 className="font-bold text-lg text-slate-900">Bagikan Hasil Video</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 mb-4">
          Bagikan kreasi video AI kamu langsung ke media sosial atau salin tautan berikut.
        </p>

        {/* Copy Link Input */}
        <div className="flex items-center gap-2 mb-5">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 font-mono truncate"
          />
          <button
            onClick={copyToClipboard}
            className="bg-[#006b5f] text-white px-4 py-2.5 rounded-xl text-xs font-mono font-medium hover:bg-[#005048] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Tersalin' : 'Salin'}</span>
          </button>
        </div>

        {/* Social Share Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent('Lihat video hasil sulap AI yang menakjubkan ini: ' + shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
          >
            <Send className="w-5 h-5" />
            <span className="text-[11px] font-medium">WhatsApp</span>
          </a>
          <button
            onClick={copyToClipboard}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 transition-colors cursor-pointer"
          >
            <Instagram className="w-5 h-5" />
            <span className="text-[11px] font-medium">Reels/IG</span>
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Keren banget ubah foto jadi video bergerak pakai Sulap Video AI! Cek: ')}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors"
          >
            <Twitter className="w-5 h-5" />
            <span className="text-[11px] font-medium">Twitter / X</span>
          </a>
          <button
            onClick={copyToClipboard}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
          >
            <Smartphone className="w-5 h-5" />
            <span className="text-[11px] font-medium">TikTok</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* Settings Modal */
interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDatabaseSchema: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, 
  onClose,
  onOpenDatabaseSchema
}) => {
  const [quality, setQuality] = useState('1080p');
  const [aiEngine, setAiEngine] = useState('v2-turbo');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#006b5f]" />
            <h3 className="font-bold text-lg text-slate-900">Pengaturan Aplikasi</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-mono font-medium text-slate-700 mb-1.5">
              Resolusi Render Default
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['720p HD', '1080p FHD', '4K UHD'].map((res) => (
                <button
                  key={res}
                  onClick={() => setQuality(res)}
                  className={`py-2 rounded-lg font-mono text-center border transition-all cursor-pointer ${
                    quality === res 
                      ? 'border-2 border-[#006b5f] bg-teal-50 text-[#006b5f] font-bold' 
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono font-medium text-slate-700 mb-1.5">
              Mesin Neural Video
            </label>
            <select
              value={aiEngine}
              onChange={(e) => setAiEngine(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-mono"
            >
              <option value="v2-turbo">Sulap Diffusion V2.4 Turbo (Cepat & Halus)</option>
              <option value="v3-ultra">Sulap Cinematic V3.0 Ultra (Detail Ekstrem)</option>
              <option value="v1-stable">Sulap Classic V1.8 (Hemat Bandwidth)</option>
            </select>
          </div>

          {/* Supabase Database Connection Card in Settings */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Database className="w-4 h-4 text-emerald-600" />
                <span>Supabase PostgreSQL</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-semibold">
                Aktif
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono truncate">
              {SUPABASE_URL}
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenDatabaseSchema();
              }}
              className="w-full py-2 bg-white border border-slate-300 hover:border-teal-500 text-slate-800 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Table className="w-3.5 h-3.5 text-[#006b5f]" />
              <span>Lihat Skema Database & SQL</span>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#006b5f] text-white px-5 py-2 rounded-xl font-mono text-xs font-semibold hover:bg-[#005048] transition-colors cursor-pointer"
            >
              Simpan Pengaturan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Notifications Drawer */
interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'Database Supabase Terhubung',
      desc: 'Proyek telah tersinkronisasi langsung dengan cloud database Supabase PostgreSQL.',
      time: 'Baru saja',
      unread: true
    },
    {
      id: 2,
      title: 'Bonus 50 Kredit Harian',
      desc: 'Kredit harian kamu telah diperbarui. Silakan nikmati generate sepuasnya!',
      time: '2 jam lalu',
      unread: false
    },
    {
      id: 3,
      title: 'Fitur Baru: Subtitle & Teks Terjemahan',
      desc: 'Sekarang kamu bisa menambahkan subtitle otomatis dengan 3 gaya visual.',
      time: '1 hari lalu',
      unread: false
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-sm h-full bg-white shadow-2xl p-5 z-10 border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#006b5f]" />
            <h3 className="font-bold text-base text-slate-900">Notifikasi</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3.5 rounded-xl border transition-all ${
                n.unread ? 'bg-teal-50/70 border-teal-200' : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-xs text-slate-900">{n.title}</h4>
                {n.unread && <span className="w-2 h-2 rounded-full bg-teal-500" />}
              </div>
              <p className="text-[11.5px] text-slate-600 leading-relaxed mb-2">{n.desc}</p>
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {n.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
