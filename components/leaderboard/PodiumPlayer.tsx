// components/leaderboard/PodiumPlayer.tsx

import Image from "next/image";
import { Crown } from "lucide-react";
import type { LeaderboardEntry } from "@/helpers/leaderboard";
import { AVATARS } from "@/config/game";
import { formatTime } from "@/lib/scoreUtils";
import { cn } from "@/lib/utils";

const AVATAR_SIZE = {
  1: "w-24 h-24",
  2: "w-24 h-24",
  3: "w-24 h-24",
} as const;

interface PodiumPlayerProps {
  entry: LeaderboardEntry;
  rank: 1 | 2 | 3;
}

export function PodiumPlayer({ entry, rank }: PodiumPlayerProps) {
  return (
    <div className="flex flex-col items-center gap-2 w-36">
      {rank === 1 && (
        <Crown className="w-10 h-10 text-yellow-400 fill-yellow-400" />
      )}
      {rank !== 1 && <div className="h-10" />}

      <div
        className={cn(
          "relative rounded-full overflow-hidden flex-shrink-0 border-4 border-white/80 shadow-md",
          AVATAR_SIZE[rank],
        )}
      >
        <Image
          src={AVATARS.find((a) => a.id === entry.avatar)?.src || "/icons/profile-1.png"}
          alt={entry.player_name}
          fill
          className="object-cover"
        />
      </div>

      <div className="text-center text-white mt-2 flex flex-col gap-1 w-full">
        <span className="font-black text-3xl leading-none">{rank}</span>
        <span className="font-black text-lg tracking-wide uppercase truncate w-full">
          {entry.player_name}
        </span>
        <span className="font-black text-xl tabular-nums tracking-wider leading-none">
          {formatTime(entry.time)}
        </span>
      </div>
    </div>
  );
}
