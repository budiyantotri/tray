import React, { useEffect, useRef, useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2,
  Layers,
  Sparkles
} from 'lucide-react';
import { CameraMotionType, SubtitlePositionType, SubtitleStyleType } from '../types';

interface VideoPlayerCanvasProps {
  imageSrc: string;
  duration: number; // in seconds (3, 5, 10)
  cameraMotion: CameraMotionType;
  subtitleEnabled: boolean;
  subtitleText: string;
  subtitleStyle: SubtitleStyleType;
  subtitlePosition: SubtitlePositionType;
  aspectRatio: string;
  onRecordReady?: (blob: Blob) => void;
}

export const VideoPlayerCanvas: React.FC<VideoPlayerCanvasProps> = ({
  imageSrc,
  duration,
  cameraMotion,
  subtitleEnabled,
  subtitleText,
  subtitleStyle,
  subtitlePosition,
  aspectRatio,
  onRecordReady
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [particlesEnabled, setParticlesEnabled] = useState(true);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const isPlayingRef = useRef<boolean>(true);
  const durationMs = duration * 1000;

  // Sync isPlaying ref
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      imgRef.current = img;
      startTimeRef.current = performance.now();
      pausedTimeRef.current = 0;
      setCurrentTime(0);
      setIsPlaying(true);
    };
  }, [imageSrc]);

  // Handle animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Aspect ratio dimensions for canvas
    let targetWidth = 1080;
    let targetHeight = 1920; // default 9:16

    if (aspectRatio === '1:1') {
      targetWidth = 1080;
      targetHeight = 1080;
    } else if (aspectRatio === '16:9') {
      targetWidth = 1920;
      targetHeight = 1080;
    } else if (aspectRatio === '4:3') {
      targetWidth = 1440;
      targetHeight = 1080;
    } else if (aspectRatio === '3:4') {
      targetWidth = 1080;
      targetHeight = 1440;
    } else {
      // 9:16
      targetWidth = 1080;
      targetHeight = 1920;
    }

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    // Particles setup
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * targetWidth,
      y: Math.random() * targetHeight,
      size: Math.random() * 4 + 1.5,
      speedX: (Math.random() - 0.5) * 1.5,
      speedY: -(Math.random() * 1.8 + 0.5),
      alpha: Math.random() * 0.7 + 0.2,
      pulse: Math.random() * Math.PI * 2
    }));

    const render = (now: number) => {
      if (!imgRef.current) {
        animFrameIdRef.current = requestAnimationFrame(render);
        return;
      }

      const img = imgRef.current;

      // Calculate progress (0 to 1) based on duration and playbackSpeed
      let elapsed = 0;
      if (isPlayingRef.current) {
        elapsed = ((now - startTimeRef.current) * playbackSpeed) % durationMs;
        pausedTimeRef.current = elapsed;
      } else {
        elapsed = pausedTimeRef.current;
      }

      const progress = Math.min(1, Math.max(0, elapsed / durationMs));
      setCurrentTime(elapsed / 1000);

      ctx.clearRect(0, 0, targetWidth, targetHeight);

      if (showOriginal) {
        // Draw original static image centered
        drawCoverImage(ctx, img, 0, 0, targetWidth, targetHeight, 1, 0, 0);
      } else {
        // Compute camera transforms based on motion type
        let scale = 1.0;
        let offsetX = 0;
        let offsetY = 0;

        // Smooth easing function: easeInOutQuad
        const ease = progress < 0.5 
          ? 2 * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const maxOffset = 0.12; // 12% shift

        switch (cameraMotion) {
          case 'zoom-in':
            scale = 1.05 + ease * 0.25; // zooms from 1.05 to 1.30
            break;
          case 'tilt-up':
            scale = 1.15;
            offsetY = (1 - ease) * maxOffset * targetHeight * 0.6 - (maxOffset * targetHeight * 0.3);
            break;
          case 'tilt-down':
            scale = 1.15;
            offsetY = ease * maxOffset * targetHeight * 0.6 - (maxOffset * targetHeight * 0.3);
            break;
          case 'pan-left':
            scale = 1.15;
            offsetX = (1 - ease) * maxOffset * targetWidth * 0.8 - (maxOffset * targetWidth * 0.4);
            break;
          case 'pan-right':
            scale = 1.15;
            offsetX = ease * maxOffset * targetWidth * 0.8 - (maxOffset * targetWidth * 0.4);
            break;
          case 'auto':
          default:
            // Cinematic combination: slight zoom in + gentle sweep pan + subtle vertical float
            scale = 1.08 + Math.sin(progress * Math.PI) * 0.16;
            offsetX = Math.sin(progress * Math.PI * 2) * (maxOffset * targetWidth * 0.25);
            offsetY = Math.cos(progress * Math.PI * 2) * (maxOffset * targetHeight * 0.15);
            break;
        }

        // Draw image with calculated transform
        drawCoverImage(ctx, img, 0, 0, targetWidth, targetHeight, scale, offsetX, offsetY);

        // Draw cinematic shimmer / ambient light
        const lightGradient = ctx.createRadialGradient(
          targetWidth * 0.3 + Math.sin(progress * Math.PI) * 200,
          targetHeight * 0.2 + Math.cos(progress * Math.PI) * 150,
          20,
          targetWidth * 0.5,
          targetHeight * 0.5,
          targetWidth * 0.9
        );
        lightGradient.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        lightGradient.addColorStop(0.5, 'rgba(113, 248, 228, 0.03)');
        lightGradient.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
        ctx.fillStyle = lightGradient;
        ctx.fillRect(0, 0, targetWidth, targetHeight);

        // Draw floating ambient particles if enabled
        if (particlesEnabled) {
          ctx.save();
          particles.forEach((p) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.pulse += 0.05;

            if (p.y < 0) p.y = targetHeight;
            if (p.x < 0) p.x = targetWidth;
            if (p.x > targetWidth) p.x = 0;

            const alpha = p.alpha * (0.6 + Math.sin(p.pulse) * 0.4);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.shadowColor = 'rgba(113, 248, 228, 0.8)';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }

        // Subtle vignette
        const vignette = ctx.createRadialGradient(
          targetWidth / 2,
          targetHeight / 2,
          targetWidth * 0.3,
          targetWidth / 2,
          targetHeight / 2,
          targetWidth * 0.75
        );
        vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vignette.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, targetWidth, targetHeight);
      }

      // Draw Subtitle if enabled and provided
      if (subtitleEnabled && subtitleText.trim()) {
        drawSubtitleOverlay(
          ctx, 
          subtitleText.trim(), 
          targetWidth, 
          targetHeight, 
          subtitleStyle, 
          subtitlePosition
        );
      }

      // AI watermark / badge in top right corner
      ctx.save();
      ctx.font = '600 24px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 6;
      ctx.textAlign = 'right';
      ctx.fillText('✨ Sulap Video AI', targetWidth - 36, 54);
      ctx.restore();

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [
    durationMs, 
    cameraMotion, 
    subtitleEnabled, 
    subtitleText, 
    subtitleStyle, 
    subtitlePosition, 
    aspectRatio, 
    showOriginal, 
    playbackSpeed, 
    particlesEnabled
  ]);

  // Helper to draw image like CSS object-fit: cover with scale and offsets
  const drawCoverImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
    scale: number,
    offsetX: number,
    offsetY: number
  ) => {
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    let renderW = w;
    let renderH = h;
    let renderX = 0;
    let renderY = 0;

    if (imgRatio > canvasRatio) {
      renderH = h;
      renderW = h * imgRatio;
      renderX = (w - renderW) / 2;
    } else {
      renderW = w;
      renderH = w / imgRatio;
      renderY = (h - renderH) / 2;
    }

    ctx.save();
    ctx.translate(w / 2 + offsetX, h / 2 + offsetY);
    ctx.scale(scale, scale);
    ctx.translate(-w / 2, -h / 2);
    ctx.drawImage(img, renderX, renderY, renderW, renderH);
    ctx.restore();
  };

  // Helper to draw Subtitles
  const drawSubtitleOverlay = (
    ctx: CanvasRenderingContext2D,
    text: string,
    w: number,
    h: number,
    style: SubtitleStyleType,
    pos: SubtitlePositionType
  ) => {
    ctx.save();
    const fontSize = Math.max(28, Math.min(56, Math.floor(w * 0.042)));
    ctx.font = `700 ${fontSize}px "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Position coordinates
    let posY = h * 0.85; // default bot
    if (pos === 'top') {
      posY = h * 0.15;
    } else if (pos === 'mid') {
      posY = h * 0.50;
    }

    const posX = w / 2;
    const textMetrics = ctx.measureText(text);
    const textWidth = textMetrics.width;
    const paddingX = 32;
    const paddingY = 18;

    if (style === 'box') {
      // Box style: semi-transparent dark container with rounded rectangle
      const boxW = textWidth + paddingX * 2;
      const boxH = fontSize + paddingY * 2;
      const boxX = posX - boxW / 2;
      const boxY = posY - boxH / 2;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      const radius = 16;
      ctx.roundRect(boxX, boxY, boxW, boxH, radius);
      ctx.fill();

      // Border glow
      ctx.strokeStyle = 'rgba(113, 248, 228, 0.6)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, posX, posY);
    } else if (style === 'outline') {
      // Outline style: thick high-contrast black border
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = fontSize * 0.22;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, posX, posY);

      ctx.fillStyle = '#71f8e4'; // Glowing Mint text
      ctx.fillText(text, posX, posY);
    } else {
      // Clean style: clean bold white text with drop shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;

      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, posX, posY);
    }

    ctx.restore();
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      startTimeRef.current = performance.now() - (pausedTimeRef.current / playbackSpeed);
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetSeconds = parseFloat(e.target.value);
    const targetMs = targetSeconds * 1000;
    pausedTimeRef.current = targetMs;
    startTimeRef.current = performance.now() - (targetMs / playbackSpeed);
    setCurrentTime(targetSeconds);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine aspect ratio class for the preview container
  let containerAspectClass = 'aspect-[9/16] max-h-[560px]';
  if (aspectRatio === '1:1') containerAspectClass = 'aspect-square max-h-[540px]';
  if (aspectRatio === '16:9') containerAspectClass = 'aspect-video max-h-[460px]';
  if (aspectRatio === '4:3') containerAspectClass = 'aspect-[4/3] max-h-[500px]';
  if (aspectRatio === '3:4') containerAspectClass = 'aspect-[3/4] max-h-[540px]';

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full flex flex-col items-center justify-center bg-[#0b0f17] rounded-2xl overflow-hidden shadow-2xl group select-none"
    >
      {/* Video Canvas Element */}
      <div className={`relative flex items-center justify-center w-full ${containerAspectClass} transition-all duration-300`}>
        <canvas 
          ref={canvasRef}
          className="w-full h-full object-contain rounded-lg shadow-md cursor-pointer"
          onClick={togglePlay}
        />

        {/* Center Play/Pause Overlay Indicator when paused */}
        {!isPlaying && (
          <div 
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-xs cursor-pointer transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-teal-500/90 text-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
              <Play className="w-7 h-7 ml-1 fill-white" />
            </div>
          </div>
        )}
      </div>

      {/* Top Floating Control Badges */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="px-3 py-1 bg-black/70 backdrop-blur-md border border-white/10 text-[#71f8e4] rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#71f8e4] animate-ping" />
            AI Motion • {cameraMotion.toUpperCase()}
          </span>
          <span className="px-2.5 py-1 bg-black/70 backdrop-blur-md border border-white/10 text-white/80 rounded-full text-xs font-mono">
            {aspectRatio}
          </span>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          {/* Compare Original Button */}
          <button
            type="button"
            onMouseDown={() => setShowOriginal(true)}
            onMouseUp={() => setShowOriginal(false)}
            onTouchStart={() => setShowOriginal(true)}
            onTouchEnd={() => setShowOriginal(false)}
            className="px-3 py-1 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            title="Tahan untuk melihat foto asli sebelum AI"
          >
            <Layers className="w-3.5 h-3.5 text-[#71f8e4]" />
            <span>{showOriginal ? 'Foto Asli' : 'Bandingkan'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Floating Timeline / Controls Bar */}
      <div className="w-full bg-gradient-to-t from-black/95 via-black/80 to-transparent p-4 pt-6 flex flex-col gap-2.5 z-10">
        {/* Scrubber Progress Bar */}
        <div className="relative flex items-center group/scrubber">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.05}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#71f8e4] hover:h-2.5 transition-all"
          />
        </div>

        {/* Playback Controls Row */}
        <div className="flex items-center justify-between text-white text-xs font-mono">
          <div className="flex items-center gap-3">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="text-white hover:text-[#71f8e4] p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title={isPlaying ? 'Jeda' : 'Putar'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            {/* Reset Loop */}
            <button
              type="button"
              onClick={() => {
                startTimeRef.current = performance.now();
                pausedTimeRef.current = 0;
                setCurrentTime(0);
                setIsPlaying(true);
              }}
              className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Putar Ulang dari Awal"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Time Stamp */}
            <span className="text-slate-300 font-mono tracking-wider">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Speed Control */}
            <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10">
              {[0.5, 1, 2].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                    playbackSpeed === spd 
                      ? 'bg-[#71f8e4] text-[#00201c] font-bold' 
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Ambient Particle Toggle */}
            <button
              type="button"
              onClick={() => setParticlesEnabled(!particlesEnabled)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                particlesEnabled ? 'text-[#71f8e4] bg-white/10' : 'text-slate-400 hover:text-white'
              }`}
              title="Toggle Efek Partikel & Cahaya Sinematik"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Fullscreen Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Layar Penuh"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
