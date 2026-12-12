import { supabase, isSupabaseConfigured } from './supabase';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_TECH_STACK,
  DEFAULT_METRICS,
} from '../data/defaultData';

export async function fetchPortfolioData({ includeDrafts = false } = {}) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      profile: DEFAULT_PROFILE,
      projects: includeDrafts
        ? DEFAULT_PROJECTS
        : DEFAULT_PROJECTS.filter((p) => p.is_published),
      techStack: DEFAULT_TECH_STACK,
      metrics: DEFAULT_METRICS,
      source: 'fallback',
    };
  }

  const [profileRes, projectsRes, techRes, metricsRes] = await Promise.all([
    supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
    includeDrafts
      ? supabase.from('projects').select('*').order('sort_order', { ascending: true })
      : supabase
          .from('projects')
          .select('*')
          .eq('is_published', true)
          .order('sort_order', { ascending: true }),
    supabase.from('tech_stack').select('*').order('sort_order', { ascending: true }),
    supabase.from('metrics').select('*').order('sort_order', { ascending: true }),
  ]);

  if (profileRes.error) throw profileRes.error;
  if (projectsRes.error) throw projectsRes.error;
  if (techRes.error) throw techRes.error;
  if (metricsRes.error) throw metricsRes.error;

  return {
    profile: profileRes.data || DEFAULT_PROFILE,
    projects: projectsRes.data?.length ? projectsRes.data : [],
    techStack: techRes.data?.length ? techRes.data : [],
    metrics: metricsRes.data?.length ? metricsRes.data : [],
    source: 'supabase',
  };
}

export async function updateProfile(payload) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const { data, error } = await supabase
    .from('profile')
    .upsert({ id: 1, ...payload, updated_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function upsertProject(project) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const payload = {
    ...project,
    updated_at: new Date().toISOString(),
  };
  if (!payload.id) delete payload.id;

  const { data, error } = await supabase
    .from('projects')
    .upsert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProject(id) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

export async function uploadProjectCover(file) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const ext = file.name.split('.').pop();
  const fileName = `cover-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error: uploadError } = await supabase.storage
    .from('project-images')
    .upload(fileName, file, { cacheControl: '3600', upsert: false });
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('project-images').getPublicUrl(fileName);
  return data.publicUrl;
}

export async function addTechItem(item) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const { data, error } = await supabase.from('tech_stack').insert(item).select().single();
  if (error) throw error;
  return data;
}

export async function deleteTechItem(id) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const { error } = await supabase.from('tech_stack').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertMetric(metric) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const payload = { ...metric };
  if (!payload.id) delete payload.id;
  const { data, error } = await supabase.from('metrics').upsert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteMetric(id) {
  if (!supabase) throw new Error('Supabase ulanmagan (.env sozlanmagan)');
  const { error } = await supabase.from('metrics').delete().eq('id', id);
  if (error) throw error;
}
