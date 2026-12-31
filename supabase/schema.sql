-- Run once in Supabase SQL Editor.

create table if not exists public.leaderboard (
  player_id uuid primary key,
  name text not null check (char_length(name) between 1 and 20),
  avatar text not null check (char_length(avatar) between 1 and 32),
  emoji text not null check (char_length(emoji) between 1 and 16),
  best_streak integer not null check (best_streak between 1 and 999999),
  achieved_at timestamptz not null default now()
);

create index if not exists leaderboard_rank_idx
  on public.leaderboard (best_streak desc, achieved_at asc);

alter table public.leaderboard enable row level security;

revoke all on public.leaderboard from public, anon, authenticated;
grant select on public.leaderboard to anon, authenticated;

drop policy if exists "leaderboard public read" on public.leaderboard;
create policy "leaderboard public read"
  on public.leaderboard for select
  to anon, authenticated
  using (true);

-- Upsert best streak only: name/avatar/emoji never overwritten, best_streak never decreases.
-- achieved_at moves only when the streak actually improves (tie-break: earlier achievement ranks higher).
create or replace function public.submit_score(
  p_player_id uuid,
  p_name text,
  p_avatar text,
  p_emoji text,
  p_streak integer
) returns void
language sql
security definer
set search_path = public
as $$
  insert into leaderboard (player_id, name, avatar, emoji, best_streak)
  values (p_player_id, trim(p_name), trim(p_avatar), trim(p_emoji), p_streak)
  on conflict (player_id) do update set
    best_streak = greatest(leaderboard.best_streak, excluded.best_streak),
    achieved_at = case
      when excluded.best_streak > leaderboard.best_streak then now()
      else leaderboard.achieved_at
    end;
$$;

revoke all on function public.submit_score(uuid, text, text, text, integer) from public;
grant execute on function public.submit_score(uuid, text, text, text, integer) to anon, authenticated;
