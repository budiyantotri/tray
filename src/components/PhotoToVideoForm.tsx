import React, { useRef, useState } from 'react';
import { 
  UploadCloud, 
  Info, 
  Square, 
  Smartphone, 
  Tv, 
  RotateCcw, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight, 
  ZoomIn, 
  Scan, 
  Sparkles,
  Image as ImageIcon,
  Trash2,
  HelpCircle
} from 'lucide-react';
import { 
  AspectRatioType, 
  CameraMotionType, 
  DurationType, 
  GenerationSettings, 
  SubtitlePositionType, 
  SubtitleStyleType 
} from '../types';
import { QUICK_PROMPTS, SAMPLE_PRESETS, SampleItem } from '../data/samples';

interface PhotoToVideoFormProps {
  settings: GenerationSettings;
  onChangeSettings: (updater: (prev: GenerationSettings) => GenerationSettings) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  onSelectSample: (sample: SampleItem) => void;
}

export const PhotoToVideoForm: React.FC<PhotoToVideoFormProps> = ({
  settings,
  onChangeSettings,
  onGenerate,
  isGenerating,
  onSelectSample
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showPromptInfo, setShowPromptInfo] = useState(false);
  const [showSubtitleInfo, setShowSubtitleInfo] = useState(false);
  const [showSamplePicker, setShowSamplePicker] = useState(false);

  // File upload handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar yang valid (PNG, JPG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onChangeSettings(prev => ({
        ...prev,
        imageSrc: result,
        imageName: file.name
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const removeImage = () => {
    onChangeSettings(prev => ({
      ...prev,
      imageSrc: null,
      imageName: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetCameraMotion = () => {
    onChangeSettings(prev => ({
      ...prev,
      cameraMotion: 'auto'
    }));
  };

  const aspectRatios: { id: AspectRatioType; label: string; icon?: React.ReactNode }[] = [
    { id: '1:1', label: '1:1', icon: <Square className="w-4 h-4" /> },
    { id: '9:16', label: '9:16', icon: <Smartphone className="w-4 h-4" /> },
    { id: '16:9', label: '16:9', icon: <Tv className="w-4 h-4" /> },
    { id: '4:3', label: '4:3' },
    { id: '3:4', label: '3:4' },
  ];

  const durations: DurationType[] = ['3s', '5s', '10s'];

  const cameraMotions: { id: CameraMotionType; label: string; icon: React.ReactNode }[] = [
    { id: 'tilt-up', label: 'Tilt Up', icon: <ArrowUp className="w-5 h-5" /> },
    { id: 'zoom-in', label: 'Zoom In', icon: <ZoomIn className="w-5 h-5" /> },
    { id: 'tilt-down', label: 'Tilt Down', icon: <ArrowDown className="w-5 h-5" /> },
    { id: 'pan-left', label: 'Pan L', icon: <ArrowLeft className="w-5 h-5" /> },
    { id: 'auto', label: 'Auto', icon: <Scan className="w-5 h-5" /> },
    { id: 'pan-right', label: 'Pan R', icon: <ArrowRight className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col gap-5.5">
      {/* Upload Zone */}
      <div className="flex flex-col gap-2">
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/png, image/jpeg, image/webp" 
          className="hidden" 
          onChange={handleFileChange}
        />

        {settings.imageSrc ? (
          <div className="relative rounded-2xl bg-[#eceef0] border border-[#bbcac6] p-3 flex items-center gap-4 overflow-hidden group">
            <div className="w-24 h-24 rounded-xl overflow-hidden bg-white flex-shrink-0 border border-slate-300 relative shadow-sm">
              <img 
                src={settings.imageSrc} 
                alt="Foto Terpilih" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-mono font-medium">
                  Foto Siap
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {settings.aspectRatio}
                </span>
              </div>
              <p className="font-semibold text-slate-800 text-sm truncate mt-1">
                {settings.imageName || 'Foto Kustom'}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-mono text-[#006b5f] hover:underline font-medium cursor-pointer"
                >
                  Ganti Foto
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={() => setShowSamplePicker(!showSamplePicker)}
                  className="text-xs font-mono text-slate-600 hover:text-[#006b5f] font-medium cursor-pointer"
                >
                  Pilih Contoh
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={removeImage}
              title="Hapus Foto"
              className="text-slate-400 hover:text-red-600 p-2 rounded-lg hover:bg-slate-200 transition-colors mr-1 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div
            id="drop-zone-upload"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 h-48 cursor-pointer transition-all group select-none ${
              isDragging 
                ? 'border-[#006b5f] bg-teal-50 scale-[1.01]' 
                : 'border-[#bbcac6] bg-[#eceef0] hover:border-[#006b5f] hover:bg-[#f2f4f6]'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3 shadow-xs group-hover:scale-110 transition-transform">
              <UploadCloud className="w-6 h-6 text-[#3c4947] group-hover:text-[#006b5f] transition-colors" />
            </div>
            <p className="text-[15px] text-[#3c4947] font-semibold text-center">
              Klik atau seret foto ke sini
            </p>
            <p className="text-[13px] text-[#6c7a77] mt-1 font-mono">
              PNG, JPG up to 10MB
            </p>
          </div>
        )}

        {/* Quick Sample Presets Toggle */}
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => setShowSamplePicker(!showSamplePicker)}
            className="text-[12px] font-mono text-[#006b5f] hover:text-[#005048] flex items-center gap-1 font-medium cursor-pointer hover:underline"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{showSamplePicker ? 'Tutup Contoh Foto' : '⚡ Gunakan Contoh Foto Siap Pakai'}</span>
          </button>
        </div>

        {/* Sample Photos Gallery Dropdown */}
        {showSamplePicker && (
          <div className="bg-[#f2f4f6] p-3 rounded-xl border border-[#e0e3e5] grid grid-cols-5 gap-2 animate-in fade-in duration-200">
            {SAMPLE_PRESETS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  onSelectSample(sample);
                  setShowSamplePicker(false);
                }}
                className="group relative rounded-lg overflow-hidden border border-slate-200 hover:border-[#006b5f] hover:ring-2 hover:ring-[#006b5f]/30 aspect-square transition-all cursor-pointer text-left"
                title={`${sample.title} (${sample.category})`}
              >
                <img 
                  src={sample.image} 
                  alt={sample.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-1">
                  <span className="text-[10px] text-white font-medium truncate">
                    {sample.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label 
            htmlFor="prompt-input"
            className="font-mono text-[13px] text-[#191c1e] font-semibold flex items-center gap-1.5"
          >
            <span>Instruksi Gerak (Opsional)</span>
            <button
              type="button"
              onClick={() => setShowPromptInfo(!showPromptInfo)}
              className="text-[#6c7a77] hover:text-[#006b5f] transition-colors cursor-pointer"
              title="Informasi Prompt"
            >
              <Info className="w-4 h-4" />
            </button>
          </label>
          <span className="text-[11px] font-mono text-slate-400">
            {settings.prompt.length}/200
          </span>
        </div>

        {showPromptInfo && (
          <div className="text-[12px] bg-teal-50 text-teal-900 border border-teal-200 p-2.5 rounded-lg font-sans">
            Jelaskan gaya gerakan seperti arah kamera, hembusan angin, pencahayaan sinematik, atau ekspresi objek foto.
          </div>
        )}

        <textarea
          id="prompt-input"
          value={settings.prompt}
          onChange={(e) => onChangeSettings(prev => ({ ...prev, prompt: e.target.value }))}
          maxLength={200}
          rows={3}
          placeholder="Kamera zoom in, angin bertiup halus..."
          className="w-full bg-[#ffffff] border border-[#e0e3e5] rounded-xl p-3.5 text-[14px] text-[#191c1e] placeholder:text-slate-400 focus:border-[#006b5f] focus:ring-2 focus:ring-[#006b5f]/20 transition-all resize-none shadow-xs"
        />

        {/* Quick prompt suggestion chips */}
        <div className="flex flex-wrap gap-1.5 mt-0.5">
          {QUICK_PROMPTS.slice(0, 3).map((promptSnippet, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChangeSettings(prev => ({ ...prev, prompt: promptSnippet }))}
              className="text-[11px] font-mono bg-[#eceef0] hover:bg-teal-50 hover:text-[#006b5f] text-slate-600 px-2.5 py-1 rounded-md transition-colors cursor-pointer truncate max-w-[200px]"
              title={promptSnippet}
            >
              + {promptSnippet}
            </button>
          ))}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="flex flex-col gap-2.5">
        <label className="font-mono text-[13px] text-[#191c1e] font-semibold">
          Aspect Ratio
        </label>
        <div className="flex flex-wrap gap-2">
          {aspectRatios.map((ar) => {
            const isSelected = settings.aspectRatio === ar.id;
            return (
              <button
                key={ar.id}
                type="button"
                id={`ratio-${ar.id.replace(':', '-')}`}
                onClick={() => onChangeSettings(prev => ({ ...prev, aspectRatio: ar.id }))}
                className={`px-4 py-2 rounded-lg font-mono text-[13px] flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#006b5f] bg-[#006b5f]/10 text-[#006b5f] font-bold shadow-xs'
                    : 'border border-[#e0e3e5] bg-[#ffffff] text-[#191c1e] hover:border-[#006b5f] hover:text-[#006b5f]'
                }`}
              >
                {ar.icon}
                <span>{ar.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Duration */}
      <div className="flex flex-col gap-2.5">
        <label className="font-mono text-[13px] text-[#191c1e] font-semibold">
          Durasi Video
        </label>
        <div className="flex gap-2">
          {durations.map((dur) => {
            const isSelected = settings.duration === dur;
            return (
              <button
                key={dur}
                type="button"
                id={`duration-${dur}`}
                onClick={() => onChangeSettings(prev => ({ ...prev, duration: dur }))}
                className={`flex-1 py-2 rounded-lg font-mono text-[13px] transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#006b5f] bg-[#006b5f]/10 text-[#006b5f] font-bold shadow-xs'
                    : 'border border-[#e0e3e5] bg-[#ffffff] text-[#191c1e] hover:border-[#006b5f] hover:text-[#006b5f]'
                }`}
              >
                {dur}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtitle / Teks Terjemahan (From Image 4 / HTML 2) */}
      <div className="flex flex-col gap-3.5 bg-[#f2f4f6] p-4 rounded-xl border border-[#e0e3e5]">
        <div className="flex justify-between items-center">
          <label className="font-mono text-[13px] text-[#191c1e] font-semibold flex items-center gap-2">
            <span>Subtitle / Teks Terjemahan</span>
            <button
              type="button"
              onClick={() => setShowSubtitleInfo(!showSubtitleInfo)}
              className="text-[#6c7a77] hover:text-[#006b5f] cursor-pointer"
              title="Informasi Subtitle"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={settings.subtitleEnabled}
              onChange={(e) => onChangeSettings(prev => ({ ...prev, subtitleEnabled: e.target.checked }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-[#e0e3e5] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#006b5f]"></div>
            <span className="ml-2 font-mono text-[12px] text-[#3c4947] font-medium">
              Aktifkan
            </span>
          </label>
        </div>

        {showSubtitleInfo && (
          <div className="text-[12px] bg-white text-slate-700 border border-slate-200 p-2.5 rounded-lg">
            Tambahkan teks subtitle atau caption promosi yang otomatis di-overlay ke video dengan animasi sinematik.
          </div>
        )}

        {settings.subtitleEnabled && (
          <div className="flex flex-col gap-3 animate-in fade-in duration-200">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[12px] text-[#3c4947] font-medium">
                Isi Teks Subtitle
              </label>
              <textarea
                value={settings.subtitleText}
                onChange={(e) => onChangeSettings(prev => ({ ...prev, subtitleText: e.target.value }))}
                rows={2}
                placeholder="Ketik teks yang ingin ditampilkan..."
                className="w-full bg-[#ffffff] border border-[#e0e3e5] rounded-lg p-2.5 text-[13px] text-[#191c1e] placeholder:text-slate-400 focus:border-[#006b5f] focus:ring-2 focus:ring-[#006b5f]/20 transition-all resize-none shadow-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Gaya Teks */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11.5px] text-[#3c4947] font-medium">
                  Gaya Teks
                </label>
                <div className="flex gap-1">
                  {(['clean', 'outline', 'box'] as SubtitleStyleType[]).map((style) => {
                    const isSelected = settings.subtitleStyle === style;
                    const labels: Record<SubtitleStyleType, string> = {
                      clean: 'Clean',
                      outline: 'Outline',
                      box: 'Box'
                    };
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => onChangeSettings(prev => ({ ...prev, subtitleStyle: style }))}
                        className={`flex-1 py-1.5 rounded font-mono text-[11px] transition-all cursor-pointer uppercase ${
                          isSelected
                            ? 'border-2 border-[#006b5f] bg-[#006b5f]/10 text-[#006b5f] font-bold'
                            : 'border border-[#e0e3e5] bg-[#ffffff] text-[#3c4947] hover:border-[#006b5f]'
                        }`}
                      >
                        {labels[style]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Posisi */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11.5px] text-[#3c4947] font-medium">
                  Posisi
                </label>
                <div className="flex gap-1">
                  {(['top', 'mid', 'bot'] as SubtitlePositionType[]).map((pos) => {
                    const isSelected = settings.subtitlePosition === pos;
                    const labels: Record<SubtitlePositionType, string> = {
                      top: 'Top',
                      mid: 'Mid',
                      bot: 'Bot'
                    };
                    return (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => onChangeSettings(prev => ({ ...prev, subtitlePosition: pos }))}
                        className={`flex-1 py-1.5 rounded font-mono text-[11px] transition-all cursor-pointer uppercase ${
                          isSelected
                            ? 'border-2 border-[#006b5f] bg-[#006b5f]/10 text-[#006b5f] font-bold'
                            : 'border border-[#e0e3e5] bg-[#ffffff] text-[#3c4947] hover:border-[#006b5f]'
                        }`}
                      >
                        {labels[pos]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Camera Motion */}
      <div className="flex flex-col gap-3 bg-[#f2f4f6] p-4 rounded-xl border border-[#e0e3e5]">
        <div className="flex justify-between items-center mb-1">
          <label className="font-mono text-[13px] text-[#191c1e] font-semibold">
            Gerakan Kamera
          </label>
          <button
            type="button"
            onClick={resetCameraMotion}
            className="text-xs text-[#006b5f] hover:text-[#005048] font-mono font-medium cursor-pointer hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {cameraMotions.map((motion) => {
            const isSelected = settings.cameraMotion === motion.id;
            return (
              <button
                key={motion.id}
                type="button"
                id={`camera-motion-${motion.id}`}
                onClick={() => onChangeSettings(prev => ({ ...prev, cameraMotion: motion.id }))}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#006b5f] bg-[#006b5f]/10 text-[#006b5f] font-bold shadow-xs'
                    : 'bg-[#ffffff] border border-[#e0e3e5] text-[#3c4947] hover:border-[#006b5f] hover:text-[#006b5f]'
                }`}
              >
                {motion.icon}
                <span className="text-[11px] font-mono font-medium">
                  {motion.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary CTA Button */}
      <button
        id="btn-generate-video-main"
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className={`w-full mt-2 bg-[#006b5f] text-white font-bold text-[16px] py-4 rounded-xl shadow-[0_4px_16px_rgba(0,107,95,0.25)] hover:bg-[#005048] hover:shadow-[0_6px_20px_rgba(0,107,95,0.35)] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
          isGenerating ? 'opacity-75 cursor-not-allowed' : ''
        }`}
      >
        <Sparkles className="w-5 h-5 fill-white animate-pulse" />
        <span>{isGenerating ? 'Menyulap Video AI...' : 'Generate Video'}</span>
      </button>
    </div>
  );
};
