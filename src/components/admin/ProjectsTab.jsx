import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteProject,
  uploadProjectCover,
  upsertProject,
} from '../../lib/portfolioService';

const EMPTY_PROJECT = {
  title: '',
  summary: '',
  problem: '',
  solution: '',
  result: '',
  cover_url: '',
  tech_tags: [],
  live_url: '',
  github_url: '',
  is_published: true,
};

export function ProjectsTab({ projects, setProjects, onNotify }) {
  const [editing, setEditing] = useState(null);
  const [tagsInput, setTagsInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    setEditing({ ...EMPTY_PROJECT, sort_order: projects.length + 1 });
    setTagsInput('');
  };

  const openEdit = (proj) => {
    setEditing({ ...proj });
    setTagsInput((proj.tech_tags || []).join(', '));
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadProjectCover(file);
      setEditing((prev) => ({ ...prev, cover_url: publicUrl }));
      onNotify('Rasm muvaffaqiyatli yuklandi!', 'success');
    } catch (err) {
      onNotify(err.message || 'Rasm yuklashda xatolik.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const parsedTags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const saved = await upsertProject({
        ...editing,
        tech_tags: parsedTags,
      });

      setProjects((prev) => {
        const exists = prev.some((p) => p.id === saved.id);
        const next = exists
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [...prev, saved];
        return next.sort((a, b) => a.sort_order - b.sort_order);
      });

      setEditing(null);
      onNotify('Loyiha saqlandi!', 'success');
    } catch (err) {
      onNotify(err.message || 'Loyihani saqlashda xatolik.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (proj) => {
    try {
      const saved = await upsertProject({ ...proj, is_published: !proj.is_published });
      setProjects((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      onNotify(
        saved.is_published ? 'Loyiha chop etildi.' : 'Loyiha qoralama holatiga o‘tkazildi.',
        'success'
      );
    } catch (err) {
      onNotify(err.message || 'Holatni o‘zgartirishda xatolik.', 'error');
    }
  };

  const handleMove = async (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= projects.length) return;

    const current = projects[index];
    const target = projects[targetIdx];

    try {
      const [updatedA, updatedB] = await Promise.all([
        upsertProject({ ...current, sort_order: target.sort_order }),
        upsertProject({ ...target, sort_order: current.sort_order }),
      ]);

      setProjects((prev) =>
        prev
          .map((p) =>
            p.id === updatedA.id ? updatedA : p.id === updatedB.id ? updatedB : p
          )
          .sort((a, b) => a.sort_order - b.sort_order)
      );
    } catch (err) {
      onNotify(err.message || 'Tartiblashda xatolik.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Ushbu loyihani o'chirmoqchimisiz?")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      onNotify("Loyiha o'chirildi.", 'success');
    } catch (err) {
      onNotify(err.message || "O'chirishda xatolik.", 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Loyihalar Boshqaruvi</h2>
          <p className="text-xs text-zinc-400">
            Loyihalarni qo'shing, tahrirlang, tartiblang yoki ko'rinishini boshqaring.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Yangi loyiha</span>
        </button>
      </div>

      {/* Project List */}
      <div className="space-y-3">
        {projects.map((proj, idx) => (
          <div
            key={proj.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="h-14 w-24 shrink-0 rounded-xl overflow-hidden bg-[#0A0A0C] border border-white/[0.08]">
                {proj.cover_url && (
                  <img
                    src={proj.cover_url}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white truncate">{proj.title}</h3>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      proj.is_published
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-zinc-700/50 text-zinc-400'
                    }`}
                  >
                    {proj.is_published ? 'Chop etilgan' : 'Qoralama'}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 truncate mt-1">{proj.summary}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleMove(idx, -1)}
                disabled={idx === 0}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] disabled:opacity-30 text-zinc-300 cursor-pointer"
                title="Yuqoriga"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleMove(idx, 1)}
                disabled={idx === projects.length - 1}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] disabled:opacity-30 text-zinc-300 cursor-pointer"
                title="Pastga"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleTogglePublish(proj)}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 cursor-pointer"
                title={proj.is_published ? 'Yashirish' : 'Chop etish'}
              >
                {proj.is_published ? <Eye className="h-4 w-4 text-emerald-400" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => openEdit(proj)}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-indigo-400 cursor-pointer"
                title="Tahrirlash"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(proj.id)}
                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                title="O'chirish"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#141418] border border-white/[0.12] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editing.id ? 'Loyihani tahrirlash' : 'Yangi loyiha qo‘shish'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-full bg-white/[0.05] text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">Loyiha nomi</label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">Qisqacha tavsif</label>
                <textarea
                  rows={2}
                  required
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                />
              </div>

              {/* Cover Upload + URL */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">
                  Muqova rasmi (URL yoki yuklash)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={editing.cover_url}
                    onChange={(e) => setEditing({ ...editing, cover_url: e.target.value })}
                    placeholder="https://... yoki /covers/..."
                    className="flex-1 min-w-[200px] rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                  <label className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] px-4 py-2.5 text-xs font-medium text-zinc-200 cursor-pointer">
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                    <span>{uploading ? 'Yuklanmoqda...' : 'Rasm yuklash'}</span>
                    <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">
                  Texnologiyalar (vergul bilan ajrating)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="React, Node.js, PostgreSQL"
                  className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">Live Demo URL</label>
                  <input
                    type="text"
                    value={editing.live_url}
                    onChange={(e) => setEditing({ ...editing, live_url: e.target.value })}
                    className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">GitHub URL</label>
                  <input
                    type="text"
                    value={editing.github_url}
                    onChange={(e) => setEditing({ ...editing, github_url: e.target.value })}
                    className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              {/* Case Study Fields */}
              <div className="pt-2 border-t border-white/[0.08] space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Case Study Tafsilotlari
                </p>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">Muammo (Problem)</label>
                  <textarea
                    rows={2}
                    value={editing.problem}
                    onChange={(e) => setEditing({ ...editing, problem: e.target.value })}
                    className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">
                    Yechim va Arxitektura (Solution)
                  </label>
                  <textarea
                    rows={2}
                    value={editing.solution}
                    onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                    className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">Natija (Result)</label>
                  <textarea
                    rows={2}
                    value={editing.result}
                    onChange={(e) => setEditing({ ...editing, result: e.target.value })}
                    className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3">
                <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.is_published}
                    onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                    className="rounded border-white/20 bg-black"
                  />
                  <span>Bosh sahifada ko'rsatish (Chop etish)</span>
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
