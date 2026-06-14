"use client";

import React from 'react';
import {
  Settings as SettingsIcon,
  Wind,
  Shield,
  Key,
  Palette,
  ChevronRight,
  User,
  Eye
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

import { useZen } from "@/context/ZenContext";

type SettingItem =
  | {
    label: string;
    type: "slider";
    value: number;
    onChange?: (v: number) => void;
    min?: number;
    max?: number;
    step?: number;
    sub?: string;
  }
  | {
    label: string;
    type: "toggle";
    value: boolean;
    onChange?: (v: boolean) => void;
    sub?: string;
  }
  | {
    label: string;
    type: "input";
    value: string;
    onChange?: (v: string) => void;
    placeholder?: string;
    inputType?: React.HTMLInputTypeAttribute;
    sub?: string;
  }
  | {
    label: string;
    type: "select";
    value: string;
    options: string[];
    onChange?: (v: string) => void;
    sub?: string;
  }
  | {
    label: string;
    type: "status";
    value: string;
    color?: string;
    sub?: string;
  };

type SettingSection = {
  title: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  items: SettingItem[];
};

export default function Settings() {
  const { settings, updateSettings } = useZen();

  const { mistDensity, rainIntensity, snowIntensity, starDensity, inkTone, zenMode, interactionRipple } = settings;

  const settingSections: SettingSection[] = [
    {
      title: "意境调节",
      icon: Palette,
      items: [
        { label: "烟雾浓度", type: "slider", value: mistDensity, onChange: (v: number) => updateSettings({ mistDensity: v }) },
        { label: "雨势强弱", type: "slider", value: rainIntensity, onChange: (v: number) => updateSettings({ rainIntensity: v }) },
        { label: "雪落无声", type: "slider", value: snowIntensity, onChange: (v: number) => updateSettings({ snowIntensity: v }) },
        { label: "繁星点点", type: "slider", value: starDensity, onChange: (v: number) => updateSettings({ starDensity: v }) },
        { label: "墨色温润", type: "select", options: ["charcoal", "indigo", "sepia"], value: inkTone, onChange: (v: string) => updateSettings({ inkTone: v }) },
        { label: "禅意模式", type: "toggle", value: zenMode, onChange: (v: boolean) => updateSettings({ zenMode: v }) },
      ]
    },
    {
      title: "交互体验",
      icon: Wind,
      items: [
        { label: "点击涟漪", type: "toggle", value: interactionRipple, onChange: (v: boolean) => updateSettings({ interactionRipple: v }) },
        { label: "诗词展示", type: "toggle", value: true },
      ]
    },
    {
      title: "灵智管理",
      icon: Key,
      items: [
        {
          label: "AI API 地址",
          type: "input",
          value: settings.aiApiUrl,
          inputType: "text",
          onChange: (v: string) => updateSettings({ aiApiUrl: v }),
          placeholder: "https://api.openai.com/v1"
        },
        {
          label: "AI API 密钥",
          type: "input",
          value: settings.aiApiKey,
          inputType: "password",
          onChange: (v: string) => updateSettings({ aiApiKey: v }),
          placeholder: "sk-..."
        },
        { label: "策略引擎", type: "select", options: ["灵枢-稳健", "惊蛰-激进", "大寒-防御"], value: "灵枢-稳健" },
      ]
    },
    {
      title: "安全与通知",
      icon: Shield,
      items: [
        { label: "异常波动警报", type: "toggle", value: true },
        { label: "双重身份验证", type: "status", value: "已启用", color: "text-jade" },
      ]
    }
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden font-serif select-none text-paper">
      <div className="relative z-30 w-full h-full p-8 lg:p-12 flex flex-col">

        {/* 顶部标题 */}
        <header className="flex justify-between items-end mb-12 animate-fade-in">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-white/20 bg-white/5 flex items-center justify-center rounded-sm backdrop-blur-md">
                <SettingsIcon size={20} className="text-teal-200/70" />
              </div>
              <div>
                <h1 className="text-3xl tracking-[0.4em] font-light text-white/90">系统调息</h1>
                <p className="text-[10px] text-white/30 tracking-[0.6em] uppercase mt-1">System Calibration</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-white/40">
            <User size={18} strokeWidth={1.2} />
            <span className="text-sm tracking-widest">灵枢用户 (Zen Master)</span>
          </div>
        </header>

        {/* 设置主体 */}
        <div className="flex-1 grid grid-cols-12 gap-12 overflow-hidden">
          {/* 左侧菜单 */}
          <div className="col-span-3 flex flex-col gap-2 animate-fade-in">
            {settingSections.map((section, i) => (
              <button key={i} className={cn(
                "flex items-center gap-4 p-4 rounded-sm transition-all duration-500 text-left group",
                i === 0 ? "bg-white/5 border border-white/10 text-white" : "text-white/40 hover:text-white/70 hover:bg-white/[0.02]",
                "ripple"
              )}>
                <section.icon size={18} strokeWidth={1.2} className={i === 0 ? "text-teal-200/70" : ""} />
                <span className="text-sm tracking-[0.3em]">{section.title}</span>
                {i === 0 && <div className="ml-auto w-1 h-4 bg-teal-200/40 blur-[1px]" />}
              </button>
            ))}

            <div className="mt-auto p-6 border-t border-white/5">
              <div className="flex items-center gap-3 opacity-30 grayscale hover:grayscale-0 hover:opacity-60 transition-all duration-1000">
                <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center">
                  <Wind size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] tracking-widest">Mist OS</span>
                  <span className="text-[8px] font-mono tracking-tighter">v3.4.0-ZEN</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧详情 */}
          <div className="col-span-9 overflow-y-auto pr-4 custom-scrollbar animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex flex-col gap-10">
              {settingSections.map((section, idx) => (
                <div key={idx} className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <h2 className="text-xs text-white/20 tracking-[0.5em] uppercase whitespace-nowrap">{section.title}</h2>
                    <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {section.items.map((item, i) => (
                      <GlassCard key={i} className="p-6 bg-white/[0.01] border-white/5 hover:border-white/10 transition-all duration-700">
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-white/70 tracking-widest">{item.label}</span>
                            {item.sub && <span className="text-[10px] text-white/20 font-mono tracking-tighter">{item.sub}</span>}
                          </div>

                          <div className="flex items-center gap-6">
                            {item.type === "slider" && (
                              <div className="flex items-center gap-4 w-48">
                                <input
                                  type="range"
                                  min={item.min || "0"}
                                  max={item.max || "100"}
                                  step={item.step || "1"}
                                  value={(item.value as number) ?? 0}
                                  onChange={(e) => item.onChange?.(parseInt(e.target.value))}
                                  className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-teal-200/60"
                                />
                                <span className="text-[10px] font-mono text-white/40 w-8">{(item.value as number) ?? 0}%</span>
                              </div>
                            )}

                            {item.type === "toggle" && (
                              <button
                                onClick={() => item.onChange?.(!item.value)}
                                className={cn(
                                  "w-10 h-5 rounded-full transition-all duration-500 relative p-1",
                                  item.value ? "bg-jade/40" : "bg-white/5",
                                  "ripple"
                                )}
                              >
                                <div className={cn(
                                  "w-3 h-3 rounded-full transition-all duration-500",
                                  item.value ? "bg-teal-100 translate-x-5 shadow-[0_0_8px_rgba(255,255,255,0.5)]" : "bg-white/20"
                                )} />
                              </button>
                            )}

                            {item.type === "input" && (
                              <div className="flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-2 rounded-sm focus-within:border-white/20 transition-all w-64">
                                <input
                                  type={item.inputType || "password"}
                                  placeholder={item.placeholder}
                                  value={(item.value as string) || ""}
                                  onChange={(e) => item.onChange?.(e.target.value)}
                                  className="bg-transparent border-none outline-none text-xs text-white/60 font-mono tracking-widest w-full"
                                />
                                {(item.inputType === "password" || !item.inputType) && <Eye size={14} className="text-white/20" />}
                              </div>
                            )}

                            {item.type === "select" && (
                              <div
                                onClick={() => {
                                  if (item.options && item.onChange) {
                                    const currentIndex = item.options.indexOf(item.value as string);
                                    const nextIndex = (currentIndex + 1) % item.options.length;
                                    item.onChange(item.options[nextIndex]);
                                  }
                                }}
                                className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors cursor-pointer group"
                              >
                                <span className="text-xs tracking-widest">{item.value as string}</span>
                                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                              </div>
                            )}

                            {item.type === "status" && (
                              <span className={cn("text-xs tracking-widest", item.color)}>{item.value as string}</span>
                            )}
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>



      </div>

      <style jsx global>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 1.5s ease-out forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 2px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.1); }
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          background: #99f6e4;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(153, 246, 228, 0.5);
        }
      `}</style>
    </div>
  );
}
