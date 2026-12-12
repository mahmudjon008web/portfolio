# Mahmudjon Abdivohidov — Full-Stack Developer Portfolio

Zamonaviy **Bento Grid UI** va real vaqtda boshqariladigan shaxsiy **Admin Dashboard**ga ega Full-Stack dasturchi portfoliosi.

## Texnologiyalar
- **Frontend:** React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router
- **Backend & DB:** Supabase (PostgreSQL, Row Level Security, Supabase Auth, Supabase Storage)
- **Til:** O'zbek tili (Admin panel orqali to'liq tahrirlanadi)

---

## O'rnatish va Sozlash

### 1. Loyihani klonlash va paketlarni o'rnatish
```bash
npm install
```

### 2. Supabase loyihasini sozlash
1. [Supabase](https://supabase.com/) da yangi loyiha yarating.
2. **SQL Editor** bo'limiga kiring va `supabase/schema.sql` faylidagi barcha SQL kodni ishga tushiring. Bu quyidagilarni avtomatik yaratadi:
   - `profile`, `projects`, `tech_stack`, `metrics` jadvallari
   - **Row Level Security (RLS):** hamma (`anon`) uchun faqat `SELECT` (o'qish), faqat admin (`hamidovahilola420@gmail.com`) uchun `INSERT`, `UPDATE`, `DELETE` huquqlari
   - `project-images` Storage bucket (loyiha rasmlari uchun)
   - Boshlang'ich seed ma'lumotlar
3. **Authentication -> Providers -> Email**:
   - **Confirm email** va kerakli sozlamalarni tekshiring.
   - **Authentication -> Settings** bo'limida **"Allow new users to sign up"** ni o'chiring (public sign-up yopiq bo'lishi uchun).
   - **Authentication -> Users -> Add user** orqali admin foydalanuvchini yarating:
     - Email: `hamidovahilola420@gmail.com`
     - Parol: kuchli parol kiriting.

### 3. `.env` faylini yaratish
`.env.example` faylidan nusxa olib `.env` yarating:
```bash
cp .env.example .env
```
`.env` ichiga Supabase loyihangiz kalitlarini kiriting:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Ishga tushirish va Build
```bash
# Development server
npm run dev

# Production build
npm run build
```

---

## Sahifalar
- `/` — Ommaviy Bento Grid Portfolio (barcha ma'lumotlar bazadan yuklanadi)
- `/login` — Faqat admin (`hamidovahilola420@gmail.com`) uchun kirish sahifasi
- `/admin` — Himoyalangan Admin Dashboard (Profil, Loyihalar, Case Study, Texnologiyalar va Natijalar boshqaruvi)

---

## Render'ga joylash (Deploy)

Loyihada Render Static Site va React Router SPA rewrite (`/* -> /index.html`) uchun tayyor `render.yaml` fayli mavjud.

1. **GitHub'ga yuklash:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/mahmudjon008web/<repo-nomi>.git
   git push -u origin main
   ```

2. **Render'da yaratish (2 xil usul):**
   - **Blueprint orqali (tavsiya etiladi):** Render Dashboard → **New +** → **Blueprint** → GitHub repozitoriyni tanlang (`render.yaml` avtomatik o'qiladi).
   - **Qo'lda Static Site orqali:** Render Dashboard → **New +** → **Static Site**:
     - **Build Command:** `npm install && npm run build`
     - **Publish Directory:** `dist`
     - **Redirects/Rewrites:** Source `/*` → Destination `/index.html` → Action `Rewrite` (bu `/admin` va `/login` sahifalarini yangilaganda 404 chiqmasligi uchun shart).

3. **Environment Variables (Render → Environment):**
   - `VITE_SUPABASE_URL` = Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = Supabase Anon Public Key

4. **Supabase Redirect URL:**
   - Render sizga bergan domen (masalan `https://mahmudjon-portfolio.onrender.com`) ni **Supabase → Authentication → URL Configuration → Site URL** va **Redirect URLs** (`https://mahmudjon-portfolio.onrender.com/**`) ga qo'shib qo'ying.
