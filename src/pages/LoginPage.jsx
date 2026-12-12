import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, AlertTriangle, Loader2 } from 'lucide-react';
import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabase';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        navigate('/admin', { replace: true });
      }
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isSupabaseConfigured || !supabase) {
      setError(
        "Supabase ulanmagan. Iltimos, .env faylida VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY qiymatlarini sozlang."
      );
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== ADMIN_EMAIL.toLowerCase()) {
      setError("Kirish faqat portfolio egasi uchun ruxsat etilgan.");
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (signInError) {
        setError("Email yoki parol noto'g'ri.");
        return;
      }

      if (data?.user?.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        await supabase.auth.signOut();
        setError("Ruxsat etilmagan foydalanuvchi.");
        return;
      }

      navigate('/admin', { replace: true });
    } catch {
      setError("Tizimga kirishda kutilmagan xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Portfolioga qaytish</span>
        </Link>

        <div className="rounded-3xl bg-[#141418] border border-white/[0.08] p-7 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Admin Kirish</h1>
            <p className="text-sm text-zinc-400">
              Portfolio ma'lumotlarini real vaqtda boshqarish uchun tizimga kiring.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 p-4 flex items-start gap-3 text-xs text-amber-200 leading-relaxed">
              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Hozircha <code className="font-mono-code">.env</code> da Supabase sozlanmagan.
                Haqiqiy autentifikatsiya uchun <code className="font-mono-code">VITE_SUPABASE_URL</code> va{' '}
                <code className="font-mono-code">VITE_SUPABASE_ANON_KEY</code> ni kiriting.
              </span>
            </div>
          )}

          {error && (
            <div className="rounded-2xl bg-red-500/10 border border-red-500/25 px-4 py-3 text-xs text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-medium text-zinc-300">
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hamidovahilola420@gmail.com"
                className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-xs font-medium text-zinc-300">
                Parol
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white text-sm font-semibold py-3 transition cursor-pointer"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{loading ? 'Tekshirilmoqda...' : 'Kirish'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
