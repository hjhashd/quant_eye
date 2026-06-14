"use client";

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Send, 
  Sparkles, 
  Eraser, 
  History, 
  ChevronRight, 
  Wind, 
  Feather, 
  Command,
  User,
  Loader2,
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { useZen } from "@/context/ZenContext";
import { AISeal } from "@/components/AISeal";
import Link from 'next/link';
import { getRandomStatuses } from "@/lib/poems";

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'insight' | 'risk';
}

export default function AIChat() {
  const { settings } = useZen();
  const initialStatus = useMemo(() => getRandomStatuses(1)[0], []);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'system',
      content: `灵枢系统已就绪。${initialStatus}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: '2',
      role: 'assistant',
      content: '您好。我是灵枢 AI，已为您开启纯净对话模式。您可以询问任何关于市场或策略的问题。',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    const next = Math.min(el.scrollHeight, 160);
    el.style.height = `${next}px`;
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { 
      id: Date.now().toString(),
      role: 'user', 
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`${settings.aiApiUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.aiApiKey}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [...messages, userMessage]
            .filter(m => m.role !== 'system')
            .map(m => ({
              role: m.role,
              content: m.content
            })),
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error('AI 响应异常，请检查 API 配置');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.choices[0].message.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'insight'
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(),
        role: 'assistant', 
        content: `抱歉，发生了一些错误：${errorMessage}。请前往“设置”检查您的 API 配置。`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'risk'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: 'system',
        content: '对话已重置。',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-paper-200 flex flex-col">
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent" />
      
      {/* 12列网格布局 */}
      <div className="relative z-30 grid grid-cols-12 h-full max-w-[1600px] mx-auto w-full">
        
        {/* 左侧侧边栏 (Cols 1-2) */}
        <aside className="col-span-2 border-r border-white/[0.06] flex flex-col pt-12 pb-8 bg-white/[0.02] backdrop-blur-xl">
          {/* 头部 */}
          <div className="px-6 mb-10 flex items-center gap-3">
            <Link href="/" className="w-8 h-8 rounded-lg border border-white/[0.12] flex items-center justify-center bg-white/[0.03] hover:bg-white/[0.06] transition-colors shrink-0 ripple">
               <Command size={16} className="text-paper-400" />
            </Link>
            <div className="min-w-0">
              <h2 className="text-paper-200 text-lg font-normal tracking-[0.2em] truncate">灵枢</h2>
              <p className="text-[8px] text-paper-400 uppercase tracking-widest truncate">Quant-Eye AI</p>
            </div>
          </div>

          {/* 历史列表 */}
          <div className="flex-1 overflow-y-auto px-4 space-y-3 custom-scrollbar">
             <div className="text-[10px] text-paper-400 px-2 py-4 tracking-widest border-b border-white/[0.06] mb-4 flex flex-col gap-1">
                <span>今日 · TODAY</span>
                <span className="opacity-30 text-[8px]">PURE DIALOGUE</span>
             </div>
             {['当前市场情绪', '资产配置建议', '策略回测分析'].map((item, i) => (
               <div key={i} className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-500 ${i === 0 ? 'bg-white/[0.06] border border-white/[0.10]' : 'hover:bg-white/[0.04] border border-transparent'}`}>
                  <span className="text-xs text-paper-200/80 group-hover:text-paper-200 transition-colors tracking-wide truncate">{item}</span>
                  <ChevronRight size={12} className="text-paper-400 opacity-0 group-hover:opacity-100 transition-all shrink-0" />
               </div>
             ))}
          </div>

          {/* 底部操作 */}
          <div className="px-6 pt-6 border-t border-white/[0.06] flex justify-between items-center">
             <button 
               onClick={clearChat}
               className="flex items-center gap-2 text-[10px] text-paper-400 hover:text-rouge transition-all duration-500 ripple"
             >
               <Eraser size={12} /> <span className="hidden xl:inline">拂去尘埃</span>
             </button>
             <button className="flex items-center gap-2 text-xs text-paper-400 hover:text-paper-200 transition-all duration-500 ripple">
               <History size={14} />
             </button>
          </div>
        </aside>

        {/* 主对话区 (Cols 3-12) */}
        <main className="col-span-10 flex flex-col h-full relative">
          <header className="px-6 sm:px-10 lg:px-16 pt-10 pb-6">
            <div className="max-w-4xl mx-auto flex items-end justify-between">
              <div>
                <h1 className="text-2xl lg:text-3xl tracking-[0.35em] font-light text-paper-200">灵识对话</h1>
                <p className="mt-2 text-[10px] lg:text-xs text-paper-400 tracking-[0.4em] uppercase">Pure Dialogue · Misty Zen</p>
              </div>
              <AISeal analysis="静·问" />
            </div>
          </header>
          
          {/* 消息滚动区 */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-6 sm:px-10 lg:px-16 pb-72 custom-scrollbar"
          >
            <div className="max-w-4xl mx-auto space-y-10 pt-6 pb-10">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex w-full animate-fade-in",
                    msg.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.role === 'system' ? (
                    <div className="w-full flex justify-center py-2">
                      <div className="px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-[11px] text-paper-400 tracking-[0.25em] italic">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div className={cn(
                      "w-full max-w-[72ch] flex gap-5",
                      msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}>
                      <div className="shrink-0 mt-1">
                        {msg.role === 'assistant' ? (
                          <div className="w-10 h-10 rounded-xl bg-jade/15 border border-jade/25 flex items-center justify-center">
                            <Sparkles size={18} className="text-paper-200/90" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.10] flex items-center justify-center">
                            <User size={18} className="text-paper-400" />
                          </div>
                        )}
                      </div>

                      <div className={cn(
                        "flex flex-col gap-2",
                        msg.role === 'user' ? "items-end" : "items-start"
                      )}>
                        <div className={cn(
                          "flex items-center gap-3 text-[10px] text-paper-400 tracking-widest font-mono",
                          msg.role === 'user' ? "flex-row-reverse" : ""
                        )}>
                          <span>{msg.role === 'assistant' ? 'LING SHU AI' : 'TRADER'}</span>
                          <span>{msg.timestamp}</span>
                        </div>

                        <div className={cn(
                          "px-6 py-5 rounded-2xl text-[15px] lg:text-[16px] leading-relaxed tracking-wide border backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.18)]",
                          msg.role === 'user'
                            ? "bg-jade/16 text-paper-200 rounded-tr-none border-jade/25"
                            : "bg-white/[0.06] text-paper-200/90 rounded-tl-none border-white/[0.10]"
                        )}>
                          {msg.content}
                          {msg.role === 'assistant' && msg.type === 'insight' && (
                            <div className="mt-6 pt-6 border-t border-white/[0.08]">
                              <AISeal analysis="此为灵枢系统深度计算之结果，仅供决策参考。市场如烟，变幻无常。" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-5 animate-pulse">
                  <div className="w-10 h-10 rounded-xl bg-jade/10 border border-jade/20 flex items-center justify-center">
                    <Wind size={18} className="text-paper-200/70 animate-spin-slow" />
                  </div>
                  <div className="flex items-center gap-1.5 px-6 bg-white/[0.06] border border-white/[0.10] rounded-2xl rounded-tl-none h-14">
                    <span className="w-1.5 h-1.5 rounded-full bg-jade/60"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-jade/60 delay-150"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-jade/60 delay-300"></span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 底部输入区 (Floating Dock Style) */}
          <div className="absolute bottom-24 lg:bottom-28 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 sm:px-10">
             <div className="group glass-panel rounded-2xl border-white/[0.10] bg-white/[0.06] shadow-[0_18px_60px_rgba(0,0,0,0.22)] focus-within:border-jade/35 focus-within:bg-white/[0.08]">
                <div className="flex items-end gap-4 p-3 pl-6">
                   <div className="py-5 text-paper-400 group-focus-within:text-paper-200/80 transition-colors">
                      <Feather size={20} strokeWidth={1.5} />
                   </div>
                   
                   <textarea
                     ref={textareaRef}
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                     placeholder="问策于灵枢…"
                     className="w-full bg-transparent border-none outline-none text-paper-200 placeholder:text-paper-400 resize-none py-5 min-h-[64px] text-[18px] tracking-wide custom-scrollbar"
                     rows={1}
                   />

                   <button 
                     onClick={handleSend}
                     disabled={isLoading || !input.trim()}
                     className={cn(
                       "p-4 mb-1.5 rounded-xl transition-all duration-500 border ripple",
                       isLoading || !input.trim()
                         ? "bg-white/[0.04] text-paper-400/50 border-transparent"
                         : "bg-jade/18 text-paper-200 border-jade/30 hover:bg-jade/26 hover:scale-105 active:scale-95 shadow-[0_0_24px_rgba(122,154,149,0.18)]"
                     )}
                   >
                      {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} strokeWidth={1.5} className={input.trim() ? 'translate-x-0.5 -translate-y-0.5' : ''} />}
                   </button>
                </div>
             </div>
             
             {/* 底部微型声明 */}
             <div className="text-center mt-4">
               <p className="text-[10px] text-paper-400/50 tracking-[0.5em] font-light">灵 枢 量 化 · 仅 供 参 考</p>
             </div>
          </div>

        </main>
      </div>
    </div>
  );
}
