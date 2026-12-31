export const AVATAR_SEEDS = [
  "ren",
  "hana",
  "sora",
  "aki",
  "mei",
  "kazu",
  "yuki",
  "taro",
  "nori",
  "emi",
  "riku",
  "aya",
];

export const EMOJIS = [
  "🔥",
  "😎",
  "🎌",
  "🌸",
  "🐱",
  "🦊",
  "🐼",
  "🚀",
  "⭐",
  "💪",
  "🧠",
  "🍜",
  "🍣",
  "⚡",
  "🏆",
  "👑",
];

export function avatarUrl(seed: string): string {
  return `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;
}
