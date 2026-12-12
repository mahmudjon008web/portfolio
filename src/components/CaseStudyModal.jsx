import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink, Github, AlertCircle, Cpu, TrendingUp } from 'lucide-react';

export function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141418] border border-white/[0.12] shadow-2xl"
          >
            {/* Cover */}
            <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-[#0D0E13] border-b border-white/[0.08]">
              {project.cover_url ? (
                <img
                  src={project.cover_url}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-indigo-500/20 via-[#141418] to-emerald-500/15" />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Yopish"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-zinc-300 hover:text-white hover:bg-black/80 border border-white/10 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {(project.tech_tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Case Study Blocks */}
              <div className="grid gap-4">
                <div className="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-5">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <AlertCircle className="h-4 w-4" />
                    <span>Muammo (Problem)</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {project.problem || "Muammo tavsifi kiritilmagan."}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-indigo-500/20 p-5">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <Cpu className="h-4 w-4" />
                    <span>Yechim va Arxitektura (Solution)</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {project.solution || "Yechim tavsifi kiritilmagan."}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-emerald-500/20 p-5">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>Natija (Result)</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {project.result || "Natija tavsifi kiritilmagan."}
                  </p>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.08]">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-4 py-2.5 transition"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.1] text-zinc-200 text-sm font-medium px-4 py-2.5 transition"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
