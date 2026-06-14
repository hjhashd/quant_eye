"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { 
  CloudRain, 
  Search, 
  Disc,
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { getRandomHomePoem, getRandomStatuses } from "@/lib/poems";

export default function Home() {
  const [time, setTime] = useState(new Date());
  const poem = useMemo(() => getRandomHomePoem(), []);
  const statuses = useMemo(() => getRandomStatuses(2), []);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimeChinese = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const hStr = hours < 10 ? `0${hours}` : hours;
    const mStr = minutes < 10 ? `0${minutes}` : minutes;
    return `${hStr} : ${mStr}`;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden font-serif select-none">
      <div className="relative z-30 w-full h-full p-12 grid grid-cols-12 gap-8">
        <div className="col-span-3 animate-fade-in">
          <div className="w-32 aspect-[3/4] border border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-sm p-4 flex flex-col items-center justify-between group hover:bg-white/[0.05] transition-all duration-700 cursor-pointer">
            <div className="text-white/40 text-xs tracking-[0.4em] [writing-mode:vertical-rl]">苏 州</div>
            <div className="flex flex-col items-center gap-2">
              <CloudRain size={24} className="text-teal-200/70" />
              <span className="text-2xl text-teal-100/80 font-light">21°</span>
            </div>
            <div className="text-white/30 text-[10px] tracking-widest uppercase">Mist OS</div>
          </div>
        </div>

        <div className="col-span-6 flex flex-col items-center justify-center relative">
          <div suppressHydrationWarning className="text-[12rem] leading-none text-white/[0.08] font-thin tracking-widest absolute blur-[2px]">
            {formatTimeChinese(time)}
          </div>
          <h1 suppressHydrationWarning className="text-7xl text-white/90 font-light tracking-[0.2em] mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
             {formatTimeChinese(time)}
          </h1>
          <div className="w-[60%] h-12 border-b border-white/20 flex items-center gap-4 px-2 group hover:border-white/40 transition-colors">
            <Search size={18} className="text-white/40 group-hover:text-white/70 transition-colors" />
            <input 
              type="text" 
              placeholder="寻 ..." 
              className="bg-transparent border-none outline-none text-white/70 placeholder:text-white/20 font-serif tracking-widest w-full text-lg focus:placeholder:text-transparent transition-all"
            />
          </div>
          <p className="mt-12 text-white/40 text-sm tracking-[0.5em] opacity-0 animate-slide-up" style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}>
            {poem.content}
          </p>
        </div>

        <div className="col-span-3 flex justify-end h-full items-center">
            <div className="h-[60%] border-r border-white/10 pr-8 py-4 flex gap-6">
                <div className="flex flex-col items-center justify-end gap-2 group cursor-pointer">
                    <div className="w-[1px] h-12 bg-teal-200/40 group-hover:h-20 transition-all duration-500"></div>
                    <div className="w-[1px] h-8 bg-teal-200/30 group-hover:h-16 transition-all duration-500 delay-75"></div>
                    <div className="w-[1px] h-16 bg-teal-200/50 group-hover:h-10 transition-all duration-500 delay-100"></div>
                    <div className="mt-4 p-2 rounded-full border border-white/10 group-hover:border-teal-200/30 transition-colors">
                        <Disc size={16} className="text-white/40 animate-spin-slow" />
                    </div>
                </div>
                <div className="flex flex-row-reverse gap-4 text-white/60 text-sm tracking-widest" style={{ writingMode: 'vertical-rl' }}>
                    {statuses.map((status, idx) => (
                      <p key={idx} className={cn(
                        "border-t border-white/20 pt-4 hover:text-white transition-colors cursor-default",
                        idx > 0 && "delay-100"
                      )}>
                        {status}
                      </p>
                    ))}
                </div>
            </div>
        </div>

        
      </div>

      <style jsx global>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 1.5s ease-out; }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 1s ease-out; }
      `}</style>
    </div>
  );
}

 
