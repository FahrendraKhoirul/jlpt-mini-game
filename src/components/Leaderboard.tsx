import { avatarUrl } from "../constants/leaderboard";
import type { LeaderboardEntry } from "../types/leaderboard";
import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  isLoading?: boolean;
  profileId?: string;
}

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard({
  isOpen,
  onClose,
  entries,
  isLoading,
  profileId,
}: Props) {
  return (
    <Modal isOpen={isOpen}>
      <div className="text-center flex flex-col items-center gap-4">
        <h2 className="text-3xl font-black text-gray-800">🏆 Top 5</h2>

        {isLoading ? (
          <p className="text-gray-400 font-bold animate-pulse">Loading...</p>
        ) : entries.length === 0 ? (
          <p className="text-gray-500 font-bold">
            No scores yet — be the first! 🔥
          </p>
        ) : (
          <ol className="w-full flex flex-col gap-2">
            {entries.map((entry, index) => (
              <li
                key={entry.id}
                className={`flex items-center gap-3 p-2 rounded-2xl border-2 ${
                  entry.id === profileId
                    ? "border-amber-300 bg-amber-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <span className="w-6 text-center text-lg font-black text-gray-400">
                  {MEDALS[index] ?? index + 1}
                </span>
                <div className="relative shrink-0">
                  <img
                    src={avatarUrl(entry.avatar)}
                    alt=""
                    className="w-10 h-10 rounded-full bg-gray-100"
                  />
                  <span className="absolute -bottom-1 -right-1 text-base leading-none">
                    {entry.emoji}
                  </span>
                </div>
                <span className="flex-1 text-left font-bold text-gray-700 truncate">
                  {entry.name}
                </span>
                <span className="font-black text-amber-500 whitespace-nowrap">
                  {entry.streak}🔥
                </span>
              </li>
            ))}
          </ol>
        )}

        <button
          onClick={onClose}
          className="w-full font-bold text-gray-600 border-gray-400 border-2 rounded-2xl bg-white shadow-[0_4px_0_0_rgba(0,0,0,0.3)] p-3 active:translate-y-[4px] active:shadow-none transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_8px_0_0_rgba(0,0,0,0.4)] hover:text-gray-800"
        >
          Close
        </button>
      </div>
    </Modal>
  );
}
