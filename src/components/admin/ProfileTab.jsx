import { useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { updateProfile } from '../../lib/portfolioService';

export function ProfileTab({ profile, onSaved, onNotify }) {
  const [form, setForm] = useState({
    ...profile,
    principles: Array.isArray(profile.principles) ? profile.principles : [],
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePrincipleChange = (idx, value) => {
    const next = [...form.principles];
    next[idx] = value;
    handleChange('principles', next);
  };

  const addPrinciple = () => {
    handleChange('principles', [...form.principles, '']);
  };

  const removePrinciple = (idx) => {
    handleChange(
      'principles',
      form.principles.filter((_, i) => i !== idx)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleaned = {
        ...form,
        principles: form.principles.map((p) => p.trim()).filter(Boolean),
      };
      const saved = await updateProfile(cleaned);
      onSaved(saved);
      onNotify('Profil muvaffaqiyatli yangilandi!', 'success');
    } catch (err) {
      onNotify(err.message || 'Saqlashda xatolik yuz berdi.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="To'liq ism" value={form.name} onChange={(v) => handleChange('name', v)} required />
        <Field label="Mutaxassislik (Role)" value={form.role} onChange={(v) => handleChange('role', v)} required />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-zinc-300">Hero Tagline / Bio</label>
        <textarea
          rows={3}
          required
          value={form.tagline}
          onChange={(e) => handleChange('tagline', e.target.value)}
          className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
        />
      </div>

      {/* Availability & Live Status */}
      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">Ish holati (Availability)</p>
            <p className="text-xs text-zinc-400">
              Yoqilgan bo'lsa yashil jonli indikator ko'rinadi, o'chirilganda band holati.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleChange('is_available', !form.is_available)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              form.is_available
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
            }`}
          >
            {form.is_available ? 'Ochiqman (Faol)' : 'Band'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Live Status matni"
            value={form.status_text}
            onChange={(v) => handleChange('status_text', v)}
          />
          <Field
            label="Hozirgi fokus"
            value={form.current_focus}
            onChange={(v) => handleChange('current_focus', v)}
          />
        </div>
        <Field label="Joylashuv" value={form.location} onChange={(v) => handleChange('location', v)} />
      </div>

      {/* Social Links */}
      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white">Ijtimoiy tarmoqlar va Aloqa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Telegram handle"
            value={form.telegram_handle}
            onChange={(v) => handleChange('telegram_handle', v)}
          />
          <Field
            label="Telegram URL"
            value={form.telegram_url}
            onChange={(v) => handleChange('telegram_url', v)}
          />
          <Field label="Email" value={form.email} onChange={(v) => handleChange('email', v)} />
          <Field
            label="GitHub ko'rinishi"
            value={form.github_handle}
            onChange={(v) => handleChange('github_handle', v)}
          />
          <Field
            label="GitHub URL"
            value={form.github_url}
            onChange={(v) => handleChange('github_url', v)}
          />
        </div>
      </div>

      {/* Work Principles */}
      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Ish Tamoyillari (Anti-Portfolio)</h3>
          <button
            type="button"
            onClick={addPrinciple}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Qo'shish</span>
          </button>
        </div>
        <div className="space-y-2.5">
          {form.principles.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handlePrincipleChange(idx, e.target.value)}
                className="flex-1 rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => removePrinciple(idx)}
                className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 transition cursor-pointer"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? 'Saqlanmoqda...' : "O'zgarishlarni saqlash"}</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, value, onChange, required = false }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-300">{label}</label>
      <input
        type="text"
        required={required}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-[#0A0A0C] border border-white/[0.1] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
      />
    </div>
  );
}
