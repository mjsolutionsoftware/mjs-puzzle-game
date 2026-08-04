"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SetupView } from "@/views/SetupView";
import { InstructionView } from "@/views/InstructionView";
import { GameView } from "@/views/GameView";
import { RootLayout } from "@/components/layout/RootLayout";
import type { AvatarId, PuzzleImageId } from "@/config/game";
import { AVATARS, PUZZLE_IMAGES } from "@/config/game";
import { cn } from "@/lib/utils";

type Screen = "setup" | "instruction" | "game";

interface PlayerState {
  name: string;
  avatar: AvatarId;
  image: PuzzleImageId;
}

export default function Page() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [player, setPlayer] = useState<PlayerState>({
    name: "",
    avatar: AVATARS[0].id,
    image: PUZZLE_IMAGES[0].id,
  });

  const handleRegister = (
    name: string,
    avatarId: AvatarId,
    imageId: PuzzleImageId,
  ) => {
    setPlayer({ name, avatar: avatarId, image: imageId });
    setScreen("instruction");
  };

  const handleStartGame = () => {
    setScreen("game");
  };

  const handleGameOver = () => {
    // Result modal is handled inside GameView for the puzzle game, or we can handle it here.
    // For now, we'll let GameView handle its own result state to match puzzle logic,
    // but keep it active.
  };

  return (
    <RootLayout>
      <AnimatePresence mode="wait">
        {screen === "setup" && (
          <SetupView key="setup" onStart={handleRegister} />
        )}
        {screen === "instruction" && (
          <InstructionView key="instruction" onStart={handleStartGame} />
        )}
      </AnimatePresence>

      <div
        className={cn("absolute inset-0 z-40", screen !== "game" && "hidden")}
      >
        {screen === "game" && (
          <GameView
            playerName={player.name}
            avatar={player.avatar}
            image={player.image}
            isActive={screen === "game"}
            onGameOver={handleGameOver}
            onPlayAgain={() => setScreen("setup")}
          />
        )}
      </div>
    </RootLayout>
  );
}
