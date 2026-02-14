"use client";

import { useEffect, useState } from "react";

const ReadingProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      // Get scroll position
      const scrollTop = window.scrollY;
      // Get total scrollable height
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      // Calculate progress percentage
      const scrollPercent = (scrollTop / docHeight) * 100;

      setProgress(scrollPercent);
    };

    // Update on scroll
    window.addEventListener("scroll", updateProgress);
    // Update on mount
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-base-300/30 z-50 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-150 ease-out shadow-[0_0_10px_rgba(var(--p),0.5)]"
        style={{
          width: `${progress}%`,
          boxShadow: '0 0 10px hsl(var(--p) / 0.6), 0 0 20px hsl(var(--p) / 0.4)'
        }}
      />
    </div>
  );
};

export default ReadingProgress;
