// Tujuan      : State machine sesi game (idle → playing → complete/failed → reset)
// Caller      : views/GameView.tsx
// Dependensi  : config/game.ts, lib/scoreUtils.ts
// Main Exports: useGameSession, GameSession
// Side Effects: -
"use client";

import { useCallback, useReducer } from "react";
import { GAME_LEVELS, type GameLevel, type AvatarId, type PuzzleImageId } from "@/config/game";
import { calculateScore } from "@/lib/scoreUtils";

export interface GameSession {
  playerName: string;
  avatar: AvatarId;
  level: GameLevel;
  image: PuzzleImageId;
  score: number;
  time: number;       // ms elapsed
  speed: number;      
  status: "idle" | "playing" | "paused" | "complete" | "failed";
}

type Action =
  | { type: "START"; payload: Pick<GameSession, "playerName" | "avatar" | "level" | "image"> }
  | { type: "TICK" }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "COMPLETE" }
  | { type: "RESET" };

function buildInitialSession(): GameSession {
  return {
    playerName: "",
    avatar: "profile-1",
    level: "easy",
    image: "puzzle-1",
    score: 0,
    time: 0,
    speed: 1,
    status: "idle",
  };
}

function reducer(state: GameSession, action: Action): GameSession {
  switch (action.type) {
    case "START": {
      const levelConfig = GAME_LEVELS[action.payload.level];
      return {
        ...state,
        ...action.payload,
        time: 0,
        speed: 1,
        score: 0,
        status: "playing",
      };
    }
    case "TICK": {
      if (state.status !== "playing") return state;
      return { ...state, time: state.time + 100 };
    }
    case "PAUSE":
      return state.status === "playing" ? { ...state, status: "paused" } : state;
    case "RESUME":
      return state.status === "paused" ? { ...state, status: "playing" } : state;
    case "COMPLETE": {
      return { ...state, score: 0, status: "complete" };
    }
    case "RESET":
      return buildInitialSession();
    default:
      return state;
  }
}

export function useGameSession() {
  const [session, dispatch] = useReducer(reducer, buildInitialSession());

  const start = useCallback(
    (payload: Pick<GameSession, "playerName" | "avatar" | "level" | "image">) =>
      dispatch({ type: "START", payload }),
    []
  );
  const tick = useCallback(() => dispatch({ type: "TICK" }), []);
  const pause = useCallback(() => dispatch({ type: "PAUSE" }), []);
  const resume = useCallback(() => dispatch({ type: "RESUME" }), []);
  const complete = useCallback(() => dispatch({ type: "COMPLETE" }), []);
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  return { session, start, tick, pause, resume, complete, reset };
}
