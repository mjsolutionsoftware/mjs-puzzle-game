"use client";

import { useEffect, useState } from "react";

export function ScaleWrapper({ children }: { children: React.ReactNode }) {
  const [scale, setScale] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateScale = () => {
      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      
      const scaleHeight = windowHeight / 1920;
      const scaleWidth = windowWidth / 1080;
      
      // Scale to fit whichever dimension is smaller, ensuring the whole 1080x1920 is visible
      setScale(Math.min(scaleHeight, scaleWidth));
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Prevent flash of unscaled content
  if (!mounted) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-transparent overflow-hidden">
        <div style={{ width: 1080, height: 1920, opacity: 0 }} />
      </div>
    );
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-transparent overflow-hidden">
      <div 
        style={{ 
          width: 1080, 
          height: 1920, 
          transform: `scale(${scale})`,
          transformOrigin: "center center"
        }}
        className="relative flex-shrink-0"
      >
        {children}
      </div>
    </div>
  );
}
