import { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import {
  addTechItem,
  deleteMetric,
  deleteTechItem,
  upsertMetric,
} from '../../lib/portfolioService';

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'AI & Bots', 'Cloud'];
const ACCENTS = ['indigo', 'emerald', 'amber'];

export function StackMetricsTab({
  techStack,
  setTechStack,
  metrics,
  setMetrics,
  onNotify,
}) {
  const [newTechName, setNewTechName] = useState('');
  const [newTechCat, setNewTechCat] = useState('Frontend');

  const [newMetricVal, setNewMetricVal] = useState('');
  const [newMetricLabel, setNewMetricLabel] = useState('');
  const [newMetricAccent, setNewMetricAccent] = useState('indigo');

  const handleAddTech = async (e) => {
    e.preventDefault();
    if (!newTechName.trim()) return;
    try {
      const created = await addTechItem({
        name: newTechName.trim(),
        category: newTechCat,
        sort_order: techStack.length + 1,
      });
      setTechStack((prev) => [...prev, created]);
      setNewTechName('');
      onNotify("Texnologiya qo'shildi!", 'success');
    } catch (err) {
      onNotify(err.message || "Qo'shishda xatolik.", 'error');
    }
  };

  const handleRemoveTech = async (id) => {
    try {
      await deleteTechItem(id);
      setTechStack((prev) => prev.filter((t) => t.id !== id));
      onNotify("Texnologiya o'chirildi.", 'success');
    } catch (err) {
      onNotify(err.message || "O'chirishda xatolik.", 'error');
    }
  };

  const handleMetricChange = (id, field, value) => {
    setMetrics((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleSaveMetric = async (metric) => {
    try {
      const saved = await upsertMetric(metric);
      setMetrics((prev) => prev.map((m) => (m.id === saved.id ? saved : m)));
      onNotify('Ko‘rsatkich yangilandi!', 'success');
    } catch (err) {
      onNotify(err.message || 'Saqlashda xatolik.', 'error');
    }
  };

  const handleAddMetric = async (e) => {
    e.preventDefault();
    if (!newMetricVal.trim() || !newMetricLabel.trim()) return;
    try {
      const created = await upsertMetric({
        value: newMetricVal.trim(),
        label: newMetricLabel.trim(),
        accent: newMetricAccent,
        sort_order: metrics.length + 1,
      });
      setMetrics((prev) => [...prev, created]);
      setNewMetricVal('');
      setNewMetricLabel('');
      onNotify("Ko'rsatkich qo'shildi!", 'success');
    } catch (err) {
      onNotify(err.message || "Qo'shishda xatolik.", 'error');
    }
  };

  const handleDeleteMetric = async (id) => {
    try {
      await deleteMetric(id);
      setMetrics((prev) => prev.filter((m) => m.id !== id));
      onNotify("Ko'rsatkich o'chirildi.", 'success');
    } catch (err) {
      onNotify(err.message || "O'chirishda xatolik.", 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* TECH STACK SECTION */}
      <section className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-base font-bold text-white">Texnologik Stek</h3>
          <p className="text-xs text-zinc-400">
            Bosh sahifada ko'rinadigan texnologiya teglarini boshqaring.
          </p>
        </div>

        <form onSubmit={handleAddTech} className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={newTechName}
            onChange={(e) => setNewTechName(e.target.value)}
            placeholder="Masalan: TypeScript"
            className="flex-1 min-w-[180px] rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white"
          />
          <select
            value={newTechCat}
            onChange={(e) => setNewTechCat(e.target.value)}
            className="rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-4 py-2.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Qo'shish</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {techStack.map((item) => (
            <div
              key={item.id}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A0A0C] border border-white/[0.1] pl-3.5 pr-2 py-1.5 text-xs text-zinc-200"
            >
              <span className="font-medium">{item.name}</span>
              <span className="text-[10px] text-zinc-500">({item.category})</span>
              <button
                type="button"
                onClick={() => handleRemoveTech(item.id)}
                className="p-1 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* METRICS SECTION */}
      <section className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-base font-bold text-white">Natijalar & Ko'rsatkichlar</h3>
          <p className="text-xs text-zinc-400">
            Statistika kartasidagi raqamlar va izohlarni yangilang.
          </p>
        </div>

        <div className="space-y-3">
          {metrics.map((m) => (
            <div
              key={m.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center rounded-xl bg-[#0A0A0C] border border-white/[0.08] p-3"
            >
              <input
                type="text"
                value={m.value}
                onChange={(e) => handleMetricChange(m.id, 'value', e.target.value)}
                className="sm:col-span-3 rounded-lg bg-[#141418] border border-white/[0.08] px-3 py-2 text-sm font-bold text-white"
              />
              <input
                type="text"
                value={m.label}
                onChange={(e) => handleMetricChange(m.id, 'label', e.target.value)}
                className="sm:col-span-5 rounded-lg bg-[#141418] border border-white/[0.08] px-3 py-2 text-sm text-zinc-200"
              />
              <select
                value={m.accent}
                onChange={(e) => handleMetricChange(m.id, 'accent', e.target.value)}
                className="sm:col-span-2 rounded-lg bg-[#141418] border border-white/[0.08] px-2.5 py-2 text-xs text-zinc-300"
              >
                {ACCENTS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <div className="sm:col-span-2 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSaveMetric(m)}
                  className="p-2 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 cursor-pointer"
                  title="Saqlash"
                >
                  <Save className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteMetric(m.id)}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                  title="O'chirish"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddMetric} className="flex flex-wrap gap-2.5 pt-2 border-t border-white/[0.06]">
          <input
            type="text"
            value={newMetricVal}
            onChange={(e) => setNewMetricVal(e.target.value)}
            placeholder="Qiymat (masalan: 24/7)"
            className="w-40 rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-3.5 py-2 text-sm text-white"
          />
          <input
            type="text"
            value={newMetricLabel}
            onChange={(e) => setNewMetricLabel(e.target.value)}
            placeholder="Izoh (masalan: Texnik qo'llab-quvvatlash)"
            className="flex-1 min-w-[180px] rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-3.5 py-2 text-sm text-white"
          />
          <select
            value={newMetricAccent}
            onChange={(e) => setNewMetricAccent(e.target.value)}
            className="rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-3 py-2 text-sm text-white"
          >
            {ACCENTS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold px-4 py-2 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Qo'shish</span>
          </button>
        </form>
      </section>
    </div>
  );
}
