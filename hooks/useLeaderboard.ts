"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchLeaderboard, submitScore, type LeaderboardEntry } from "@/helpers/leaderboard";

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLeaderboard();
      setEntries(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = useCallback(
    async (entry: Omit<LeaderboardEntry, "id" | "created_at">) => {
      await submitScore(entry);
      await load();
    },
    [load]
  );

  return { entries, loading, error, submit, reload: load };
}
