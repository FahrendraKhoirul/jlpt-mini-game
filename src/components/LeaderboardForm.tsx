import { useState, type FormEvent } from "react";
import { AVATAR_SEEDS, EMOJIS, avatarUrl } from "../constants/leaderboard";

interface Props {
  streak: number;
  onSubmit: (name: string, avatar: string, emoji: string) => Promise<void>;
  onSkip: () => void;
  onDone: () => void;
}

export default function LeaderboardForm({
  streak,
  onSubmit,
  onSkip,
  onDone,
}: Props) {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATAR_SEEDS[0]);
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSkip = () => {
    if (saving) return;
    if (
      !window.confirm(
        `Skip? Your ${streak} streak won't enter the Top 5 leaderboard.`,
      )
    )
      return;
    if (
      !window.confirm(
        "Are you sure? This is your last chance to claim a Top 5 seat.",
      )
    )
      return;
    onSkip();
    onDone();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter a display name first.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSubmit(trimmed, avatar, emoji);
      setSaved(true);
    } catch {
      setSaving(false);
      setError("Couldn't save. Try again.");
    }
  };

  if (saved) {
    return (
      <div className="text-center flex flex-col items-center gap-4">
        <p className="text-5xl">🏆</p>
        <p className="text-green-600 font-black text-2xl">
          You're on the leaderboard!
        </p>
        <button
          onClick={onDone}
          className="w-full font-bold text-gray-600 border-gray-400 border-2 rounded-2xl bg-white shadow-[0_4px_0_0_rgba(0,0,0,0.3)] p-4 active:translate-y-[4px] active:shadow-none transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_8px_0_0_rgba(0,0,0,0.4)] hover:text-gray-800"
        >
          Next Question ➔
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
        <p className="text-amber-600 font-black">🔥 Top 5 streak: {streak}</p>
        <p className="text-amber-500 text-xs font-bold">
          Claim your seat on the leaderboard!
        </p>
      </div>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={20}
        placeholder="Display name"
        className="w-full border-2 border-gray-300 rounded-xl px-3 py-2 font-bold text-gray-700 focus:border-amber-400 focus:outline-none"
      />

      <div>
        <p className="text-left text-xs font-bold text-gray-400 mb-1">AVATAR</p>
        <div className="grid grid-cols-6 gap-1">
          {AVATAR_SEEDS.map((seed) => (
            <button
              type="button"
              key={seed}
              onClick={() => setAvatar(seed)}
              className={`rounded-full border-2 p-0.5 transition-transform ${
                avatar === seed
                  ? "border-amber-400 scale-105"
                  : "border-transparent"
              }`}
            >
              <img
                src={avatarUrl(seed)}
                alt={seed}
                className="w-10 h-10 rounded-full bg-gray-100"
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-left text-xs font-bold text-gray-400 mb-1">
          EMOJI BADGE
        </p>
        <div className="flex flex-wrap gap-1 justify-center">
          {EMOJIS.map((e) => (
            <button
              type="button"
              key={e}
              onClick={() => setEmoji(e)}
              className={`text-xl rounded-lg px-1.5 py-0.5 border-2 ${
                emoji === e
                  ? "border-amber-400 bg-amber-50"
                  : "border-transparent"
              }`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm font-bold">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="w-full font-bold text-white border-2 rounded-2xl bg-amber-500 border-amber-600 shadow-[0_4px_0_0_rgba(0,0,0,0.3)] p-3 active:translate-y-[4px] active:shadow-none transition-all duration-150 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save to Leaderboard"}
      </button>
      <button
        type="button"
        onClick={handleSkip}
        disabled={saving}
        className="text-gray-400 text-sm font-bold hover:text-gray-600 disabled:opacity-50"
      >
        Skip
      </button>
    </form>
  );
}
