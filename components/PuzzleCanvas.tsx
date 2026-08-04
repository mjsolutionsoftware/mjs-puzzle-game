// Tujuan      : Render headbreaker canvas dengan frame drop-area overlay
// Caller      : views/GameView.tsx
// Dependensi  : hooks/usePuzzle, config/game
// Main Exports: PuzzleCanvas
// Side Effects: mount DOM #puzzle-container
"use client";

import { useState, useCallback } from "react";
import { usePuzzle } from "@/hooks/usePuzzle";
import type { GameLevel, PuzzleImageId } from "@/config/game";
import { PUZZLE_IMAGES, CANVAS_WIDTH, CANVAS_HEIGHT, FRAME_WIDTH, FRAME_HEIGHT } from "@/config/game";

const CONTAINER_ID = "puzzle-container";

interface PuzzleCanvasProps {
  level: GameLevel;
  image: PuzzleImageId;
  active: boolean;
  onComplete: () => void;
}

export function PuzzleCanvas({ level, image, active, onComplete }: PuzzleCanvasProps) {
  const [isWon, setIsWon] = useState(false);
  const imageSrc = PUZZLE_IMAGES.find((i) => i.id === image)?.src ?? PUZZLE_IMAGES[0].src;

  const handlePuzzleComplete = useCallback(() => {
    setIsWon(true);
    setTimeout(() => {
      onComplete();
    }, 2500);
  }, [onComplete]);

  usePuzzle({ containerId: CONTAINER_ID, imageSrc, level, onComplete: handlePuzzleComplete, active });

  // Frame position within the canvas (centered)
  const frameLeft = (CANVAS_WIDTH - FRAME_WIDTH) / 2;
  const frameTop = (CANVAS_HEIGHT - FRAME_HEIGHT) / 2;

  return (
    <div
      className="relative"
      style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}
    >
      {/* Visual Frame — the drop area where solved puzzle goes */}
      {active && !isWon && (
        <div
          className="absolute border-2 border-white/40 rounded-lg pointer-events-none z-20"
          style={{
            width: FRAME_WIDTH,
            height: FRAME_HEIGHT,
            left: frameLeft,
            top: frameTop,
          }}
        />
      )}

      {/* Headbreaker Canvas Container — fills entire playing field */}
      <div
        id={CONTAINER_ID}
        className="absolute inset-0 z-10 transition-opacity duration-1000"
        style={{ opacity: isWon ? 0 : 1 }}
      />
    </div>
  );
}
