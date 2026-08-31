-- ==============================================================================
-- SKEMA DATABASE SUPABASE: SULAP VIDEO AI
-- ==============================================================================
-- Jalankan skrip SQL ini di Supabase Dashboard -> SQL Editor
-- untuk membuat tabel, indeks, dan kebijakan keamanan (RLS).
-- ==============================================================================

-- 1. EXTENSIONS (UUID Generator)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL: user_profiles (Menyimpan profil pengguna, kuota kredit, status PRO)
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

-- 3. TABEL: video_generations (Menyimpan riwayat hasil video AI)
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

-- 4. TABEL: preset_templates (Koleksi inspirasi / preset bawaan)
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

-- 5. TABEL: system_notifications (Notifikasi & Pengumuman Sistem)
CREATE TABLE IF NOT EXISTS public.system_notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT DEFAULT 'all',
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- INDEXING UNTUK PERFORMA QUERY
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_video_generations_user_id ON public.video_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_video_generations_created_at ON public.video_generations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_preset_templates_category ON public.preset_templates(category);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Memberikan akses baca & tulis untuk anon / public client
-- ==============================================================================
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.preset_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_notifications ENABLE ROW LEVEL SECURITY;

-- Policy untuk user_profiles
CREATE POLICY "Allow public read access to user_profiles"
    ON public.user_profiles FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update to user_profiles"
    ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);

-- Policy untuk video_generations
CREATE POLICY "Allow public read access to video_generations"
    ON public.video_generations FOR SELECT USING (true);

CREATE POLICY "Allow public insert to video_generations"
    ON public.video_generations FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update/delete to video_generations"
    ON public.video_generations FOR ALL USING (true);

-- Policy untuk preset_templates
CREATE POLICY "Allow public read access to preset_templates"
    ON public.preset_templates FOR SELECT USING (true);

CREATE POLICY "Allow public insert to preset_templates"
    ON public.preset_templates FOR ALL USING (true);

-- Policy untuk system_notifications
CREATE POLICY "Allow public read access to system_notifications"
    ON public.system_notifications FOR SELECT USING (true);

-- ==============================================================================
-- SEED DATA AWAL (Inisialisasi Data Default)
-- ==============================================================================
INSERT INTO public.user_profiles (user_id, email, full_name, credits, is_pro)
VALUES ('guest_user', 'tr.onedesign2025@gmail.com', 'Kreator Sulap AI', 85, false)
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.preset_templates (id, title, category, image_url, prompt, aspect_ratio, camera_motion, subtitle)
VALUES
  ('preset-fashion', 'Model Busana Urban', 'Fashion', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', 'Model wanita berjalan pelan ke arah kamera, gaun kuning berkibar tertiup angin lembut sore hari.', '9:16', 'zoom-in', 'Koleksi Musim Panas Terbaru 2026 ✨'),
  ('preset-sneaker', 'Sepatu Sneakers 360', 'E-Commerce', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', 'Produk sepatu sneaker merah berputar perlahan 360 derajat di studio pencahayaan dramatis.', '1:1', 'auto', 'Diskon Spesial 50% Hari Ini! 👟'),
  ('preset-nature', 'Air Terjun Hutan Tropis', 'Landscape', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80', 'Air terjun deras mengalir dengan kabut halus naik ke udara dan dedaunan bergoyang alami.', '9:16', 'tilt-down', 'Pesona Alam Indonesia yang Memukau 🌿'),
  ('preset-burger', 'Burger Keju Meleleh', 'Kuliner', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', 'Uap panas mengepul dari burger gourmet dengan lelehan keju cheddar perlahan menetes.', '1:1', 'zoom-in', 'Sensasi Lezat di Setiap Gigitan 🍔'),
  ('preset-cyberpunk', 'Mobil Sport Futuristik', 'Sinematik', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80', 'Mobil sport mewah melaju di jalanan kota basah dengan pantulan lampu neon cyberpunk dramatis.', '16:9', 'pan-right', 'Masa Depan Kecepatan ⚡')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.system_notifications (title, description, is_read)
VALUES
  ('Database Supabase Terhubung', 'Proyek telah tersinkronisasi langsung dengan cloud database Supabase PostgreSQL.', false),
  ('Bonus 50 Kredit Harian', 'Kredit harian kamu telah diperbarui. Silakan nikmati generate sepuasnya!', false),
  ('Fitur Baru: Subtitle & Teks Terjemahan', 'Sekarang kamu bisa menambahkan subtitle otomatis dengan 3 gaya visual.', false)
ON CONFLICT DO NOTHING;
