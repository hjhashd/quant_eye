"use client";

import React, { useMemo } from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  History,
  ShieldCheck
} from "lucide-react";
import { AISeal } from "@/components/AISeal";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { getRandomPoem } from "@/lib/poems";

// 模拟持仓数据
const PORTFOLIO_DATA = [
  { name: "腾讯控股", symbol: "00700.HK", amount: "1,200", price: "324.5", cost: "310.2", profit: "+5,160", change: 4.6, allocation: "35%" },
  { name: "比亚迪", symbol: "002594.SZ", amount: "800", price: "245.8", cost: "252.1", profit: "-5,040", change: -2.5, allocation: "22%" },
  { name: "美团-W", symbol: "03690.HK", amount: "2,500", price: "98.4", cost: "92.5", profit: "+14,750", change: 6.3, allocation: "18%" },
  { name: "东方财富", symbol: "300059.SZ", amount: "5,000", price: "12.8", cost: "13.2", profit: "-2,000", change: -3.1, allocation: "15%" },
  { name: "中芯国际", symbol: "688981.SH", amount: "1,500", price: "45.2", cost: "44.8", profit: "+600", change: 0.9, allocation: "10%" },
];

import { useZen } from "@/context/ZenContext";

export default function Portfolio() {
  const poem = useMemo(() => getRandomPoem('market'), []);
  return (
    <div className="relative w-full h-screen overflow-hidden font-serif select-none text-paper">
      <div className="relative z-30 w-full h-full p-8 lg:p-12 flex flex-col">
        
        {/* 顶部标题与禅意总结 */}
        <header className="flex justify-between items-end mb-10 animate-fade-in">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-white/20 bg-white/5 flex items-center justify-center rounded-sm backdrop-blur-md">
                <Wallet size={20} className="text-teal-200/70" />
              </div>
              <div>
                <h1 className="text-3xl tracking-[0.4em] font-light text-white/90">灵枢持仓</h1>
                <p className="text-[10px] text-white/30 tracking-[0.6em] uppercase mt-1">Zen Portfolio</p>
              </div>
            </div>
            <p className="text-white/40 text-xs tracking-[0.8em] pl-14">
              {poem.content}
            </p>
          </div>
          
          <div className="flex gap-8 items-center">
             <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] text-white/20 tracking-[0.2em] uppercase">Security Level</span>
                <div className="flex items-center gap-2 text-jade">
                   <ShieldCheck size={16} className="opacity-60" />
                   <span className="text-sm tracking-[0.2em]">稳健 (Serene)</span>
                </div>
             </div>
             <div className="w-[1px] h-8 bg-white/10"></div>
             <History size={20} className="text-white/30 hover:text-white/60 transition-colors cursor-pointer" />
          </div>
        </header>

        {/* 资产总览长卷 */}
        <div className="grid grid-cols-12 gap-6 mb-8">
           <div className="col-span-12 lg:col-span-8">
              <GlassCard className="h-full bg-white/[0.02] border-white/5 p-8 flex flex-row items-center justify-between">
                 <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase">总资产估值</span>
                    <div className="flex items-baseline gap-4">
                       <span className="text-5xl font-light tracking-tight text-white/90">¥892,592.00</span>
                       <span className="text-jade text-sm font-mono">+2.4%</span>
                    </div>
                 </div>
                 <div className="flex gap-12">
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] text-white/30 tracking-widest">当日盈亏</span>
                       <span className="text-xl font-light text-jade tracking-wide">+¥12,290</span>
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] text-white/30 tracking-widest">可用资金</span>
                       <span className="text-xl font-light text-white/70 tracking-wide">¥142,080</span>
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] text-white/30 tracking-widest">风险度</span>
                       <span className="text-xl font-light text-white/70 tracking-wide">低</span>
                    </div>
                 </div>
              </GlassCard>
           </div>
           <div className="col-span-12 lg:col-span-4">
              <GlassCard className="h-full bg-white/[0.02] border-white/5 p-8 flex flex-col justify-between">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] text-white/30 tracking-widest uppercase">仓位配比</span>
                    <PieChart size={14} className="text-white/20" />
                 </div>
                 <div className="flex-1 flex items-center gap-4">
                    <div className="h-3 flex-1 flex rounded-full overflow-hidden bg-white/5">
                       <div className="h-full bg-jade/60 w-[35%]"></div>
                       <div className="h-full bg-teal-500/40 w-[22%]"></div>
                       <div className="h-full bg-paper-400/30 w-[18%]"></div>
                       <div className="h-full bg-white/10 w-[25%]"></div>
                    </div>
                    <span className="text-[10px] text-white/40 tracking-tighter">权益类 75%</span>
                 </div>
              </GlassCard>
           </div>
        </div>

        {/* 持仓长卷列表 */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
           <div className="flex items-center justify-between px-6 text-[10px] text-white/20 tracking-[0.4em] uppercase">
              <div className="flex gap-32">
                 <span className="w-48">资产名称</span>
                 <span>持仓/均价</span>
              </div>
              <div className="flex gap-32 pr-24">
                 <span>当前市值</span>
                 <span>累计盈亏</span>
                 <span>配比</span>
              </div>
           </div>
           
           <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3 custom-scrollbar">
              {PORTFOLIO_DATA.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                   <div className="p-6 rounded-sm border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-700 flex items-center justify-between relative overflow-hidden">
                      {/* 悬浮时的扫光效果 */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                      
                      <div className="flex gap-32 items-center z-10">
                         <div className="w-48 flex flex-col gap-1">
                            <span className="text-base text-white/80 group-hover:text-white transition-colors tracking-widest font-light">{item.name}</span>
                            <span className="text-[10px] text-white/20 font-mono tracking-tighter uppercase">{item.symbol}</span>
                         </div>
                         <div className="flex flex-col gap-1">
                            <span className="text-sm text-white/60 font-mono">{item.amount}</span>
                            <span className="text-[10px] text-white/20 font-mono tracking-tighter">成本: {item.cost}</span>
                         </div>
                      </div>

                      <div className="flex gap-32 items-center pr-20 z-10 text-right">
                         <div className="flex flex-col gap-1 w-24">
                            <span className="text-sm text-white/80 font-mono">{item.price}</span>
                            <span className="text-[10px] text-white/20 font-mono tracking-tighter">市值: 2.4w</span>
                         </div>
                         <div className="flex flex-col gap-1 w-24">
                            <span className={cn(
                              "text-sm font-mono",
                              item.change > 0 ? "text-jade" : "text-rouge"
                            )}>{item.profit}</span>
                            <div className={cn(
                              "text-[10px] flex items-center justify-end gap-1 font-mono",
                              item.change > 0 ? "text-jade" : "text-rouge"
                            )}>
                               {item.change > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                               {Math.abs(item.change)}%
                            </div>
                         </div>
                         <div className="w-16">
                            <span className="text-xs text-white/30 font-mono">{item.allocation}</span>
                         </div>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* AI 分析与底部导航 */}
        <div className="mt-8 flex gap-8 items-end">
           <div className="flex-1 h-32">
              <AISeal analysis="当前持仓结构呈现‘大寒’后的‘立春’之象。核心科技仓位已稳固，建议在接下来的两个交易日内，观察港股美团的量能配合。目前系统风险极低，心流状态稳定，建议保持现有定力，不作过度调仓。" />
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
      `}</style>
    </div>
  );
}
