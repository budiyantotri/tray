import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  KeyRound, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '../lib/adminStore';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (username: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        setIsLoading(false);
        onLoginSuccess(ADMIN_USERNAME);
        onClose();
      } else {
        setIsLoading(false);
        setError('Username atau Password Admin salah. Pastikan menggunakan kredensial yang tepat.');
      }
    }, 400);
  };

  const fillDefaultCredentials = () => {
    setUsername(ADMIN_USERNAME);
    setPassword(ADMIN_PASSWORD);
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-[#191c1e] text-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-700 animate-in fade-in zoom-in-95 duration-200">
        {/* Top decorative accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#006b5f] via-[#71f8e4] to-emerald-400" />
        
        {/* Header */}
        <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-[#71f8e4]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <span>Login Administrator</span>
                <span className="text-[10px] bg-teal-500/20 text-[#71f8e4] border border-teal-400/30 px-2 py-0.5 rounded-full font-mono">
                  SUPER ADMIN
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Akses penuh kelola desain, menu & isi aplikasi
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-start gap-2.5 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono font-medium text-slate-300 mb-1.5">
              Username Admin
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin..."
                required
                className="w-full bg-[#101418] border border-slate-700 focus:border-teal-400 focus:outline-hidden rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono font-medium text-slate-300 mb-1.5">
              Password Admin
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                required
                className="w-full bg-[#101418] border border-slate-700 focus:border-teal-400 focus:outline-hidden rounded-xl pl-10 pr-12 py-2.5 text-xs text-white placeholder-slate-500 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400 hover:text-slate-200 font-mono cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Quick Credential Helper Pill */}
          <div className="p-3 bg-[#202530] border border-slate-700/70 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-mono">Akun Admin Terdaftar:</span>
              <button
                type="button"
                onClick={fillDefaultCredentials}
                className="text-[#71f8e4] hover:underline font-mono text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Otomatis Isi</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11.5px] font-mono text-slate-300 bg-[#101418] p-2 rounded-lg border border-slate-800">
              <div>User: <span className="text-white font-bold">{ADMIN_USERNAME}</span></div>
              <div>Pass: <span className="text-white font-bold">{ADMIN_PASSWORD}</span></div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#006b5f] to-emerald-600 hover:from-[#00574d] hover:to-emerald-500 text-white font-mono font-semibold py-3 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                <span>Masuk ke Panel Admin</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
