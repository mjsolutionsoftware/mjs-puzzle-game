import {
  SCORE_BASE,
  SCORE_TIME_BONUS_MULTIPLIER,
  SCORE_SPEED_BONUS_MULTIPLIER,
  GAME_LEVELS,
  type GameLevel,
} from "@/config/game";

export interface ScoreParams {
  level: GameLevel;
  timeRemaining: number;
  speed: number;
}

export function calculateScore({ level, timeRemaining, speed }: ScoreParams): number {
  const levelConfig = GAME_LEVELS[level];
  const timeBonus = timeRemaining * SCORE_TIME_BONUS_MULTIPLIER;
  const speedBonus = Math.round(speed * SCORE_SPEED_BONUS_MULTIPLIER * levelConfig.speedMultiplier);
  return SCORE_BASE + timeBonus + speedBonus;
}

export function getRank(score: number): string {
  if (score >= 2000) return "S";
  if (score >= 1600) return "A";
  if (score >= 1200) return "B";
  if (score >= 800) return "C";
  return "D";
}

export function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  return `${m.toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
}
