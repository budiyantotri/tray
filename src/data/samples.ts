export interface SampleItem {
  id: string;
  title: string;
  category: string;
  image: string;
  prompt: string;
  aspectRatio: '1:1' | '9:16' | '16:9' | '4:3' | '3:4';
  cameraMotion: 'tilt-up' | 'zoom-in' | 'tilt-down' | 'pan-left' | 'auto' | 'pan-right';
  subtitle: string;
}

export const SAMPLE_PRESETS: SampleItem[] = [
  {
    id: 'sample-1',
    title: 'Model Fashion Hijab',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    prompt: 'Kamera zoom in perlahan, tatapan mata hidup, angin meniup rambut halus dengan pencahayaan golden hour dramatis',
    aspectRatio: '9:16',
    cameraMotion: 'zoom-in',
    subtitle: 'Koleksi Musim Panas 2026 - Tampil Percaya Diri'
  },
  {
    id: 'sample-2',
    title: 'Produk Serum Kecantikan',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    prompt: 'Kamera auto orbit 360, tetesan air berkilauan memantulkan cahaya kristal, latar belakang bokeh halus',
    aspectRatio: '1:1',
    cameraMotion: 'auto',
    subtitle: 'Kulit Glowing Alami dalam 7 Hari'
  },
  {
    id: 'sample-3',
    title: 'Kopi Espresso & Bakery',
    category: 'Banner Ads',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    prompt: 'Uap panas mengepul dari cangkir kopi, kamera tilt down dramatis menampilkan biji kopi panggang',
    aspectRatio: '16:9',
    cameraMotion: 'tilt-down',
    subtitle: 'Awali Harimu dengan Kesegaran Sejati'
  },
  {
    id: 'sample-4',
    title: 'Pemandangan Danau & Gunung',
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    prompt: 'Kamera pan kanan melintasi air danau yang tenang, awan bergerak lembut di atas puncak gunung',
    aspectRatio: '16:9',
    cameraMotion: 'pan-right',
    subtitle: 'Keindahan Alam Indonesia yang Memukau'
  },
  {
    id: 'sample-5',
    title: 'Sneakers Sporty Terkini',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    prompt: 'Kamera pan kiri cepat dengan efek floating sneaker, partikel debu neon dan pencahayaan studio',
    aspectRatio: '9:16',
    cameraMotion: 'pan-left',
    subtitle: 'Diskon Spesial 50% Akhir Pekan Ini!'
  }
];

export const QUICK_PROMPTS = [
  'Kamera zoom in halus, angin bertiup lembut',
  'Tilt up dramatis dengan pantulan cahaya sinematik',
  'Partikel debu emas melayang di udara',
  'Ekspresi tersenyum lembut & kedipan mata alami',
  'Efek slow motion 60fps dengan latar belakang dinamis',
  'Kamera pan lembut dari kiri ke kanan'
];
