import React, { useState } from 'react';
import { 
  Scaling, 
  Wand2, 
  Mic2, 
  Palette, 
  ShoppingCart, 
  Shirt, 
  TvMinimalPlay, 
  Sparkles, 
  ArrowLeft, 
  Upload, 
  Play, 
  Check, 
  Zap, 
  Volume2,
  Layers,
  FileText
} from 'lucide-react';
import { NavTabType, AppConfig } from '../types';

interface OtherViewProps {
  activeTab: NavTabType;
  onBackToMain: () => void;
  onOpenUpgrade: () => void;
  config: AppConfig;
}

export const OtherViews: React.FC<OtherViewProps> = ({
  activeTab,
  onBackToMain,
  onOpenUpgrade,
  config
}) => {
  const [selectedStyle, setSelectedStyle] = useState('Anime 3D');
  const [voiceActor, setVoiceActor] = useState('Sarah (Natural ID)');

  // Find dynamic menu in config
  const customMenuItem = config.menus.find(m => m.id === activeTab);

  const defaultViewsData: Record<string, { title: string; subtitle: string; icon: React.ReactNode; badge: string }> = {
    'perluas-video': {
      title: 'Perluas Video (Outpainting)',
      subtitle: 'Perluas rasio aspek video dari 9:16 menjadi 16:9 atau 1:1 tanpa memotong subjek utama menggunakan generatif AI.',
      icon: <Scaling className="w-7 h-7 text-[#006b5f]" />,
      badge: 'AI Outpainting'
    },
    'perbaiki-video': {
      title: 'Perbaiki Video & Upscale 4K',
      subtitle: 'Tingkatkan ketajaman frame, hilangkan noise, stabilkan getaran kamera, dan perbaiki pencahayaan secara otomatis.',
      icon: <Wand2 className="w-7 h-7 text-[#006b5f]" />,
      badge: 'Enhance & Upscale'
    },
    'lipsync-ai': {
      title: 'Lipsync AI & Voice Dubbing',
      subtitle: 'Sinkronkan gerakan bibir karakter foto/video dengan rekaman suara audio atau teks ucapan multi-bahasa.',
      icon: <Mic2 className="w-7 h-7 text-[#006b5f]" />,
      badge: 'Voice & Lip Motion'
    },
    'ganti-gaya': {
      title: 'Ganti Gaya Video (Style Transfer)',
      subtitle: 'Ubah visual video biasa menjadi animasi Studio Ghibli, 3D Pixar, Lukisan Minyak Sinematik, atau Cyberpunk.',
      icon: <Palette className="w-7 h-7 text-[#006b5f]" />,
      badge: 'Neural Style'
    },
    'ecommerce': {
      title: 'Solusi Video Produk E-Commerce',
      subtitle: 'Ubah foto produk statis menjadi video showcase dinamis 360 derajat siap tayang di TikTok Shop, Shopee, & Tokopedia.',
      icon: <ShoppingCart className="w-7 h-7 text-[#006b5f]" />,
      badge: 'E-commerce Toolkit'
    },
    'fashion': {
      title: 'Fashion & Model Runway Video',
      subtitle: 'Ciptakan video model berpose, efek kain bergerak ditiup angin, dan pencahayaan studio catwalk untuk katalog busana.',
      icon: <Shirt className="w-7 h-7 text-[#006b5f]" />,
      badge: 'Fashion Studio'
    },
    'banner-ads': {
      title: 'Video Iklan Banner & Story Ads',
      subtitle: 'Buat variasi video promosi dengan hook visual tinggi dan CTA otomatis untuk Instagram Ads, FB Ads, dan Google Ads.',
      icon: <TvMinimalPlay className="w-7 h-7 text-[#006b5f]" />,
      badge: 'Ads Generator'
    }
  };

  const current = defaultViewsData[activeTab] || {
    title: customMenuItem?.label || 'Halaman Kustom AI',
    subtitle: customMenuItem?.description || 'Fitur dan modul yang dikonfigurasi oleh Administrator.',
    icon: <Sparkles className="w-7 h-7 text-[#006b5f]" />,
    badge: customMenuItem?.badge || 'AI Kustom'
  };

  return (
    <div className="max-w-6xl mx-auto py-2 animate-in fade-in duration-200">
      {/* Back to Photo to Video button */}
      <button
        onClick={onBackToMain}
        className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-[#006b5f] mb-6 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Foto Jadi Video</span>
      </button>

      {/* Main Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-xs mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0">
              {current.icon}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-mono font-semibold mb-2">
                <Sparkles className="w-3 h-3 text-teal-600" />
                <span>{customMenuItem?.badge || current.badge}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                {customMenuItem?.label || current.title}
              </h1>
              <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed font-mono">
                {customMenuItem?.description || current.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenUpgrade}
            style={{ backgroundColor: config.design.primaryColor || '#006b5f' }}
            className="px-5 py-2.5 text-white text-xs font-mono font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Buka Semua Preset Pro</span>
          </button>
        </div>
      </div>

      {/* Custom Page Content if isCustom */}
      {customMenuItem?.isCustom ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <FileText className="w-5 h-5 text-teal-600" />
            <h3 className="font-mono font-bold text-base text-slate-900">Konten Halaman Kustom Admin</h3>
          </div>
          <div className="prose max-w-none text-slate-700 font-mono text-sm leading-relaxed whitespace-pre-wrap bg-slate-50 p-6 rounded-xl border border-slate-200">
            {customMenuItem.customContent || 'Halaman ini telah dikonfigurasi melalui Panel Admin Trayrone16.'}
          </div>
          <button
            onClick={onBackToMain}
            style={{ backgroundColor: config.design.primaryColor || '#006b5f' }}
            className="px-6 py-2.5 text-white font-mono text-xs font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Generator Utama</span>
          </button>
        </div>
      ) : (
        /* Interactive Tool Sandbox */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base mb-3 font-mono">
                Input Media & Konfigurasi
              </h3>

              {/* Upload Mockup */}
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 bg-slate-50 flex flex-col items-center justify-center text-center mb-5 hover:border-teal-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-slate-400 mb-2" />
                <p className="text-xs font-semibold text-slate-700 font-mono">Tarik dan lepas video atau foto di sini</p>
                <p className="text-[11px] font-mono text-slate-400 mt-1">MP4, MOV, PNG hingga 100MB</p>
              </div>

              {activeTab === 'ganti-gaya' && (
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-mono font-medium text-slate-700">Pilih Gaya Visual AI</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Anime 3D', 'Cinematic Film', 'Studio Ghibli', 'Cyberpunk', 'Claymation', 'Vintage 90s'].map((st) => (
                      <button
                        key={st}
                        onClick={() => setSelectedStyle(st)}
                        className={`p-2.5 rounded-lg border text-xs font-mono text-center transition-all cursor-pointer ${
                          selectedStyle === st ? 'border-2 border-[#006b5f] bg-teal-50 text-[#006b5f] font-bold' : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'lipsync-ai' && (
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="text-xs font-mono font-medium text-slate-700 block mb-1">Pilih Suara Narator</label>
                    <select 
                      value={voiceActor}
                      onChange={(e) => setVoiceActor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-800"
                    >
                      <option>Sarah (Natural Indonesian - Ramah)</option>
                      <option>Budi (Indonesian - Formal Berita)</option>
                      <option>Alex (English - Energetic Creator)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-mono font-medium text-slate-700 block mb-1">Teks Skrip Ucapan</label>
                    <textarea 
                      rows={3} 
                      defaultValue="Halo semuanya! Selamat datang di era baru kreasi video berbasis kecerdasan buatan." 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-sans resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onBackToMain}
              style={{ backgroundColor: config.design.primaryColor || '#006b5f' }}
              className="w-full mt-4 py-3 text-white font-mono text-xs font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>Jalankan Proses AI</span>
            </button>
          </div>

          {/* Live Preview Box */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col items-center justify-center text-center text-white relative overflow-hidden min-h-[420px]">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-slate-700 text-teal-400">
              <Play className="w-7 h-7 ml-0.5 fill-current" />
            </div>
            <h4 className="font-bold text-lg mb-1 font-mono">Pratinjau {customMenuItem?.badge || current.badge}</h4>
            <p className="text-xs text-slate-400 max-w-xs mb-6 font-mono">
              Hasil transformasi AI akan dirender dengan pipeline visual neural berkecepatan tinggi.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 border border-teal-500/30 text-[#71f8e4] rounded-full text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#71f8e4] animate-ping" />
              <span>Mesin GPU Siap</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

