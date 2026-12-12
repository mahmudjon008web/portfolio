import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  FolderKanban,
  Layers,
  LogOut,
  UserCog,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { fetchPortfolioData } from '../lib/portfolioService';
import { supabase } from '../lib/supabase';
import {
  DEFAULT_METRICS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_TECH_STACK,
} from '../data/defaultData';
import { ProfileTab } from '../components/admin/ProfileTab';
import { ProjectsTab } from '../components/admin/ProjectsTab';
import { StackMetricsTab } from '../components/admin/StackMetricsTab';

const TABS = [
  { id: 'profile', label: 'Profil & Hero', icon: UserCog },
  { id: 'projects', label: 'Loyihalar', icon: FolderKanban },
  { id: 'stack', label: 'Stek & Natijalar', icon: Layers },
];

export function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [techStack, setTechStack] = useState(DEFAULT_TECH_STACK);
  const [metrics, setMetrics] = useState(DEFAULT_METRICS);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchPortfolioData({ includeDrafts: true })
      .then((data) => {
        setProfile(data.profile);
        setProjects(data.projects);
        setTechStack(data.techStack);
        setMetrics(data.metrics);
      })
      .catch((err) => {
        notify(err.message || "Ma'lumotlarni yuklashda xatolik.", 'error');
      })
      .finally(() => setLoading(false));
  }, []);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0A0A0C]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Portfolio Admin Panel
            </h1>
            <p className="text-xs text-zinc-400">
              Barcha o'zgarishlar jonli tarzda asosiy sahifada aks etadi
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold px-4 py-2 transition"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Jonli ko'rish</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 text-xs sm:text-sm font-medium px-3.5 py-2 transition cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Chiqish</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md bg-[#141418] border-white/[0.12]">
          {toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          )}
          <span className={toast.type === 'error' ? 'text-red-200' : 'text-emerald-200'}>
            {toast.message}
          </span>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 rounded-2xl bg-[#141418] border border-white/[0.08] p-1.5 w-fit">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-indigo-500 text-white shadow'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Card */}
        <div className="rounded-3xl bg-[#141418] border border-white/[0.08] p-5 sm:p-8">
          {loading ? (
            <div className="py-12 text-center text-sm text-zinc-400">Yuklanmoqda...</div>
          ) : (
            <>
              {activeTab === 'profile' && (
                <ProfileTab profile={profile} onSaved={setProfile} onNotify={notify} />
              )}
              {activeTab === 'projects' && (
                <ProjectsTab
                  projects={projects}
                  setProjects={setProjects}
                  onNotify={notify}
                />
              )}
              {activeTab === 'stack' && (
                <StackMetricsTab
                  techStack={techStack}
                  setTechStack={setTechStack}
                  metrics={metrics}
                  setMetrics={setMetrics}
                  onNotify={notify}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
