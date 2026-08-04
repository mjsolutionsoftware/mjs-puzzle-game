// Tujuan      : Inisialisasi dan kontrol puzzle jigsaw via headbreaker + Konva
// Caller      : components/PuzzleCanvas.tsx
// Dependensi  : headbreaker (dynamic import), config/game.ts
// Main Exports: usePuzzle
// Side Effects: Memanipulasi DOM (#puzzle-container), mount/unmount canvas Konva
"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  CANVAS_WIDTH, CANVAS_HEIGHT,
  FRAME_WIDTH, FRAME_HEIGHT,
  PIECE_PROXIMITY, STROKE_WIDTH, LINE_SOFTNESS,
} from "@/config/game";
import type { GameLevel } from "@/config/game";
import { GAME_LEVELS } from "@/config/game";

interface UsePuzzleOptions {
  containerId: string;
  imageSrc: string;
  level: GameLevel;
  onComplete: () => void;
  active: boolean;
}

export function usePuzzle({ containerId, imageSrc, level, onComplete, active }: UsePuzzleOptions) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const canvasRef = useRef<any>(null);
  const completeCalled = useRef(false);

  const initPuzzle = useCallback(async () => {
    if (!active || typeof window === "undefined") return;

    // Monkey-patch Canvas2D getContext to always set willReadFrequently
    // This prevents the repeated Konva warning: "Canvas2D: Multiple readback operations..."
    if (!(HTMLCanvasElement.prototype as any).__wrf_patched) {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, attrs?: any) {
        if (type === "2d") {
          return origGetContext.call(this, type, { ...attrs, willReadFrequently: true });
        }
        return origGetContext.call(this, type, attrs);
      } as any;
      (HTMLCanvasElement.prototype as any).__wrf_patched = true;
    }

    const headbreaker = await import("headbreaker");

    const container = document.getElementById(containerId);
    if (!container) return;

    // Clear any previous canvas
    if (canvasRef.current) {
      canvasRef.current.clear?.();
      canvasRef.current = null;
    }
    container.innerHTML = "";
    completeCalled.current = false;

    // Suppress non-passive touchmove warning
    const touchHandler = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    container.addEventListener("touchmove", touchHandler, { passive: false });

    const { cols, rows } = GAME_LEVELS[level];

    // Piece size based on FRAME dimensions (drop area)
    const pieceSize = {
      x: Math.floor(FRAME_WIDTH / cols),
      y: Math.floor(FRAME_HEIGHT / rows),
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      // Texture canvas at 2x resolution for sharp rendering
      const texW = FRAME_WIDTH * 2;
      const texH = FRAME_HEIGHT * 2;

      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = texW;
      tempCanvas.height = texH;
      const ctx = tempCanvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        const imgRatio = img.width / img.height;
        const targetRatio = texW / texH;

        let sx = 0, sy = 0, sWidth = img.width, sHeight = img.height;

        if (imgRatio > targetRatio) {
          sWidth = img.height * targetRatio;
          sx = (img.width - sWidth) / 2;
        } else {
          sHeight = img.width / targetRatio;
          sy = (img.height - sHeight) / 2;
        }

        ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, texW, texH);
      }

      const canvas = new headbreaker.Canvas(containerId, {
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        pieceSize,
        proximity: PIECE_PROXIMITY,
        strokeWidth: STROKE_WIDTH,
        lineSoftness: LINE_SOFTNESS,
        image: tempCanvas as any,
        fixed: true,
        preventOffstageDrag: true,
        painter: new headbreaker.painters.Konva(),
        outline: new headbreaker.Outline.Rounded({ bezelize: true }),
      });

      canvas.adjustImagesToPuzzleWidth();

      canvas.autogenerate({
        horizontalPiecesCount: cols,
        verticalPiecesCount: rows,
      });

      // Center the assembled puzzle in the frame area
      const puzzleWidth = pieceSize.x * cols;
      const puzzleHeight = pieceSize.y * rows;
      const frameLeft = (CANVAS_WIDTH - FRAME_WIDTH) / 2;
      const frameTop = (CANVAS_HEIGHT - FRAME_HEIGHT) / 2;
      // Center puzzle within the frame
      const offsetX = frameLeft + (FRAME_WIDTH - puzzleWidth) / 2;
      const offsetY = frameTop + (FRAME_HEIGHT - puzzleHeight) / 2;

      const pieces = (canvas.puzzle as any).pieces || [];
      if (pieces.length > 0) {
        const topLeftPiece = pieces[0];
        const currentX = topLeftPiece.centralAnchor.x - pieceSize.x / 2;
        const currentY = topLeftPiece.centralAnchor.y - pieceSize.y / 2;
        canvas.puzzle.translate(offsetX - currentX, offsetY - currentY);
      }

      // Draw the puzzle initially assembled
      canvas.draw();

      // Delay 1.5s, then animate scatter pieces OUTSIDE the frame
      setTimeout(() => {
        if (!canvas.puzzle) return;

        // Disconnect all pieces logically first so they do not move together when clicked/dragged
        (canvas.puzzle as any).disconnect();

        // Predefined grid of slots around the border to ensure NO overlapping and neat arrangement
        const generatedSlots: { x: number; y: number }[] = [];
        const leftX = 115;
        const rightX = 885;
        const topY = 150;
        const bottomY = 1250;

        if (cols === 3 && rows === 3) {
          // Perfectly optimized slots for Easy (3x3, 9 pieces) matching the reference UI exactly
          generatedSlots.push(
            { x: leftX, y: 220 }, // Left Top
            { x: leftX, y: 560 }, // Left Middle
            { x: leftX, y: 900 }, // Left Bottom
            { x: rightX, y: 220 }, // Right Top
            { x: rightX, y: 560 }, // Right Middle
            { x: rightX, y: 900 }, // Right Bottom
            { x: 500, y: 150 }, // Top Middle
            { x: 330, y: 1250 }, // Bottom Middle-Left
            { x: 670, y: 1250 } // Bottom Middle-Right
          );
        } else {
          // Dynamic slot calculation for other levels (e.g. 4x4, 5x5)
          const pad = 20;
          const hPadding = 30;
          const numSide = Math.floor(CANVAS_HEIGHT / (pieceSize.y + hPadding));
          for (let i = 0; i < numSide; i++) {
            const y = pad + pieceSize.y / 2 + i * (pieceSize.y + hPadding);
            if (y < CANVAS_HEIGHT - pieceSize.y / 2) {
              generatedSlots.push({ x: leftX, y });
              generatedSlots.push({ x: rightX, y });
            }
          }

          const wPadding = 30;
          const numTop = Math.floor((rightX - leftX - 100) / (pieceSize.x + wPadding));
          for (let i = 0; i < numTop; i++) {
            const x = leftX + 50 + pieceSize.x / 2 + i * (pieceSize.x + wPadding);
            generatedSlots.push({ x, y: topY });
            generatedSlots.push({ x, y: bottomY });
          }
        }

        // Shuffle generated slots to ensure random scatter locations for pieces
        const shuffledSlots = [...generatedSlots].sort(() => Math.random() - 0.5);

        // Add a small natural jitter (±10px) to each slot to make it look active/dynamic
        const animSlots = shuffledSlots.map(slot => ({
          x: slot.x + (Math.random() - 0.5) * 20,
          y: slot.y + (Math.random() - 0.5) * 20
        }));

        // Calculate translation deltas for each piece to go to their assigned slot
        const animations = pieces.map((piece: any, idx: number) => {
          const slot = animSlots[idx % animSlots.length];
          const cx = piece.centralAnchor.x;
          const cy = piece.centralAnchor.y;
          const targetDx = slot.x - cx;
          const targetDy = slot.y - cy;

          return { piece, targetDx, targetDy };
        });

        // Time-based custom tween animation
        const duration = 2000;
        const startTime = performance.now();
        let lastProgress = 0;

        const animate = (time: number) => {
          const elapsed = time - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Cubic ease-out
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const deltaProgress = easeOut - lastProgress;
          lastProgress = easeOut;

          animations.forEach(({ piece, targetDx, targetDy }: any) => {
            piece.translate(targetDx * deltaProgress, targetDy * deltaProgress);
          });

          canvas.redraw();

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            // Animation complete, attach validator
            canvas.attachRelativePositionValidator();
            canvas.onValid(() => {
              if (!completeCalled.current) {
                completeCalled.current = true;
                onComplete();
              }
            });
          }
        };

        requestAnimationFrame(animate);
      }, 1500);

      canvasRef.current = canvas;
    };
  }, [active, containerId, imageSrc, level, onComplete]);

  useEffect(() => {
    initPuzzle();
    return () => {
      canvasRef.current?.clear?.();
      canvasRef.current = null;
    };
  }, [initPuzzle]);

  const restart = useCallback(() => {
    initPuzzle();
  }, [initPuzzle]);

  return { restart };
}
