"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PuzzleCanvas } from "@/components/PuzzleCanvas";
import { WinModal } from "@/components/WinModal";
import { useGameSession } from "@/hooks/useGameSession";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import type { AvatarId, PuzzleImageId } from "@/config/game";
import Image from "next/image";

interface GameViewProps {
  playerName: string;
  avatar: AvatarId;
  image: PuzzleImageId;
  isActive: boolean;
  onGameOver: () => void;
  onPlayAgain: () => void;
}

export function GameView({ playerName, avatar, image, isActive, onGameOver, onPlayAgain }: GameViewProps) {
  const router = useRouter();
  const { session, start, tick, complete } = useGameSession();
  const { submit } = useLeaderboard();
  const [submitting, setSubmitting] = useState(false);

  // Auto-start when view becomes active
  useEffect(() => {
    if (isActive && session.status === "idle") {
      start({ playerName, avatar, level: "easy", image });
    }
  }, [isActive, session.status, start, playerName, avatar, image]);

  // Tick the timer
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (session.status === "playing") {
      intervalId = setInterval(tick, 100);
    }
    return () => clearInterval(intervalId);
  }, [session.status, tick]);

  useEffect(() => {
    if (session.status === "playing" && session.time >= 300000) {
      onGameOver(); // Time's up, failed.
    }
  }, [session.time, session.status, onGameOver]);

  const handleComplete = useCallback(() => {
    complete();
  }, [complete]);

  const handleGoLeaderboard = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await submit({
        player_name: session.playerName,
        avatar: session.avatar,
        level: session.level,
        image: session.image,
        score: 0,
        time: session.time,
        speed: session.speed,
      });
    } catch (err) {
      console.error("Failed to submit score:", err);
    } finally {
      setSubmitting(false);
      onGameOver();
      router.push("/leaderboard");
    }
  };

  // Calculate formatted time (mm:ss)
  const seconds = Math.floor(session.time / 1000);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const formattedTime = `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;

  const maxTimeMs = 300000; // 5 minutes
  const timeLeftMs = Math.max(maxTimeMs - session.time, 0);
  const leftM = Math.floor(timeLeftMs / 60000);
  const leftS = Math.floor((timeLeftMs % 60000) / 1000);
  const formattedTimeLeft = `${leftM.toString().padStart(2, "0")}:${leftS.toString().padStart(2, "0")}`;
  const progressPercent = Math.max(0, Math.min(100, (session.time / maxTimeMs) * 100));

  if (!isActive) return null;

  return (
    <div className="relative w-[1080px] h-[1920px] overflow-hidden flex flex-col items-center">
      {/* Canvas Area — fills space between header and timer */}
      <div className="relative flex-1 w-full flex items-center justify-center">
        <PuzzleCanvas
          level={session.level}
          image={session.image}
          active={session.status === "playing"}
          onComplete={handleComplete}
        />
      </div>

      {/* Timer HUD */}
      <div className="absolute bottom-40 w-full px-20 flex flex-col items-center gap-6 z-20">
        <p className="text-white font-black text-2xl uppercase tracking-widest">
          Time Left: {formattedTimeLeft}
        </p>

        {/* Custom Progress Bar with Lightbulb thumb */}
        <div className="relative w-full max-w-[600px] h-4 bg-white rounded-full">
          {/* Fill bar */}
          <div
            className="absolute left-0 top-0 h-full bg-[#381C59] rounded-full transition-all duration-300"
            style={{ width: `${100 - progressPercent}%` }}
          />
          {/* Thumb (Lightbulb) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-300"
            style={{
              left: `${100 - progressPercent}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="relative w-12 h-12">
              <Image
                src="/product-1.webp"
                alt="progress thumb"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Result Modal */}
      <AnimatePresence>
        {session.status === "complete" && (
          <WinModal
            formattedTime={formattedTime}
            onLeaderboard={handleGoLeaderboard}
            submitting={submitting}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
