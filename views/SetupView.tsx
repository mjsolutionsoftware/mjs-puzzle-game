// views/SetupView.tsx

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AVATARS, PUZZLE_IMAGES, type AvatarId, type PuzzleImageId } from "@/config/game";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface SetupViewProps {
  onStart: (playerName: string, avatar: AvatarId, imageId: PuzzleImageId) => void;
  onViewLeaderboard?: () => void;
}

export function SetupView({ onStart, onViewLeaderboard }: SetupViewProps) {
  const router = useRouter();
  const [playerName, setPlayerName] = useState("");
  const [avatar, setAvatar] = useState<AvatarId>(AVATARS[0].id);
  const [imageId, setImageId] = useState<PuzzleImageId>(PUZZLE_IMAGES[0].id);

  const handleSubmit = () => {
    const name = playerName.trim();
    if (!name) return;
    onStart(name, avatar, imageId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="flex flex-col items-center justify-center gap-14 px-12 py-10 w-full h-full relative"
    >
      {/* Title */}
      <div className="text-center flex flex-col gap-4">
        <h1
          className="text-white max-w-[800px] font-black leading-none text-center tracking-wider uppercase"
          style={{ fontSize: "clamp(3.5rem, 5.5vw, 5.5rem)" }}
        >
          Think Fast. Solve Faster.
        </h1>
      </div>

      {/* Name Input */}
      <div className="w-full max-w-md flex flex-col items-center gap-4">
        <label className="text-white uppercase tracking-[0.2em] font-black text-lg">
          Enter Your Name
        </label>
        <input
          type="text"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          maxLength={20}
          placeholder="INPUT YOUR NAME"
          className={cn(
            "w-full h-20 text-center font-black bg-brand-primary text-white rounded-full",
            "border-[4px] border-white shadow-[0_6px_0_0_#FFFFFF]",
            "uppercase tracking-[0.15em] placeholder:text-white/30 focus:outline-none focus:ring-0 focus:border-white transition-all text-2xl",
          )}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>

      {/* Avatar Grid */}
      <div className="flex flex-col items-center gap-4 w-full">
        <label className="text-white uppercase tracking-[0.2em] font-black text-lg">
          Select Your Avatar
        </label>
        <div className="grid grid-cols-3 gap-6 justify-items-center">
          {AVATARS.map((av) => (
            <motion.button
              key={av.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setAvatar(av.id)}
              className={cn(
                "relative w-24 h-24 rounded-full overflow-hidden border-[4px] transition-all duration-200",
                avatar === av.id
                  ? "border-white ring-4 ring-brand-primary/40 shadow-xl"
                  : "border-white/60 opacity-60 hover:opacity-90",
              )}
            >
              <Image
                src={av.src}
                alt={av.label}
                fill
                className="object-cover"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Puzzle Selection */}
      <div className="flex flex-col items-center gap-4 w-full">
        <label className="text-white uppercase tracking-[0.2em] font-black text-lg">
          Select Your Puzzle
        </label>
        <div className="flex gap-4 justify-center">
          {PUZZLE_IMAGES.map((img) => (
            <motion.button
              key={img.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setImageId(img.id)}
              className={cn(
                "relative w-36 h-48 overflow-hidden transition-all duration-200",
                imageId === img.id
                  ? "border-[4px] border-white shadow-[0_0_20px_rgba(255,255,255,0.5)] scale-105"
                  : "border-2 border-white/40 opacity-70 hover:opacity-90",
              )}
            >
              <Image
                src={img.src}
                alt={img.label}
                fill
                className="object-cover"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <div className="w-full max-w-md mt-4 flex flex-col items-center gap-5">
        <motion.button
          onClick={handleSubmit}
          disabled={!playerName.trim()}
          whileHover={playerName.trim() ? { scale: 1.02 } : {}}
          whileTap={playerName.trim() ? { scale: 0.97 } : {}}
          className={cn(
            "w-full h-20 rounded-full uppercase tracking-[0.2em] font-black text-2xl transition-all cursor-pointer flex items-center justify-center gap-3",
            "bg-transparent border-[4px] border-white shadow-[0_6px_0_0_#FFFFFF] text-white",
            "active:translate-y-[3px] active:shadow-[0_3px_0_0_#FFFFFF]",
            !playerName.trim() && "opacity-40 cursor-not-allowed",
          )}
        >
          <span>PLAY GAME</span>
        </motion.button>

        <p className="text-white/60 font-black uppercase text-lg tracking-widest">
          or
        </p>

        <motion.button
          onClick={() => {
            if (onViewLeaderboard) {
              onViewLeaderboard();
            } else {
              router.push("/leaderboard");
            }
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "w-full h-20 rounded-full uppercase tracking-[0.2em] font-black text-2xl transition-all",
            "bg-transparent border-[4px] border-white shadow-[0_6px_0_0_#FFFFFF] text-white",
            "active:translate-y-[3px] active:shadow-[0_3px_0_0_#FFFFFF]",
          )}
        >
          VIEW LEADERBOARD
        </motion.button>
      </div>
    </motion.div>
  );
}
