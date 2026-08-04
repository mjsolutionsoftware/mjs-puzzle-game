// components/leaderboard/RankRow.tsx

import Image from "next/image";
import type { LeaderboardEntry } from "@/helpers/leaderboard";
import { AVATARS } from "@/config/game";
import { formatTime } from "@/lib/scoreUtils";

interface RankRowProps {
  entry: LeaderboardEntry;
  rank: number;
}

export function RankRow({ entry, rank }: RankRowProps) {
  return (
    <div className="flex items-center gap-4 w-full py-2">
      <span className="text-white font-black text-2xl w-8 text-center flex-shrink-0 tabular-nums">
        {rank}
      </span>

      <div
        className="relative flex-1 flex items-center border-[3px] border-white rounded-full bg-[#381C59] shadow-[0_4px_0_0_#FFFFFF]"
        style={{ height: "64px", paddingLeft: "84px", paddingRight: "24px" }}
      >
        <div
          className="absolute rounded-full overflow-hidden border-[3px] border-white z-10 shadow-md"
          style={{
            left: "-12px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "76px",
            height: "76px",
          }}
        >
          <Image
            src={AVATARS.find((a) => a.id === entry.avatar)?.src || "/icons/profile-1.png"}
            alt={entry.player_name}
            fill
            className="object-cover"
          />
        </div>

        <div className="w-full flex items-center justify-between min-w-0">
          <span className="text-white font-black text-lg tracking-wide uppercase truncate mr-4">
            {entry.player_name}
          </span>

          <span className="text-white font-black text-lg tabular-nums flex-shrink-0 tracking-wider">
            {formatTime(entry.time)}
          </span>
        </div>
      </div>
    </div>
  );
}
