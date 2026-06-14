"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface ZenSettings {
  mistDensity: number;
  rainIntensity: number;
  snowIntensity: number;
  starDensity: number;
  inkTone: string;
  zenMode: boolean;
  interactionRipple: boolean;
  aiApiUrl: string;
  aiApiKey: string;
}

interface ZenContextType {
  settings: ZenSettings;
  updateSettings: (newSettings: Partial<ZenSettings>) => void;
  mousePos: { x: number; y: number };
}

const defaultSettings: ZenSettings = {
  mistDensity: 40,
  rainIntensity: 30,
  snowIntensity: 0,
  starDensity: 0,
  inkTone: "charcoal",
  zenMode: true,
  interactionRipple: true,
  aiApiUrl: "https://api.openai.com/v1",
  aiApiKey: "",
};

const ZenContext = createContext<ZenContextType | undefined>(undefined);

export function ZenProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<ZenSettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 初始化时从本地存储加载
  useEffect(() => {
    const id = window.setTimeout(() => {
      const saved = localStorage.getItem("zen-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setSettings((prev) => ({ ...prev, ...parsed }));
        } catch (e) {
          console.error("Failed to parse saved zen settings", e);
        }
      }
      setIsLoaded(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // 设置变更时保存到本地存储
  const updateSettings = (newSettings: Partial<ZenSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem("zen-settings", JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    if (!isLoaded) return;
    const root = document.documentElement;
    const tones: Record<string, [string, string, string]> = {
      charcoal: ["#1a2a3a", "#243444", "#2c3e50"],
      indigo: ["#1a1c2c", "#242a44", "#2c3450"],
      sepia: ["#2c241a", "#3a3424", "#443e2c"],
    };
    const [from, via, to] = tones[settings.inkTone] || tones.charcoal;
    root.style.setProperty("--ink-from", from);
    root.style.setProperty("--ink-via", via);
    root.style.setProperty("--ink-to", to);
    root.setAttribute("data-zen-mode", settings.zenMode ? "on" : "off");
    root.setAttribute("data-ripple", settings.interactionRipple ? "on" : "off");
  }, [settings, isLoaded]);

  return (
    <ZenContext.Provider value={{ settings, updateSettings, mousePos }}>
      {isLoaded ? children : <div className="bg-[#1a2a3a] w-full h-screen" />}
    </ZenContext.Provider>
  );
}

export function useZen() {
  const context = useContext(ZenContext);
  if (context === undefined) {
    throw new Error("useZen must be used within a ZenProvider");
  }
  return context;
}
