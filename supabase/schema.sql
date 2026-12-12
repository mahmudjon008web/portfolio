-- ============================================================================
-- Mahmudjon Abdivohidov Portfolio — Supabase PostgreSQL Schema, RLS & Seed Data
-- ============================================================================

-- Extensions
create extension if not exists "pgcrypto";

-- Helper: Verify strict admin identity
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'hamidovahilola420@gmail.com';
$$;

-- ============================================================================
-- 1. PROFILE TABLE (Single-row configuration)
-- ============================================================================
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  name text not null,
  role text not null,
  tagline text not null,
  status_text text not null,
  is_available boolean not null default true,
  current_focus text not null,
  location text not null,
  telegram_handle text not null,
  telegram_url text not null,
  email text not null,
  github_handle text not null,
  github_url text not null,
  principles jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profile enable row level security;

drop policy if exists "Public read profile" on public.profile;
create policy "Public read profile"
  on public.profile for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin insert profile" on public.profile;
create policy "Admin insert profile"
  on public.profile for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin update profile" on public.profile;
create policy "Admin update profile"
  on public.profile for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin delete profile" on public.profile;
create policy "Admin delete profile"
  on public.profile for delete
  to authenticated
  using (public.is_admin());

-- ============================================================================
-- 2. PROJECTS TABLE
-- ============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  problem text not null default '',
  solution text not null default '',
  result text not null default '',
  cover_url text not null default '',
  tech_tags text[] not null default '{}',
  live_url text not null default '',
  github_url text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Anon read published projects" on public.projects;
create policy "Anon read published projects"
  on public.projects for select
  to anon
  using (is_published = true);

drop policy if exists "Admin read all projects" on public.projects;
create policy "Admin read all projects"
  on public.projects for select
  to authenticated
  using (public.is_admin() or is_published = true);

drop policy if exists "Admin insert projects" on public.projects;
create policy "Admin insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin update projects" on public.projects;
create policy "Admin update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin delete projects" on public.projects;
create policy "Admin delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- ============================================================================
-- 3. TECH STACK TABLE
-- ============================================================================
create table if not exists public.tech_stack (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Frontend',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.tech_stack enable row level security;

drop policy if exists "Public read tech_stack" on public.tech_stack;
create policy "Public read tech_stack"
  on public.tech_stack for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin insert tech_stack" on public.tech_stack;
create policy "Admin insert tech_stack"
  on public.tech_stack for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin update tech_stack" on public.tech_stack;
create policy "Admin update tech_stack"
  on public.tech_stack for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin delete tech_stack" on public.tech_stack;
create policy "Admin delete tech_stack"
  on public.tech_stack for delete
  to authenticated
  using (public.is_admin());

-- ============================================================================
-- 4. METRICS TABLE
-- ============================================================================
create table if not exists public.metrics (
  id uuid primary key default gen_random_uuid(),
  value text not null,
  label text not null,
  accent text not null default 'indigo',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.metrics enable row level security;

drop policy if exists "Public read metrics" on public.metrics;
create policy "Public read metrics"
  on public.metrics for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin insert metrics" on public.metrics;
create policy "Admin insert metrics"
  on public.metrics for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin update metrics" on public.metrics;
create policy "Admin update metrics"
  on public.metrics for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin delete metrics" on public.metrics;
create policy "Admin delete metrics"
  on public.metrics for delete
  to authenticated
  using (public.is_admin());

-- ============================================================================
-- 5. SUPABASE STORAGE BUCKET & POLICIES (Project Screenshots)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Admin upload project images" on storage.objects;
create policy "Admin upload project images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Admin update project images" on storage.objects;
create policy "Admin update project images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Admin delete project images" on storage.objects;
create policy "Admin delete project images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images' and public.is_admin());

-- ============================================================================
-- 6. SEED DATA
-- ============================================================================

-- Profile
insert into public.profile (
  id, name, role, tagline, status_text, is_available,
  current_focus, location, telegram_handle, telegram_url,
  email, github_handle, github_url, principles
)
values (
  1,
  'Mahmudjon Abdivohidov',
  'Full-Stack Web & Telegram Bot Developer',
  'O''quv markazlari va bizneslar uchun tezkor veb-platformalar hamda AI asosidagi avtomatlashtirilgan Telegram botlar yarataman.',
  'Yangi loyihalar uchun ochiqman',
  true,
  'CEFR & IELTS Mock tizimlarini rivojlantirish',
  'Andijon, O''zbekiston (GMT+5)',
  '@imadev',
  'https://t.me/imadev',
  'hamidovahilola420@gmail.com',
  'github.com/mahmudjon008web',
  'https://github.com/mahmudjon008web',
  '[
    "Shablon yechimlardan foydalanmayman",
    "Arxitektura va xavfsizlik birinchi o''rinda",
    "Aniq muddat va shaffof jarayon"
  ]'::jsonb
)
on conflict (id) do nothing;

-- Tech Stack
insert into public.tech_stack (name, category, sort_order)
select * from (values
  ('React', 'Frontend', 1),
  ('Vite', 'Frontend', 2),
  ('Node.js', 'Backend', 3),
  ('Express', 'Backend', 4),
  ('PostgreSQL', 'Database', 5),
  ('Supabase', 'Database', 6),
  ('Python', 'AI & Bots', 7),
  ('Google Gemini AI', 'AI & Bots', 8),
  ('Swagger', 'Backend', 9),
  ('Render / Vercel', 'Cloud', 10)
) as v(name, category, sort_order)
where not exists (select 1 from public.tech_stack);

-- Metrics
insert into public.metrics (value, label, accent, sort_order)
select * from (values
  ('10+', 'Ishga tushirilgan loyihalar', 'indigo', 1),
  ('Full-Stack + AI', 'Ekotizim', 'emerald', 2),
  ('99.9%', 'Barqarorlik', 'amber', 3)
) as v(value, label, accent, sort_order)
where not exists (select 1 from public.metrics);

-- Projects
insert into public.projects (
  title, summary, problem, solution, result,
  cover_url, tech_tags, live_url, github_url, sort_order, is_published
)
select * from (values
  (
    'CEFR & IELTS CD Mock Platform',
    'O''quv markazlari uchun real-time nazoratchi paneli, anti-cheat brauzer himoyasi va 4 ta modulni (Listening, Reading, Writing, Speaking) o''z ichiga olgan multi-tenant imtihon tizimi.',
    'O''quv markazlarida kompyuterlashgan (CD) IELTS va CEFR mock imtihonlarini o''tkazishda qog''ozbozlik, natijalarni qo''lda tekshirishdagi xatolar va imtihon vaqtida o''quvchilarning boshqa oynalarga o''tib ketishini nazorat qilish qiyin edi.',
    'Multi-tenant arxitekturaga ega React + Node.js/PostgreSQL platformasi yaratildi. Real-time nazoratchi paneli orqali barcha nomzodlarning holati jonli kuzatiladi, anti-cheat himoyasi tab almashish va nusxa ko''chirishni bloklaydi, 4 ta modul esa xalqaro CD imtihon standartiga moslashtirildi.',
    'Imtihonlarni tashkil etish va tekshirish vaqti 75% ga qisqardi. Bir vaqtning o''zida 200+ nomzod uzilishlarsiz test topshirish imkoniyatiga ega bo''ldi.',
    '/covers/cefr-mock.svg',
    array['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'Anti-Cheat'],
    'https://t.me/imadev',
    'https://github.com/mahmudjon008web',
    1,
    true
  ),
  (
    '@tekin_slaydbot (AI Telegram Bot)',
    'Python (asyncpg) va Google Gemini API asosida ishlovchi, foydalanuvchilar uchun avtomatik taqdimotlar yaratuvchi yuqori tezlikdagi Telegram bot.',
    'Talabalar va o''qituvchilar sifatli taqdimot (slayd) tayyorlash uchun soatlab vaqt sarflashar, mavzuni tuzish va dizayn qilishda qiynalishar edi.',
    'Python''da asinxron arxitektura (asyncpg + PostgreSQL) va Google Gemini AI integratsiyasi bilan bot ishlab chiqildi. Foydalanuvchi mavzu va tilni tanlaydi, AI esa tuzilgan kontentni generatsiya qilib, tayyor .pptx faylni bir necha soniyada taqdim etadi.',
    'Minglab foydalanuvchilarga xizmat ko''rsatuvchi tezkor tizim yo''lga qo''yildi. Taqdimot tayyorlash jarayoni 2 soatdan 30 soniyaga tushirildi.',
    '/covers/tekin-slaydbot.svg',
    array['Python', 'asyncpg', 'PostgreSQL', 'Google Gemini AI', 'Telegram Bot API'],
    'https://t.me/tekin_slaydbot',
    'https://github.com/mahmudjon008web',
    2,
    true
  ),
  (
    'IELTS Mock RESTful Backend API',
    'Express, Sequelize, Multer va Swagger hujjatlashtirish tizimi bilan qurilgan kengaytiriluvchi backend arxitekturasi.',
    'EdTech ilovalarida audio fayllar (Listening/Speaking), rasm va katta hajmdagi test savollarini xavfsiz boshqarish hamda frontend jamoasi uchun aniq API hujjatlarining yo''qligi rivojlanishni sekinlashtirar edi.',
    'Express va Sequelize ORM asosida modulli RESTful API ishlab chiqildi. Media fayllar uchun Multer oqimi, rolga asoslangan JWT autentifikatsiya hamda to''liq interaktiv Swagger (OpenAPI) hujjatlashtiruvi joriy qilindi.',
    'Frontend va mobil ilovalar bilan integratsiya tezligi 2 barobar oshdi, API javob berish vaqti o''rtacha 50ms dan past darajada barqarorlashtirildi.',
    '/covers/ielts-api.svg',
    array['Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'Swagger', 'Multer'],
    'https://t.me/imadev',
    'https://github.com/mahmudjon008web',
    3,
    true
  )
) as v(title, summary, problem, solution, result, cover_url, tech_tags, live_url, github_url, sort_order, is_published)
where not exists (select 1 from public.projects);
