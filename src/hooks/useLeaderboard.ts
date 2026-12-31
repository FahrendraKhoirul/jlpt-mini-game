import { useCallback, useEffect, useRef, useState } from "react";
import { getLeaderboard, submitScore } from "../services/leaderboardApi";
import type { LeaderboardEntry, PlayerProfile } from "../types/leaderboard";

const STORAGE_KEY = "jlptLeaderboardProfile";

function loadProfile(): PlayerProfile | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function useLeaderboard() {
  const [profile, setProfile] = useState<PlayerProfile | null>(loadProfile);
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [inviteStreak, setInviteStreak] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const pending = useRef(0);

  const refresh = useCallback(() => {
    setLoading(true);
    getLeaderboard()
      .then(setEntries)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Leaderboard is always visible now, so load it on mount.
  useEffect(() => {
    refresh();
  }, [refresh]);

  // Called at the start of every answer: clears stale invite/notice and
  // invalidates any in-flight leaderboard request from the previous run.
  const resetFeedback = useCallback(() => {
    pending.current += 1;
    setInviteStreak(null);
    setNotice(null);
  }, []);

  // Called with the streak right before it resets to 0 on a wrong answer.
  const endStreak = useCallback(
    (streak: number) => {
      const id = ++pending.current;
      if (streak <= 0) return;

      if (profile) {
        if (streak <= profile.bestStreak) return;
        const next: PlayerProfile = { ...profile, bestStreak: streak };
        submitScore({
          playerId: next.playerId,
          name: next.name,
          avatar: next.avatar,
          emoji: next.emoji,
          streak,
        })
          .then((board) => {
            if (pending.current !== id) return;
            setProfile(next);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            setEntries(board);
            setNotice(`🏆 Best streak saved: ${streak}`);
          })
          .catch(() => {});
        return;
      }

      getLeaderboard()
        .then((board) => {
          if (pending.current !== id) return;
          setEntries(board);
          const cutoff = board[4]?.streak ?? 0;
          if (streak > cutoff) setInviteStreak(streak);
        })
        .catch(() => {});
    },
    [profile],
  );

  const claimInvite = useCallback(
    async (name: string, avatar: string, emoji: string) => {
      if (inviteStreak == null) return;
      const next: PlayerProfile = {
        playerId: crypto.randomUUID(),
        name,
        avatar,
        emoji,
        bestStreak: inviteStreak,
      };
      const board = await submitScore({
        playerId: next.playerId,
        name,
        avatar,
        emoji,
        streak: inviteStreak,
      });
      setProfile(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setEntries(board);
      setInviteStreak(null);
    },
    [inviteStreak],
  );

  const skipInvite = useCallback(() => setInviteStreak(null), []);

  return {
    entries,
    loading,
    profile,
    inviteStreak,
    notice,
    refresh,
    resetFeedback,
    endStreak,
    claimInvite,
    skipInvite,
  };
}
