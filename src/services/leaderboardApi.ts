import type {
  LeaderboardEntry,
  SubmitScorePayload,
} from "../types/leaderboard";

const url: string | undefined = import.meta.env.VITE_SUPABASE_URL;
const anonKey: string | undefined = import.meta.env.VITE_SUPABASE_ANON_KEY;

const TOP_5_QUERY =
  "/rest/v1/leaderboard?select=id:player_id,name,avatar,emoji,streak:best_streak&order=best_streak.desc,achieved_at.asc&limit=5";

async function request(path: string, body?: unknown): Promise<Response> {
  if (!url || !anonKey) throw new Error("Leaderboard is not configured");
  const res = await fetch(`${url}${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      apikey: anonKey,
      // Legacy anon keys are JWTs and need the bearer header.
      // New sb_publishable_ keys go in apikey only.
      ...(anonKey.startsWith("eyJ")
        ? { Authorization: `Bearer ${anonKey}` }
        : {}),
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Leaderboard request failed (${res.status})`);
  return res;
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  return (await request(TOP_5_QUERY)).json();
}

export async function submitScore(
  payload: SubmitScorePayload,
): Promise<LeaderboardEntry[]> {
  await request("/rest/v1/rpc/submit_score", {
    p_player_id: payload.playerId,
    p_name: payload.name,
    p_avatar: payload.avatar,
    p_emoji: payload.emoji,
    p_streak: payload.streak,
  });
  return getLeaderboard();
}
