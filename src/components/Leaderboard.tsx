import { avatarUrl } from "../constants/leaderboard";
import type { LeaderboardEntry } from "../types/leaderboard";

interface Props {
  entries: LeaderboardEntry[];
  isLoading?: boolean;
  profileId?: string;
}

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ entries, isLoading, profileId }: Props) {
  return (
    <div className="mt-4 w-full max-w-xs mx-auto bg-gray-50 border-2 border-gray-200 rounded-2xl p-3">
      <p className="text-amber-500 font-black text-lg">🏆 Top 5</p>

      {isLoading ? (
        <p className="text-gray-400 font-bold text-sm animate-pulse py-2">
          Loading...
        </p>
      ) : entries.length === 0 ? (
        <p className="text-gray-500 font-bold text-sm py-2">
          No scores yet — be the first! 🔥
        </p>
      ) : (
        <ol className="flex flex-col gap-1.5 mt-2">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={`flex items-center gap-2 px-2 py-1 rounded-xl border-2 ${
                entry.id === profileId
                  ? "border-amber-300 bg-amber-50"
                  : "border-transparent"
              }`}
            >
              <span className="w-6 text-center font-black text-gray-400">
                {MEDALS[index] ?? index + 1}
              </span>
              <div className="relative shrink-0">
                <img
                  src={avatarUrl(entry.avatar)}
                  alt=""
                  className="w-8 h-8 rounded-full bg-gray-100"
                />
                <span className="absolute -bottom-1 -right-1 text-sm leading-none">
                  {entry.emoji}
                </span>
              </div>
              <span className="flex-1 text-left font-bold text-gray-700 text-sm truncate">
                {entry.name}
              </span>
              <span className="font-black text-amber-500 text-sm whitespace-nowrap">
                {entry.streak}🔥
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
