export const GAME_LEVELS = {
  easy: { label: "Easy", cols: 3, rows: 3, timeLimit: 300, speedMultiplier: 1 },
  medium: { label: "Medium", cols: 4, rows: 4, timeLimit: 240, speedMultiplier: 1.25 },
  hard: { label: "Hard", cols: 5, rows: 5, timeLimit: 180, speedMultiplier: 1.5 },
  expert: { label: "Expert", cols: 6, rows: 6, timeLimit: 120, speedMultiplier: 2 },
} as const;

export type GameLevel = keyof typeof GAME_LEVELS;

export const PUZZLE_IMAGES = [
  { id: "puzzle-1", label: "Desert Journey", src: "/images/puzzle-1.png" },
  { id: "puzzle-2", label: "Cozy Room", src: "/images/puzzle-2.png" },
  { id: "puzzle-3", label: "City Street", src: "/images/puzzle-3.png" },
] as const;

export type PuzzleImageId = (typeof PUZZLE_IMAGES)[number]["id"];

export const AVATARS = [
  { id: "profile-1", label: "PROFILE 1", src: "/icons/profile-1.png" },
  { id: "profile-2", label: "PROFILE 2", src: "/icons/profile-2.png" },
  { id: "profile-3", label: "PROFILE 3", src: "/icons/profile-3.png" },
  { id: "profile-4", label: "PROFILE 4", src: "/icons/profile-4.png" },
  { id: "profile-5", label: "PROFILE 5", src: "/icons/profile-5.png" },
  { id: "profile-6", label: "PROFILE 6", src: "/icons/profile-6.png" },
] as const;

export type AvatarId = (typeof AVATARS)[number]["id"];

// Canvas = full headbreaker playing field (scatter area)
export const CANVAS_WIDTH = 1000;
export const CANVAS_HEIGHT = 1400;

// Frame = drop area where solved puzzle sits (9:16 ratio)
export const FRAME_WIDTH = 540;
export const FRAME_HEIGHT = 960;

export const PIECE_PROXIMITY = 20;
export const STROKE_WIDTH = 1;
export const LINE_SOFTNESS = 0.18;

export const SCORE_BASE = 1000;
export const SCORE_TIME_BONUS_MULTIPLIER = 5;
export const SCORE_SPEED_BONUS_MULTIPLIER = 10;
