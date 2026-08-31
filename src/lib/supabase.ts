import { createClient } from '@supabase/supabase-js';
import { GeneratedVideoResult, AspectRatioType, CameraMotionType, SubtitleStyleType, SubtitlePositionType } from '../types';

// Supabase Configuration from Environment or provided credentials
export const SUPABASE_URL = 
  import.meta.env.VITE_SUPABASE_URL || 'https://jqipbfwyikwmnaciycxx.supabase.co';

export const SUPABASE_ANON_KEY = 
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxaXBiZnd5aWt3bW5hY2l5Y3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxNDIyODEsImV4cCI6MjEwMzcxODI4MX0.Rl6sMuGAqvf6cXK1nsMRScimRQyxMY7Nf8woh1ifNNQ';

// Initialize Supabase Client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export const GUEST_USER_ID = 'guest_user';

export interface DatabaseVideoRow {
  id: string;
  user_id: string;
  image_url: string;
  image_name?: string | null;
  prompt?: string | null;
  aspect_ratio: string;
  duration: number;
  camera_motion: string;
  subtitle_enabled: boolean;
  subtitle_text?: string | null;
  subtitle_style?: string | null;
  subtitle_position?: string | null;
  status: string;
  video_url?: string | null;
  created_at?: string;
}

export interface UserProfileRow {
  id?: string;
  user_id: string;
  email?: string;
  full_name?: string;
  credits: number;
  is_pro: boolean;
  avatar_url?: string;
}

/**
 * Check if connection to Supabase is active
 */
export async function testSupabaseConnection(): Promise<{ connected: boolean; message: string }> {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('count', { count: 'exact', head: true });

    if (error) {
      // If table does not exist yet, connection to Supabase endpoint itself is still reachable
      if (error.code === '42P01' || error.message.includes('relation') || error.message.includes('does not exist')) {
        return { 
          connected: true, 
          message: 'Terhubung ke Supabase (Tabel belum dibuat, jalankan skrip SQL skema)' 
        };
      }
      return { connected: false, message: `Error Supabase: ${error.message}` };
    }
    return { connected: true, message: 'Terhubung & Sinkron dengan Supabase' };
  } catch (err: any) {
    return { connected: false, message: err?.message || 'Gagal menghubungi server Supabase' };
  }
}

/**
 * Save newly generated video record to Supabase
 */
export async function saveVideoToSupabase(
  video: GeneratedVideoResult,
  userId: string = GUEST_USER_ID
): Promise<{ success: boolean; error?: string }> {
  try {
    const payload: DatabaseVideoRow = {
      id: video.id,
      user_id: userId,
      image_url: video.imageSrc,
      prompt: video.prompt,
      aspect_ratio: video.aspectRatio,
      duration: video.duration,
      camera_motion: video.cameraMotion,
      subtitle_enabled: video.subtitleEnabled,
      subtitle_text: video.subtitleText,
      subtitle_style: video.subtitleStyle,
      subtitle_position: video.subtitlePosition,
      status: 'completed',
      created_at: video.createdAt ? video.createdAt.toISOString() : new Date().toISOString(),
    };

    const { error } = await supabase
      .from('video_generations')
      .upsert(payload, { onConflict: 'id' });

    if (error) {
      console.warn('Supabase save warning:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.warn('Supabase save error:', err);
    return { success: false, error: err?.message };
  }
}

/**
 * Fetch video generation history from Supabase
 */
export async function fetchVideosFromSupabase(
  userId: string = GUEST_USER_ID
): Promise<GeneratedVideoResult[]> {
  try {
    const { data, error } = await supabase
      .from('video_generations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30);

    if (error || !data) {
      console.warn('Supabase fetch warning:', error?.message);
      return [];
    }

    return data.map((row: DatabaseVideoRow) => ({
      id: row.id,
      imageSrc: row.image_url,
      prompt: row.prompt || '',
      aspectRatio: (row.aspect_ratio as AspectRatioType) || '9:16',
      duration: row.duration || 3,
      cameraMotion: (row.camera_motion as CameraMotionType) || 'auto',
      subtitleEnabled: Boolean(row.subtitle_enabled),
      subtitleText: row.subtitle_text || '',
      subtitleStyle: (row.subtitle_style as SubtitleStyleType) || 'clean',
      subtitlePosition: (row.subtitle_position as SubtitlePositionType) || 'bot',
      createdAt: row.created_at ? new Date(row.created_at) : new Date(),
    }));
  } catch (err) {
    console.warn('Failed to fetch from Supabase:', err);
    return [];
  }
}

/**
 * Delete a video generation record from Supabase
 */
export async function deleteVideoFromSupabase(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('video_generations')
      .delete()
      .eq('id', id);
    return !error;
  } catch {
    return false;
  }
}

/**
 * Fetch or initialize user profile & credits in Supabase
 */
export async function fetchOrCreateUserProfile(
  userId: string = GUEST_USER_ID,
  defaultEmail: string = 'tr.onedesign2025@gmail.com'
): Promise<{ credits: number; isPro: boolean }> {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('credits, is_pro')
      .eq('user_id', userId)
      .single();

    if (data) {
      return { credits: data.credits, isPro: Boolean(data.is_pro) };
    }

    // If not found, attempt to insert default profile
    if (error && error.code === 'PGRST116') {
      await supabase.from('user_profiles').insert({
        user_id: userId,
        email: defaultEmail,
        full_name: 'Kreator Sulap AI',
        credits: 85,
        is_pro: false,
      });
    }

    return { credits: 85, isPro: false };
  } catch (err) {
    console.warn('Error with user profile in Supabase:', err);
    return { credits: 85, isPro: false };
  }
}

/**
 * Update user credits and Pro status in Supabase
 */
export async function updateUserProfileInSupabase(
  userId: string = GUEST_USER_ID,
  credits: number,
  isPro: boolean
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('user_profiles')
      .upsert({
        user_id: userId,
        credits,
        is_pro: isPro,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id' });

    return !error;
  } catch {
    return false;
  }
}

// SQL Schema for UI In-App Viewer & Copying
export const SUPABASE_SCHEMA_SQL = `-- SKEMA DATABASE SUPABASE: SULAP VIDEO AI
-- Jalankan di: Supabase Dashboard > SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TABEL: user_profiles
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT UNIQUE NOT NULL DEFAULT 'guest_user',
    email TEXT,
    full_name TEXT DEFAULT 'Kreator AI',
    credits INTEGER NOT NULL DEFAULT 85,
    is_pro BOOLEAN NOT NULL DEFAULT FALSE,
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. TABEL: video_generations
CREATE TABLE IF NOT EXISTS public.video_generations (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL DEFAULT 'guest_user',
    image_url TEXT NOT NULL,
    image_name TEXT,
    prompt TEXT,
    aspect_ratio VARCHAR(10) NOT NULL DEFAULT '9:16',
    duration INTEGER NOT NULL DEFAULT 3,
    camera_motion VARCHAR(20) NOT NULL DEFAULT 'auto',
    subtitle_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    subtitle_text TEXT,
    subtitle_style VARCHAR(20) DEFAULT 'clean',
    subtitle_position VARCHAR(20) DEFAULT 'bot',
    status VARCHAR(20) NOT NULL DEFAULT 'completed',
    video_url TEXT,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. TABEL: preset_templates
CREATE TABLE IF NOT EXISTS public.preset_templates (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    prompt TEXT NOT NULL,
    aspect_ratio VARCHAR(10) NOT NULL DEFAULT '9:16',
    camera_motion VARCHAR(20) NOT NULL DEFAULT 'auto',
    subtitle TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. TABEL: system_notifications
CREATE TABLE IF NOT EXISTS public.system_notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT DEFAULT 'all',
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- AKTIFKAN ROW LEVEL SECURITY (RLS)
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.preset_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to user_profiles" ON public.user_profiles FOR SELECT USING (true);
CREATE POLICY "Allow public insert/update to user_profiles" ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow public read access to video_generations" ON public.video_generations FOR SELECT USING (true);
CREATE POLICY "Allow public insert to video_generations" ON public.video_generations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update/delete to video_generations" ON public.video_generations FOR ALL USING (true);

CREATE POLICY "Allow public read access to preset_templates" ON public.preset_templates FOR SELECT USING (true);
CREATE POLICY "Allow public insert to preset_templates" ON public.preset_templates FOR ALL USING (true);

CREATE POLICY "Allow public read access to system_notifications" ON public.system_notifications FOR SELECT USING (true);
`;
