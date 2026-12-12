import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabase';

export function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('checking'); // checking | allowed | denied

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setStatus('denied');
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const email = data?.session?.user?.email?.toLowerCase();
      setStatus(email === ADMIN_EMAIL.toLowerCase() ? 'allowed' : 'denied');
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const email = session?.user?.email?.toLowerCase();
      setStatus(email === ADMIN_EMAIL.toLowerCase() ? 'allowed' : 'denied');
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center text-zinc-400 text-sm">
        Sessiya tekshirilmoqda...
      </div>
    );
  }

  if (status === 'denied') {
    return <Navigate to="/login" replace />;
  }

  return children;
}
