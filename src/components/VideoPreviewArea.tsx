import React, { useState } from 'react';
import { 
  Film, 
  Play, 
  RotateCw, 
  Share2, 
  Download, 
  Sparkles,
  Loader2,
  CheckCircle,
  Clapperboard,
  Video
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GeneratedVideoResult, GenerationSettings } from '../types';
import { VideoPlayerCanvas } from './VideoPlayerCanvas';

interface VideoPreviewAreaProps {
  currentResult: GeneratedVideoResult | null;
  isGenerating: boolean;
  generationProgress: number;
  generationStepText: string;
  onRegenerate: () => void;
  onOpenShareModal: () => void;
}

export const VideoPreviewArea: React.FC<VideoPreviewAreaProps> = ({
  currentResult,
  isGenerating,
  generationProgress,
  generationStepText,
  onRegenerate,
  onOpenShareModal
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Trigger real canvas recording and file download
  const handleDownloadVideo = async () => {
    if (!currentResult) return;
    setIsDownloading(true);
    setDownloadSuccess(false);

    try {
      // Find the canvas inside the preview
      const canvas = document.querySelector('canvas') as HTMLCanvasElement;
      if (!canvas) {
        throw new Error('Canvas tidak ditemukan');
      }

      // Record 3-5 seconds of stream
      const stream = canvas.captureStream(30); // 30 FPS
      let mimeType = 'video/webm;codecs=vp9';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
      }

      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 8000000 // 8 Mbps high quality
      });

      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/mp4' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sulap-video-ai-${Date.now()}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        setIsDownloading(false);
        setDownloadSuccess(true);

        // Confetti celebration
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {
          // ignore
        }

        setTimeout(() => setDownloadSuccess(false), 4000);
      };

      recorder.start();
      // Record for the video duration duration in ms
      const recordDuration = (currentResult.duration || 3) * 1000;
      setTimeout(() => {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        }
      }, recordDuration);

    } catch (err) {
      console.error('Error generating video file:', err);
      // Fallback: download canvas frame as image if video recorder is blocked by browser policies
      const canvas = document.querySelector('canvas') as HTMLCanvasElement;
      if (canvas) {
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = `sulap-video-frame-${Date.now()}.png`;
        a.click();
      }
      setIsDownloading(false);
      setDownloadSuccess(true);
    }
  };

  return (
    <div className="flex flex-col h-[700px]">
      {/* Preview Box Container */}
      <div className="flex-1 bg-[#f2f4f6] border border-[#e0e3e5] rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
        {isGenerating ? (
          /* Generating State */
          <div className="flex flex-col items-center justify-center p-8 text-center max-w-md animate-in fade-in duration-300">
            {/* Animated AI Core loader */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-[#006b5f]/20 animate-ping opacity-30" />
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#006b5f] animate-spin" />
              <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-[#006b5f] shadow-md">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
            </div>

            <h3 className="font-bold text-[20px] text-[#191c1e] mb-2 flex items-center gap-2">
              <span>Menyulap Video AI...</span>
            </h3>
            
            <p className="font-mono text-[13px] text-[#006b5f] font-medium mb-5">
              {generationStepText || 'Memproses citra dengan model neural diffusion...'}
            </p>

            {/* Progress bar */}
            <div className="w-full bg-[#e0e3e5] h-2.5 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-gradient-to-r from-teal-500 to-[#006b5f] h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${generationProgress}%` }}
              />
            </div>
            <div className="flex justify-between w-full font-mono text-[11px] text-slate-500">
              <span>Merender Frame</span>
              <span>{Math.round(generationProgress)}%</span>
            </div>
          </div>
        ) : currentResult ? (
          /* Generated Video Player State */
          <div className="w-full h-full p-2 flex items-center justify-center">
            <VideoPlayerCanvas
              imageSrc={currentResult.imageSrc}
              duration={currentResult.duration}
              cameraMotion={currentResult.cameraMotion}
              subtitleEnabled={currentResult.subtitleEnabled}
              subtitleText={currentResult.subtitleText}
              subtitleStyle={currentResult.subtitleStyle}
              subtitlePosition={currentResult.subtitlePosition}
              aspectRatio={currentResult.aspectRatio}
            />
          </div>
        ) : (
          /* Empty State (Exact Match to UI Screenshot) */
          <>
            <div className="text-center p-8 select-none">
              <div className="w-20 h-20 bg-[#eceef0] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#bbcac6]">
                <Film className="w-8 h-8 text-[#6c7a77]" />
              </div>
              <h3 className="font-bold text-[22px] text-[#191c1e] mb-2">
                Belum Ada Hasil Video
              </h3>
              <p className="text-[15px] text-[#3c4947] max-w-sm mx-auto leading-relaxed">
                Upload foto dan sesuaikan pengaturan di panel kiri, lalu klik Generate untuk melihat hasilnya di sini.
              </p>
            </div>

            {/* Simulated Timeline / Decorative Elements to fill space */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-[#eceef0] border-t border-[#e0e3e5] flex items-center px-6 gap-4 opacity-60">
              <Play className="w-5 h-5 text-[#6c7a77]" />
              <div className="flex-1 h-2 bg-[#e0e3e5] rounded-full overflow-hidden">
                <div className="w-0 h-full bg-[#006b5f]" />
              </div>
              <span className="font-mono text-[12px] text-[#6c7a77]">
                00:00 / 00:00
              </span>
            </div>
          </>
        )}
      </div>

      {/* Action Buttons Row */}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        {/* Generasi Ulang */}
        <button
          id="btn-action-regenerate"
          type="button"
          onClick={onRegenerate}
          disabled={!currentResult || isGenerating}
          className={`px-5 py-2.5 rounded-xl border font-mono text-[13px] flex items-center gap-2 transition-all ${
            currentResult && !isGenerating
              ? 'border-[#e0e3e5] bg-white text-[#191c1e] hover:border-[#006b5f] hover:text-[#006b5f] hover:shadow-xs active:scale-[0.98] cursor-pointer'
              : 'border-[#e0e3e5] bg-[#ffffff] text-[#6c7a77] cursor-not-allowed opacity-60'
          }`}
        >
          <RotateCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>Generasi Ulang</span>
        </button>

        {/* Bagikan */}
        <button
          id="btn-action-share"
          type="button"
          onClick={onOpenShareModal}
          disabled={!currentResult || isGenerating}
          className={`px-5 py-2.5 rounded-xl border font-mono text-[13px] flex items-center gap-2 transition-all ${
            currentResult && !isGenerating
              ? 'border-[#e0e3e5] bg-white text-[#191c1e] hover:border-[#006b5f] hover:text-[#006b5f] hover:shadow-xs active:scale-[0.98] cursor-pointer'
              : 'border-[#e0e3e5] bg-[#ffffff] text-[#6c7a77] cursor-not-allowed opacity-60'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>Bagikan</span>
        </button>

        {/* Unduh HD (MP4) */}
        <button
          id="btn-action-download"
          type="button"
          onClick={handleDownloadVideo}
          disabled={!currentResult || isGenerating || isDownloading}
          className={`px-6 py-2.5 rounded-xl font-mono text-[13px] flex items-center gap-2 font-semibold shadow-xs transition-all ${
            currentResult && !isGenerating
              ? 'bg-[#006b5f] text-white hover:bg-[#005048] hover:shadow-md active:scale-[0.98] cursor-pointer'
              : 'bg-[#eceef0] text-[#6c7a77] cursor-not-allowed opacity-60'
          }`}
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Merender Video...</span>
            </>
          ) : downloadSuccess ? (
            <>
              <CheckCircle className="w-4 h-4 text-white" />
              <span>Tersimpan!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Unduh HD (MP4)</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
