"use client";

import React, { useRef } from "react";
import { useZen } from "@/context/ZenContext";
import { useZenScene } from "@/lib/useZenScene";

export function GlobalZenScene() {
  const { settings, mousePos } = useZen();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { mistDensity, rainIntensity, snowIntensity, starDensity } = settings;

  useZenScene({
    canvasRef,
    mistDensity,
    rainIntensity,
    snowIntensity,
    starDensity,
    enabled: true
  });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-ink">
      <div className="absolute inset-0 z-0 transition-all duration-1000 bg-ink-gradient" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 opacity-60 transition-opacity duration-1000"
      />
    </div>
  );
}
