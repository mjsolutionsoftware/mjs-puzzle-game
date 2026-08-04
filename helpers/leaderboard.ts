import { supabase } from "@/lib/supabaseClient";
import type { GameLevel } from "@/config/game";

export interface LeaderboardEntry {
  id: string;
  player_name: string;
  avatar: string;
  level: GameLevel;
  image: string;
  score: number;
  time: number;
  speed: number;
  created_at: string;
}

export async function fetchLeaderboard(limit = 20): Promise<LeaderboardEntry[]> {
  const { data, error } = await supabase
    .from("leaderboard")
    .select("*")
    .order("time", { ascending: true })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data ?? []) as LeaderboardEntry[];
}

export async function submitScore(
  entry: Omit<LeaderboardEntry, "id" | "created_at">
): Promise<void> {
  const { error } = await supabase.from("leaderboard").insert(entry);
  if (error) throw new Error(error.message);
}
