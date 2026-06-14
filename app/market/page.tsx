"use client";

import React, { useState, useMemo } from 'react';
import { 
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  LineChart,
  Wind
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { InkChart } from "@/components/InkChart";
import { AISeal } from "@/components/AISeal";
import { cn } from "@/lib/utils";
import { getRandomPoem } from "@/lib/poems";

// 模拟市场数据
const TOP_ASSETS = [
  { name: "腾讯控股", symbol: "00700.HK", price: "324.5", change: 2.4, volume: "1.2B" },
  { name: "贵州茅台", symbol: "600519.SH", price: "1680.0", change: -0.8, volume: "0.8B" },
  { name: "宁德时代", symbol: "300750.SZ", price: "156.2", change: 1.5, volume: "2.1B" },
  { name: "阿里巴巴", symbol: "09988.HK", price: "72.4", change: -1.2, volume: "1.5B" },
  { name: "中国平安", symbol: "601318.SH", price: "40.5", change: 0.5, volume: "0.9B" },
];

const INDICES = [
  { name: "上证", value: "3,102", change: "+0.45%", trend: "up" },
  { name: "深证", value: "10,128", change: "-0.32%", trend: "down" },
  { name: "恒生", value: "17,542", change: "+1.25%", trend: "up" },
  { name: "纳指", value: "14,897", change: "+0.88%", trend: "up" },
];

import { useZen } from "@/context/ZenContext";

export default function Market() {
  const [activeIndex, setActiveIndex] = useState(0);
  const poem = useMemo(() => getRandomPoem('market'), []);

  return (
    <div className="relative w-full h-screen overflow-hidden font-serif select-none text-paper">
      <div className="relative z-30 w-full h-full p-8 lg:p-12 grid grid-cols-12 gap-8">
        
        {/* 左侧：指数印章列 */}
        <div className="col-span-2 flex flex-col gap-6 animate-fade-in">
          <div className="mb-4">
             <h2 className="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-4">Market Indices</h2>
             <div className="w-12 h-[1px] bg-white/10"></div>
          </div>
          
          {INDICES.map((idx, i) => (
            <div 
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative group cursor-pointer transition-all duration-700",
                activeIndex === i ? "translate-x-2" : "hover:translate-x-1"
              )}
            >
              <div className={cn(
                "w-full aspect-[3/4] rounded-sm border p-4 flex flex-col justify-between transition-all duration-500",
                activeIndex === i 
                  ? "bg-white/[0.08] border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.05)]" 
                  : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10"
              )}>
                <div className="flex justify-between items-start">
                  <span className="text-white/40 text-[10px] tracking-widest [writing-mode:vertical-rl]">{idx.name}</span>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    idx.trend === 'up' ? "bg-jade shadow-[0_0_8px_#7A9A95]" : "bg-rouge shadow-[0_0_8px_#C85554]"
                  )} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl text-white/90 font-light font-mono tracking-tighter">{idx.value}</span>
                  <span className={cn(
                    "text-[10px] font-mono mt-1",
                    idx.trend === 'up' ? "text-jade" : "text-rouge"
                  )}>
                    {idx.change}
                  </span>
                </div>
              </div>
              {activeIndex === i && (
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-teal-200/40 blur-[1px]"></div>
              )}
            </div>
          ))}
        </div>

        {/* 中间：主视觉与深度分析 */}
        <div className="col-span-7 flex flex-col gap-8">
          {/* 顶部诗意标题 */}
          <header className="flex justify-between items-end animate-fade-in">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border border-white/20 flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-0 transition-transform duration-700">
                  <LineChart size={16} className="text-teal-200/60 -rotate-45" />
                </div>
                <h1 className="text-3xl tracking-[0.4em] font-light text-white/90">万象观潮</h1>
              </div>
              <p className="text-white/30 text-xs tracking-[0.6em] pl-12">
                {poem.content}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-1">
               <div className="text-[10px] text-white/20 tracking-[0.3em] uppercase">Volatility</div>
               <div className="flex items-center gap-2">
                  <Wind size={14} className="text-jade/60 animate-pulse" />
                  <span className="text-sm text-jade/80 tracking-widest font-light">微风 (Gentle)</span>
               </div>
            </div>
          </header>

          {/* 主图表卡片 */}
          <div className="flex-1 relative min-h-[400px]">
             <GlassCard className="h-full bg-white/[0.03] border-white/10 p-8 flex flex-col">
                <div className="flex justify-between items-center mb-10">
                   <div className="flex items-center gap-4">
                      <div className="px-3 py-1 border border-jade/30 rounded-full text-[10px] text-jade tracking-widest">
                         实时行情
                      </div>
                      <h3 className="text-sm tracking-[0.2em] text-white/60 uppercase">
                        {INDICES[activeIndex].name}指数收益路径
                      </h3>
                   </div>
                   <div className="flex gap-4">
                      {['分时', '五日', '月度'].map((t, i) => (
                        <button key={t} className={cn(
                          "text-[10px] tracking-widest transition-all duration-300 px-3 py-1 rounded-full border ripple",
                          i === 0 ? "bg-white/10 border-white/20 text-white" : "border-white/5 text-white/30 hover:text-white/60"
                        )}>{t}</button>
                      ))}
                   </div>
                </div>
                
                <div className="flex-1 relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-teal-500/5 to-transparent pointer-events-none rounded-xl"></div>
                   <InkChart title="" />
                </div>

                <div className="mt-8 grid grid-cols-3 gap-8 border-t border-white/5 pt-8">
                   {[
                     { label: '成交额', value: '8,924亿', sub: '较昨日 +2.4%' },
                     { label: '上涨家数', value: '3,421', sub: '占比 68.2%', color: 'text-jade' },
                     { label: '主力净流入', value: '+124.5亿', sub: '科技制造板块领跑', color: 'text-jade' }
                   ].map((item, i) => (
                     <div key={i} className="flex flex-col gap-1">
                        <span className="text-[10px] text-white/30 tracking-widest">{item.label}</span>
                        <span className={cn("text-lg font-light tracking-wider text-white/90", item.color)}>{item.value}</span>
                        <span className="text-[10px] text-white/20 tracking-tighter">{item.sub}</span>
                     </div>
                   ))}
                </div>
             </GlassCard>
          </div>

          <div className="h-40">
            <AISeal analysis="观测到今日大盘在 3100 点关口呈现‘气聚’之势，主力资金流向科技制造板块。‘禅’策略建议在大雾弥漫的市场中保持持仓耐心，静候云开见月明。" />
          </div>
        </div>

        {/* 右侧：资产列表与竖排诗词 */}
        <div className="col-span-3 flex flex-col gap-8">
           {/* 热门资产列表 */}
           <div className="flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-xs tracking-[0.4em] text-white/40 uppercase">Top Assets</h3>
                 <ChevronRight size={14} className="text-white/20" />
              </div>
              
              <div className="flex flex-col gap-2">
                 {TOP_ASSETS.map((asset, i) => (
                   <div key={i} className="group cursor-pointer">
                      <div className="p-4 rounded-sm border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 flex items-center justify-between">
                         <div className="flex flex-col gap-1">
                            <span className="text-sm text-white/70 group-hover:text-white transition-colors tracking-widest">{asset.name}</span>
                            <span className="text-[10px] text-white/20 font-mono">{asset.symbol}</span>
                         </div>
                         <div className="text-right flex flex-col items-end gap-1">
                            <span className="text-sm font-mono text-white/80 tracking-tighter">{asset.price}</span>
                            <div className={cn(
                              "text-[10px] flex items-center gap-1 font-mono",
                              asset.change > 0 ? "text-jade" : "text-rouge"
                            )}>
                               {asset.change > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                               {Math.abs(asset.change)}%
                            </div>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* 竖排诗词 - 装饰性 */}
           <div className="h-48 flex justify-end pr-4">
              <div className="flex flex-row-reverse gap-6 text-white/20 text-sm tracking-[0.8em]" style={{ writingMode: 'vertical-rl' }}>
                 <p className="opacity-40 hover:opacity-100 transition-opacity duration-1000 cursor-default">
                    落 花 人 独 立
                 </p>
                 <p className="opacity-20 hover:opacity-100 transition-opacity duration-1000 cursor-default delay-300">
                    微 雨 燕 双 飞
                 </p>
              </div>
           </div>
        </div>

        

      </div>

      <style jsx global>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 1.5s ease-out forwards; }
      `}</style>
    </div>
  );
}

 
