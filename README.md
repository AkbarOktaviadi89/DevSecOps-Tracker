# DevSecOps Tracker — Akbar

Web app Next.js + Supabase untuk memantau progres pembelajaran jalur **DevSecOps**,
disusun dari kebutuhan riil industri Indonesia 2026. 6 fase, 33 langkah konkret,
tiap langkah dibedah lengkap dengan link materi (gratis/berbayar ditandai). Fase 4
khusus didedikasikan untuk membangun 4 proyek portofolio yang lazim diminta industri.

## Fitur
- Dashboard progres (ring % + per-fase progress bar).
- Halaman detail tiap fase: tiap topik punya alasan ("kenapa"), tiap langkah bisa
  di-expand untuk melihat bedah lengkap + link materi + kolom catatan/bukti.
- Checkbox progres tersimpan otomatis.
- **Dua mode penyimpanan:**
  - Tanpa setup → progres tersimpan di **localStorage** browser (langsung jalan).
  - Dengan Supabase → progres tersimpan di database (sinkron lintas perangkat).

## Jalankan lokal
```bash
npm install
npm run dev       # buka http://localhost:3000
```

## (Opsional) Aktifkan Supabase
1. Buat project di https://supabase.com
2. Buka **SQL Editor**, jalankan isi `supabase/schema.sql`.
3. Copy `.env.local.example` → `.env.local`, isi:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
4. Restart `npm run dev`. Indikator di dashboard berubah jadi "tersimpan di Supabase".

> Skema default memakai kebijakan RLS anon (cocok untuk pemakaian pribadi 1 orang).
> Untuk multi-user, ganti policy dengan berbasis `auth.uid()` dan tambahkan kolom `user_id`.

## Deploy
- **Vercel** (paling mudah untuk Next.js): import repo, tambahkan 2 env var di atas, deploy.
- Tanpa env var pun tetap jalan (mode localStorage).

## Struktur
```
app/
  page.tsx              # dashboard
  fase/[id]/page.tsx    # halaman detail fase (SSG untuk 5 fase)
lib/
  curriculum.ts         # SEMUA konten kurikulum (edit di sini untuk ubah materi)
  supabase.ts           # client (aktif jika env terisi)
  useProgress.ts        # hook progres: Supabase ↔ localStorage
components/             # Dashboard, PhaseView, TaskItem, ProgressRing
supabase/schema.sql     # skema tabel progress
```

Semua konten pembelajaran ada di `lib/curriculum.ts` — ubah/ tambah task & link di satu file itu.
