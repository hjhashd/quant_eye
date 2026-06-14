"use client";

import React, { useMemo } from 'react';
import {
  Activity,
  Zap,
  TrendingDown,
  Search
} from 'lucide-react';
import { cn } from "@/lib/utils";

import { GlassCard } from "@/components/ui/GlassCard";
import { AISeal } from "@/components/AISeal";
import { StatCard } from "@/components/StatCard";
import { getRandomPoem } from "@/lib/poems";

export default function Overview() {
  const poem = useMemo(() => getRandomPoem('market'), []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden font-serif select-none">
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 pt-12 pb-32">
        <div className="flex justify-between items-end mb-12 animate-fade-in">
          <div>
            <h1 className="text-4xl text-white/90 font-light tracking-[0.3em] mb-2">概览</h1>
            <p className="text-white/30 text-sm tracking-[0.5em]">{poem.content}</p>
          </div>
          <AISeal analysis="智·鉴" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatCard label="总资产净值" value="¥ 2,840,500" change={12.5} trend="up" />
          <StatCard label="今日收益" value="+¥ 12,450" change={0.45} trend="up" />
          <StatCard label="仓位风险" value="中等" trend="neutral" />
          <StatCard label="AI 评分" value="88" change={2} trend="up" />
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <GlassCard title="资产走势" action={<Activity size={16} className="text-teal-200/50" />}>
              <div className="h-64 flex items-end justify-between gap-2 px-4 pb-4">
                {[40, 60, 45, 70, 55, 80, 75, 90, 85, 95, 80, 100].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                    <div
                      className="w-full bg-teal-400/20 group-hover:bg-teal-400/40 transition-all duration-500 rounded-t-sm"
                      style={{ height: `${val}%` }}
                    />
                    <span className="text-[10px] text-white/20">{i + 1}月</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-6">
              <GlassCard title="热门持仓">
                <div className="space-y-4">
                  {[
                    { name: "腾讯控股", change: "+2.4%", price: "324.5" },
                    { name: "贵州茅台", change: "-0.8%", price: "1680.0" },
                    { name: "宁德时代", change: "+1.5%", price: "156.2" }
                  ].map((stock, i) => (
                    <div key={i} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0">
                      <span className="text-white/60 text-sm">{stock.name}</span>
                      <div className="text-right">
                        <div className="text-white/80 text-sm">{stock.price}</div>
                        <div className={cn("text-[10px]", stock.change.startsWith('+') ? "text-teal-400/60" : "text-rose-400/60")}>
                          {stock.change}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <GlassCard title="最近交易">
                <div className="space-y-4 text-xs text-white/40">
                  <div className="flex justify-between"><span>买入 比亚迪</span><span>10:24</span></div>
                  <div className="flex justify-between"><span>卖出 美团-W</span><span>昨日</span></div>
                  <div className="flex justify-between"><span>买入 东方财富</span><span>周二</span></div>
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <GlassCard title="AI 深度洞察" className="bg-teal-400/[0.03]">
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded-lg bg-teal-400/10"><Zap size={16} className="text-teal-400" /></div>
                  <div>
                    <h4 className="text-white/80 text-sm mb-1 font-medium">市场情绪：乐观</h4>
                    <p className="text-white/40 text-xs leading-relaxed">当前市场流动性充沛，科技板块表现强势，建议关注国产替代相关标得。</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded-lg bg-rose-400/10"><TrendingDown size={16} className="text-rose-400" /></div>
                  <div>
                    <h4 className="text-white/80 text-sm mb-1 font-medium">风险预警</h4>
                    <p className="text-white/40 text-xs leading-relaxed">消费板块估值修复已近尾声，短期波动风险加大，建议适当减持。</p>
                  </div>
                </div>
                <button className="w-full py-3 rounded-lg border border-teal-400/20 text-teal-400/80 text-xs tracking-widest hover:bg-teal-400/5 transition-all">
                  获取完整策略报告
                </button>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="relative group">
                <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-teal-400 transition-colors" />
                <input
                  type="text"
                  placeholder="寻找市场灵感..."
                  className="w-full bg-transparent border-none outline-none pl-8 py-2 text-white/60 placeholder:text-white/10 text-sm tracking-widest"
                />
              </div>
            </GlassCard>
          </div>
        </div>
      </div>



      <style jsx global>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 1.5s ease-out forwards; }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; opacity: 0; }
      `}</style>
    </div>
  );
}


