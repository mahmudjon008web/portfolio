import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { BentoCard } from '../components/BentoCard';
import { LiveClock } from '../components/LiveClock';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { fetchPortfolioData } from '../lib/portfolioService';
import {
  DEFAULT_METRICS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_TECH_STACK,
} from '../data/defaultData';

export function HomePage() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [techStack, setTechStack] = useState(DEFAULT_TECH_STACK);
  const [metrics, setMetrics] = useState(DEFAULT_METRICS);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [activeProject, setActiveProject] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    let active = true;
    fetchPortfolioData({ includeDrafts: false })
      .then((data) => {
        if (!active) return;
        setProfile(data.profile);
        setProjects(data.projects);
        setTechStack(data.techStack);
        setMetrics(data.metrics);
      })
      .catch((err) => {
        console.error('Portfolio ma’lumotlarini yuklashda xatolik:', err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(techStack.map((t) => t.category).filter(Boolean)));
    return ['Barchasi', ...unique];
  }, [techStack]);

  const filteredTech = useMemo(() => {
    if (selectedCategory === 'Barchasi') return techStack;
    return techStack.filter((item) => item.category === selectedCategory);
  }, [techStack, selectedCategory]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const projectGridCols =
    projects.length === 2 || projects.length === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6] relative overflow-x-hidden">
      {/* Ambient subtle radial glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-600/[0.08] blur-[140px]" />
        <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-emerald-500/[0.06] blur-[140px]" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* TOP BENTO GRID (Hero 2x2 + Status 1x1 + Metrics 1x1 + Tech Stack 2x1) */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* 1. HERO CARD (2x2) */}
          <BentoCard className="md:col-span-2 lg:col-span-2 lg:row-span-2 p-7 sm:p-9 flex flex-col justify-between min-h-[340px]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 border border-indigo-500/25 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
                <Terminal className="h-3.5 w-3.5" />
                <span>{profile.role}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.12]">
                  {profile.name}
                </h1>
                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                  {profile.tagline}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-5 py-3 shadow-lg shadow-indigo-500/20 transition"
              >
                <span>Loyihalarni ko'rish</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={profile.telegram_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-100 text-sm font-medium px-5 py-3 transition"
              >
                <Send className="h-4 w-4 text-emerald-400" />
                <span>Telegram orqali bog'lanish</span>
              </a>
            </div>
          </BentoCard>

          {/* 2. LIVE STATUS & LOCATION CARD (1x1) */}
          <BentoCard delay={0.05} className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1.5">
                  <span className="relative flex h-2.5 w-2.5">
                    {profile.is_available && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                        profile.is_available ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                  </span>
                  <span className="text-xs font-medium text-zinc-200">
                    {profile.is_available ? 'Faol' : 'Band'}
                  </span>
                </div>
                <LiveClock />
              </div>

              <div>
                <p className="text-sm font-semibold text-white leading-snug">
                  {profile.status_text}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-white/[0.07]">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                  Hozirgi fokus
                </p>
                <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-snug">
                  {profile.current_focus}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span>{profile.location}</span>
              </div>
            </div>
          </BentoCard>

          {/* 3. METRICS & EXPERIENCE CARD (1x1) */}
          <BentoCard delay={0.1} className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Natijalar & Tajriba
              </span>
              <Sparkles className="h-4 w-4 text-indigo-400" />
            </div>

            <div className="space-y-3">
              {metrics.map((m) => {
                const accentClass =
                  m.accent === 'emerald'
                    ? 'text-emerald-400'
                    : m.accent === 'amber'
                    ? 'text-amber-400'
                    : 'text-indigo-400';
                return (
                  <div
                    key={m.id}
                    className="flex items-baseline justify-between gap-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5"
                  >
                    <span className={`text-lg font-extrabold tracking-tight ${accentClass}`}>
                      {m.value}
                    </span>
                    <span className="text-xs text-zinc-400 text-right">{m.label}</span>
                  </div>
                );
              })}
            </div>
          </BentoCard>

          {/* 4. TECH STACK CARD (2x1) */}
          <BentoCard delay={0.15} className="md:col-span-2 lg:col-span-2 p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  Texnologik Stek
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.08]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filteredTech.map((tech) => (
                <span
                  key={tech.id}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-3 py-1.5 text-xs sm:text-sm font-medium text-zinc-200 transition"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  {tech.name}
                </span>
              ))}
            </div>
          </BentoCard>
        </section>

        {/* 5. FEATURED PROJECTS BENTO SECTION */}
        <section id="projects" className="space-y-4 scroll-mt-8">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Tanlangan Loyihalar
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Har bir kartani bosib to'liq Case Study (Muammo, Yechim, Natija) bilan tanishing
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1 text-xs text-zinc-400 font-mono-code">
              {loading ? 'Yuklanmoqda...' : `${projects.length} ta loyiha`}
            </span>
          </div>

          <div className={`grid ${projectGridCols} gap-4 sm:gap-5`}>
            {projects.map((project, idx) => (
              <BentoCard
                key={project.id}
                delay={0.05 * idx}
                onClick={() => setActiveProject(project)}
                className="flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Cover Preview */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#0D0E13] border-b border-white/[0.07]">
                    {project.cover_url ? (
                      <img
                        src={project.cover_url}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-indigo-500/20 via-[#141418] to-emerald-500/15" />
                    )}
                    <div className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity">
                      Case Study →
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {(project.tech_tags || []).slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center justify-between pt-3 border-t border-white/[0.07]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-medium text-zinc-400 hover:text-white transition cursor-pointer"
                    >
                      Batafsil
                    </button>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>
        </section>

        {/* BOTTOM BENTO ROW: Work Principles + Social & Contact */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* 6. WORK PRINCIPLES / ANTI-PORTFOLIO CARD */}
          <BentoCard delay={0.1} className="lg:col-span-2 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  Ish Tamoyillari
                </h2>
              </div>
              <span className="text-[11px] font-mono-code text-zinc-500">ANTI-PORTFOLIO</span>
            </div>

            <ul className="space-y-3">
              {(profile.principles || []).map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl bg-white/[0.025] border border-white/[0.06] px-4 py-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-sm text-zinc-200 leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* 7. SOCIAL & CONTACT CARD */}
          <BentoCard delay={0.15} className="lg:col-span-2 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Aloqa & Ijtimoiy Tarmoqlar
              </h2>
              <span className="text-xs text-zinc-500">Tezkor javob</span>
            </div>

            <div className="space-y-2.5">
              {/* Telegram */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.07] px-4 py-3 transition">
                <a
                  href={profile.telegram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <Send className="h-4 w-4 text-indigo-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[11px] text-zinc-500">Telegram</p>
                    <p className="text-sm font-medium text-white truncate">
                      {profile.telegram_handle}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('tg', profile.telegram_handle)}
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition cursor-pointer"
                  title="Nusxa olish"
                >
                  {copiedKey === 'tg' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.07] px-4 py-3 transition">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[11px] text-zinc-500">Email</p>
                    <p className="text-sm font-medium text-white truncate">{profile.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', profile.email)}
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition cursor-pointer"
                  title="Nusxa olish"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.07] px-4 py-3 transition">
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <Github className="h-4 w-4 text-zinc-300 shrink-0" />
                  <div className="truncate">
                    <p className="text-[11px] text-zinc-500">GitHub</p>
                    <p className="text-sm font-medium text-white truncate">
                      {profile.github_handle}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('gh', profile.github_url)}
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition cursor-pointer"
                  title="Nusxa olish"
                >
                  {copiedKey === 'gh' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </BentoCard>
        </section>

        {/* FOOTER WITH DISCRETE ADMIN LOCK */}
        <footer className="pt-4 pb-6 flex items-center justify-between text-xs text-zinc-500 border-t border-white/[0.06]">
          <span>
            © {new Date().getFullYear()} {profile.name}. Barcha huquqlar himoyalangan.
          </span>
          <Link
            to="/admin"
            aria-label="Admin panel"
            title="Admin panel"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-300 transition p-1.5 rounded-lg hover:bg-white/[0.04]"
          >
            <Lock className="h-3.5 w-3.5" />
          </Link>
        </footer>
      </main>

      {/* CASE STUDY MODAL */}
      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
