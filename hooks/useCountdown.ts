"use client";

import { useEffect, useRef } from "react";

export function useCountdown(active: boolean, onTick: () => void) {
  const tickRef = useRef(onTick);
  tickRef.current = onTick;

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => tickRef.current(), 1000);
    return () => clearInterval(id);
  }, [active]);
}
