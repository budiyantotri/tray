/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  AspectRatioType, 
  DurationType, 
  GeneratedVideoResult, 
  GenerationSettings, 
  NavTabType,
  AppConfig 
} from './types';
import { SAMPLE_PRESETS, SampleItem } from './data/samples';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { PhotoToVideoForm } from './components/PhotoToVideoForm';
import { VideoPreviewArea } from './components/VideoPreviewArea';
import { 
  NotificationsDrawer, 
  SettingsModal, 
  ShareModal, 
  UpgradeModal,
  DatabaseSchemaModal,
  HistoryDrawer
} from './components/Modals';
import { OtherViews } from './components/OtherViews';
import { AdminPortal } from './components/AdminPortal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { 
  fetchVideosFromSupabase, 
  saveVideoToSupabase, 
  deleteVideoFromSupabase 
} from './lib/supabase';
import {
  loadAppConfig,
  saveAppConfig,
  resetAppConfig,
  applyThemeVariables,
  getAdminSession,
  clearAdminSession
} from './lib/adminStore';

export default function App() {
  // App Config & Dynamic State
  const [appConfig, setAppConfig] = useState<AppConfig>(() => loadAppConfig());
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => Boolean(getAdminSession()));
  const [adminLoginModalOpen, setAdminLoginModalOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTabType>('foto-ke-video');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [databaseSchemaModalOpen, setDatabaseSchemaModalOpen] = useState(false);
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);
  const [creditCount, setCreditCount] = useState(85);

  // Apply visual theme variables whenever design config changes
  useEffect(() => {
    applyThemeVariables(appConfig.design);
  }, [appConfig.design]);

  // Supabase Stored Videos
  const [historyList, setHistoryList] = useState<GeneratedVideoResult[]>([]);

  // Load initial videos from Supabase
  useEffect(() => {
    async function loadSupabaseData() {
      try {
        const videos = await fetchVideosFromSupabase();
        setHistoryList(videos);
      } catch (err) {
        console.error('Failed to load videos from Supabase:', err);
      }
    }
    loadSupabaseData();
  }, []);

  // Form Settings State
  const [settings, setSettings] = useState<GenerationSettings>({
    imageSrc: null,
    imageName: null,
    prompt: '',
    aspectRatio: '9:16',
    duration: '3s',
    subtitleEnabled: false,
    subtitleText: '',
    subtitleStyle: 'clean',
    subtitlePosition: 'bot',
    cameraMotion: 'auto',
  });

  // Video Output & Generation State
  const [currentResult, setCurrentResult] = useState<GeneratedVideoResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationStepText, setGenerationStepText] = useState('');

  // Config Update Handler from Admin Portal
  const handleUpdateConfig = (newConfig: AppConfig) => {
    setAppConfig(newConfig);
    saveAppConfig(newConfig);
  };

  // Reset config to initial defaults
  const handleResetDefaults = () => {
    const freshConfig = resetAppConfig();
    setAppConfig(freshConfig);
  };

  // Admin Login success handler
  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setActiveTab('admin-portal');
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  // Admin Logout handler
  const handleLogoutAdmin = () => {
    clearAdminSession();
    setIsAdminLoggedIn(false);
    if (activeTab === 'admin-portal') {
      setActiveTab('foto-ke-video');
    }
  };

  // Open Admin Portal or Login Modal
  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setActiveTab('admin-portal');
    } else {
      setAdminLoginModalOpen(true);
    }
  };

  // Handle selecting a sample preset
  const handleSelectSample = (sample: SampleItem) => {
    setSettings(prev => ({
      ...prev,
      imageSrc: sample.image,
      imageName: `${sample.title} (${sample.category})`,
      prompt: sample.prompt,
      aspectRatio: sample.aspectRatio,
      cameraMotion: sample.cameraMotion,
      subtitleEnabled: Boolean(sample.subtitle),
      subtitleText: sample.subtitle || prev.subtitleText,
    }));
  };

  // Delete Video from Supabase
  const handleDeleteVideo = async (id: string) => {
    try {
      await deleteVideoFromSupabase(id);
      setHistoryList(prev => prev.filter(v => v.id !== id));
      if (currentResult?.id === id) {
        setCurrentResult(null);
      }
    } catch (err) {
      console.error('Error deleting video:', err);
    }
  };

  // Run AI Video Generation Pipeline
  const handleGenerateVideo = () => {
    if (isGenerating) return;

    // Switch to main tab if on another view
    if (activeTab !== 'foto-ke-video') {
      setActiveTab('foto-ke-video');
    }

    // If no image is uploaded, use the first sample preset
    let targetImageSrc = settings.imageSrc;
    let targetImageName = settings.imageName;
    if (!targetImageSrc) {
      const defaultSample = SAMPLE_PRESETS[0];
      targetImageSrc = defaultSample.image;
      targetImageName = `${defaultSample.title} (${defaultSample.category})`;
      setSettings(prev => ({
        ...prev,
        imageSrc: defaultSample.image,
        imageName: targetImageName,
        prompt: prev.prompt || defaultSample.prompt,
        subtitleText: prev.subtitleText || defaultSample.subtitle
      }));
    }

    setIsGenerating(true);
    setGenerationProgress(5);
    setGenerationStepText('Menganalisis fitur visual citra & segmentasi latar...');

    const durationSeconds = settings.duration === '10s' ? 10 : settings.duration === '5s' ? 5 : 3;

    // Simulation of multi-step AI video rendering stages
    const step1 = setTimeout(() => {
      setGenerationProgress(28);
      setGenerationStepText('Menghitung depth-map 3D & lintasan kamera...');
    }, 600);

    const step2 = setTimeout(() => {
      setGenerationProgress(58);
      setGenerationStepText('Merender interpolasi neural 60 FPS...');
    }, 1200);

    const step3 = setTimeout(() => {
      setGenerationProgress(84);
      setGenerationStepText('Menerapkan pencahayaan sinematik & subtitle overlay...');
    }, 1800);

    const step4 = setTimeout(() => {
      setGenerationProgress(100);
      setGenerationStepText('Menyimpan hasil ke database Supabase...');

      setTimeout(async () => {
        const newResult: GeneratedVideoResult = {
          id: `vid-${Date.now()}`,
          imageSrc: targetImageSrc!,
          prompt: settings.prompt,
          aspectRatio: settings.aspectRatio,
          duration: durationSeconds,
          cameraMotion: settings.cameraMotion,
          subtitleEnabled: settings.subtitleEnabled,
          subtitleText: settings.subtitleText,
          subtitleStyle: settings.subtitleStyle,
          subtitlePosition: settings.subtitlePosition,
          createdAt: new Date(),
        };

        setCurrentResult(newResult);
        setIsGenerating(false);
        setCreditCount(prev => Math.max(0, prev - (appConfig.system.creditsPerGeneration || 1)));

        // Save to Supabase Cloud Database
        try {
          await saveVideoToSupabase(newResult);
          setHistoryList(prev => [newResult, ...prev.filter(i => i.id !== newResult.id)]);
        } catch (dbErr) {
          console.error('Failed to persist to Supabase:', dbErr);
        }

        // Confetti celebration
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch {
          // ignore
        }
      }, 500);
    }, 2400);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(step4);
    };
  };

  const handleRegenerate = () => {
    handleGenerateVideo();
  };

  const handleUpgradeSuccess = () => {
    setCreditCount(9999);
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-[#f7f9fb] text-[#191c1e] font-sans min-h-screen flex selection:bg-teal-500 selection:text-white">
      {/* Fixed Left Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenUpgradeModal={() => setUpgradeModalOpen(true)}
        onOpenHistory={() => setHistoryDrawerOpen(true)}
        onOpenDatabaseSchema={() => setDatabaseSchemaModalOpen(true)}
        isMobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        config={appConfig}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminPortal={handleOpenAdmin}
        onOpenAdminLogin={() => setAdminLoginModalOpen(true)}
      />

      {/* Main Content Workspace Column */}
      <div className="flex-1 flex flex-col ml-0 md:ml-[280px] w-full md:w-[calc(100%-280px)] min-h-screen">
        {/* Top Navigation Bar */}
        <TopHeader
          onToggleMobileMenu={() => setMobileMenuOpen(prev => !prev)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenSettings={() => setSettingsModalOpen(true)}
          onOpenProfile={() => setUpgradeModalOpen(true)}
          onOpenHistory={() => setHistoryDrawerOpen(true)}
          onOpenDatabaseSchema={() => setDatabaseSchemaModalOpen(true)}
          onQuickGenerate={handleGenerateVideo}
          isGenerating={isGenerating}
          creditCount={creditCount}
          config={appConfig}
          isAdminLoggedIn={isAdminLoggedIn}
          onOpenAdminLogin={() => setAdminLoginModalOpen(true)}
          onOpenAdminPortal={handleOpenAdmin}
          onLogoutAdmin={handleLogoutAdmin}
        />

        {/* Workspace Canvas Body */}
        <main className="flex-1 p-4 md:p-8 bg-[#ffffff] overflow-y-auto">
          {activeTab === 'admin-portal' && isAdminLoggedIn ? (
            <AdminPortal
              config={appConfig}
              onUpdateConfig={handleUpdateConfig}
              onResetDefaults={handleResetDefaults}
              onExitAdmin={() => setActiveTab('foto-ke-video')}
              videoLogs={historyList}
              onDeleteVideoLog={handleDeleteVideo}
            />
          ) : activeTab === 'foto-ke-video' ? (
            <div className="max-w-7xl mx-auto">
              {/* Page Title & Hero */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
                <div>
                  <h1 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
                    {appConfig.design.heroTitle || 'Ubah Foto Jadi Video'}
                  </h1>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    {appConfig.design.heroSubtitle || 'Tersinkronisasi otomatis dengan Database Supabase Cloud'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDatabaseSchemaModalOpen(true)}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Skema Database</span>
                  </button>
                  <button
                    onClick={() => setHistoryDrawerOpen(true)}
                    className="px-3.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-mono rounded-lg font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Riwayat ({historyList.length})</span>
                  </button>
                </div>
              </div>

              {/* 12-Column Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Input & Settings (5 cols) */}
                <div className="lg:col-span-5">
                  <PhotoToVideoForm
                    settings={settings}
                    onChangeSettings={setSettings}
                    onGenerate={handleGenerateVideo}
                    isGenerating={isGenerating}
                    onSelectSample={handleSelectSample}
                  />
                </div>

                {/* Right Column: Preview & Player Area (7 cols) */}
                <div className="lg:col-span-7">
                  <VideoPreviewArea
                    currentResult={currentResult}
                    isGenerating={isGenerating}
                    generationProgress={generationProgress}
                    generationStepText={generationStepText}
                    onRegenerate={handleRegenerate}
                    onOpenShareModal={() => setShareModalOpen(true)}
                  />
                </div>
              </div>
            </div>
          ) : (
            <OtherViews
              activeTab={activeTab}
              onBackToMain={() => setActiveTab('foto-ke-video')}
              onOpenUpgrade={() => setUpgradeModalOpen(true)}
              config={appConfig}
            />
          )}
        </main>
      </div>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={adminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Modals & Drawers */}
      <UpgradeModal
        isOpen={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        onSuccessUpgrade={handleUpgradeSuccess}
      />

      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        onOpenDatabaseSchema={() => setDatabaseSchemaModalOpen(true)}
      />

      <NotificationsDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      <DatabaseSchemaModal
        isOpen={databaseSchemaModalOpen}
        onClose={() => setDatabaseSchemaModalOpen(false)}
      />

      <HistoryDrawer
        isOpen={historyDrawerOpen}
        onClose={() => setHistoryDrawerOpen(false)}
        historyList={historyList}
        onSelectVideo={(video) => {
          setCurrentResult(video);
          setSettings(prev => ({
            ...prev,
            imageSrc: video.imageSrc,
            prompt: video.prompt,
            aspectRatio: video.aspectRatio,
            cameraMotion: video.cameraMotion,
            subtitleEnabled: video.subtitleEnabled,
            subtitleText: video.subtitleText,
            subtitleStyle: video.subtitleStyle,
            subtitlePosition: video.subtitlePosition,
          }));
        }}
        onDeleteVideo={handleDeleteVideo}
      />
    </div>
  );
}


