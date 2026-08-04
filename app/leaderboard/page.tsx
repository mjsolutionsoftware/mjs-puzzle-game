"use client";

import { useEffect, useState, useCallback, memo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { PodiumPlayer } from "@/components/leaderboard/PodiumPlayer";
import { RankRow } from "@/components/leaderboard/RankRow";
import { RootLayout } from "@/components/layout/RootLayout";
import type { LeaderboardEntry } from "@/helpers/leaderboard";
import { cn } from "@/lib/utils";

interface LeaderboardContentProps {
  entries: LeaderboardEntry[];
}

const LeaderboardContent = memo(function LeaderboardContent({
  entries,
}: LeaderboardContentProps) {
  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-white font-black uppercase tracking-widest opacity-60 text-lg">
        No scores yet. Be the first!
      </div>
    );
  }

  const [first, second, third, ...rest] = entries;

  return (
    <div className="flex flex-col gap-10 w-full">
      <div className="flex items-end justify-center gap-12">
        {first && <PodiumPlayer entry={first} rank={1} />}
        {second && <PodiumPlayer entry={second} rank={2} />}
        {third && <PodiumPlayer entry={third} rank={3} />}
      </div>

      {rest.length > 0 && (
        <div className="flex flex-col gap-5">
          {rest.map((entry, i) => (
            <RankRow key={entry.id} entry={entry} rank={i + 4} />
          ))}
        </div>
      )}
    </div>
  );
});

LeaderboardContent.displayName = "LeaderboardContent";

export default function LeaderboardPage() {
  const router = useRouter();
  const { entries, loading, reload } = useLeaderboard();

  useEffect(() => {
    reload();
  }, [reload]);

  const handlePlayAgain = useCallback(() => {
    router.push("/");
  }, [router]);

  return (
    <RootLayout>
      <div className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-[600px] px-6 gap-6 my-auto">
        <h1 className="text-white text-6xl font-black uppercase tracking-widest text-center drop-shadow-md">
          Leaderboard
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex flex-col items-center"
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
              <span className="text-white font-black uppercase tracking-widest text-sm">
                Loading Leaderboard...
              </span>
            </div>
          ) : (
            <LeaderboardContent entries={entries} />
          )}
        </motion.div>

        {/* Play Again Button */}
        <motion.button
          onClick={handlePlayAgain}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "w-full h-16 rounded-full uppercase tracking-[0.2em] font-black text-xl transition-all cursor-pointer flex items-center justify-center",
            "bg-transparent border-[4px] border-white shadow-[0_6px_0_0_#FFFFFF] text-white",
            "active:translate-y-[3px] active:shadow-[0_3px_0_0_#FFFFFF]",
          )}
        >
          Play Again
        </motion.button>
      </div>
    </RootLayout>
  );
}
