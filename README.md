# 🇯🇵 JLPT Mini Game

A simple and interactive Japanese vocabulary quiz game to practice **JLPT N5** words. Each round presents a random word in furigana, and you pick the correct English meaning from 8 choices. Keep your streak alive!

## Features

- 🎯 Multiple-choice quiz with 8 answer options
- 🔤 Displays words in **furigana** for reading practice
- 🔥 Streak counter — resets on wrong answer
- ⚡ Fetches fresh words dynamically from a public JLPT API

## Tech Stack

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Framework  | React 19 + TypeScript                               |
| Styling    | Tailwind CSS (CDN)                                  |
| Font       | Quicksand (Google Fonts)                            |
| Build Tool | Vite                                                |
| API        | [jlpt-vocab-api](https://jlpt-vocab-api.vercel.app) |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── App.tsx                 # Main UI component
├── components/
│   ├── Leaderboard.tsx     # Top 5 inline card
│   ├── LeaderboardForm.tsx # Top 5 claim form
│   ├── Modal.tsx
│   └── Result.tsx
├── constants/
│   └── leaderboard.ts      # Avatar & emoji presets
├── hooks/
│   ├── useGameJLPT.ts      # Game state logic
│   ├── useLeaderboard.ts   # Leaderboard state & invite flow
│   └── useSessionGame.ts
├── services/
│   ├── jlptApi.ts          # JLPT words API integration
│   └── leaderboardApi.ts   # Supabase REST calls
└── types/
    ├── game_stats.ts
    ├── leaderboard.ts
    └── word_response.ts
supabase/
└── schema.sql              # Table, RLS, submit_score RPC
```

## 🏆 Leaderboard (Supabase)

Top 5 pemain disimpan di Supabase (Postgres) — tanpa backend sendiri.

### Setup sekali

1. Buat project di [supabase.com](https://supabase.com) (free tier cukup; project free bisa di-pause kalau seminggu tanpa aktivitas — resume dari dashboard).
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**. Ini membuat tabel `leaderboard`, policy RLS read-only untuk publik, dan function `submit_score`.
3. Buka **Project Settings → API**, copy **Project URL** dan **anon public key**.
4. Lokal: buat `.env.local` berisi:

   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

5. Vercel: **Project → Settings → Environment Variables**, tambah dua variabel yang sama, lalu redeploy.

> Anon key memang publik (ikut ter-bundle di frontend); akses dibatasi RLS + RPC. Jangan pernah pakai `service_role` key di frontend.

### Cara kerja

- `GET /rest/v1/leaderboard` → Top 5, urut `best_streak` desc lalu `achieved_at` asc (yang lebih dulu mencapai streak menang saat seri).
- `POST /rest/v1/rpc/submit_score` → insert baru atau update `best_streak` saja (`GREATEST`; nama/avatar/emoji tidak ditimpa).
- Tanpa login: satu browser = satu `playerId` (UUID di `localStorage`); satu `playerId` = satu baris.
- Auto-update: kalau browser sudah punya profil dan dapat streak lebih tinggi → langsung tersimpan tanpa form.
- Invite form muncul sebagai modal terpisah setelah menutup modal hasil (jawaban salah), hanya jika streak > peringkat 5 saat itu; skip perlu konfirmasi 2x.
- Skor dikirim dari client dan bisa dimanipulasi — ini leaderboard vanity, tanpa anti-cheat.

## Author

Made by [Fahrendra Khoirul](https://www.linkedin.com/in/fahrendra-khoirul-ihtada/) · 2026
