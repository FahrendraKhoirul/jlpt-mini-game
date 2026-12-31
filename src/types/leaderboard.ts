export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  emoji: string;
  streak: number;
}

export interface PlayerProfile {
  playerId: string;
  name: string;
  avatar: string;
  emoji: string;
  bestStreak: number;
}

export interface SubmitScorePayload {
  playerId: string;
  name: string;
  avatar: string;
  emoji: string;
  streak: number;
}
