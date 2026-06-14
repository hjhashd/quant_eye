import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Eraser, History, ChevronRight, Wind, Feather, Command } from 'lucide-react';

/**
 * ==============================================================================
 * 灵枢 · 问策 (Spirit Dialogue Interface)
 * Based on [Quant-Eye AI Dev Log] 2026-01-08
 * ==============================================================================
 */

// ------------------------------------------------------------------------------
// 1. Mock Components & Hooks (模拟项目中的复用组件)
// ------------------------------------------------------------------------------

// [AISeal.tsx] 模拟 - AI 结论印章
const AISeal = ({ type = 'insight', label = '灵枢' }) => (
  <div className="relative inline-flex items-center justify-center w-10 h-10 ml-2 align-middle group select-none">
    <div className={`absolute inset-0 border-[1.5px] rounded-sm rotate-3 group-hover:rotate-0 transition-transform duration-500 ${
      type === 'risk' ? 'border-[#b5495b]/60 bg-[#b5495b]/5' : 'border-[#5c9ea6]/60 bg-[#5c9ea6]/5'
    }`} />
    <span className={`font-serif text-sm font-bold ${
      type === 'risk' ? 'text-[#b5495b]' : 'text-[#5c9ea6]'
    }`}>
      {label}
    </span>
  </div>
);

// [useZenScene.ts] 模拟 - 简化的背景渲染逻辑
const useZenSceneMock = (canvasRef, settings) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let frameId;

    // 极简粒子：如尘埃般浮动
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 1.5,
      alpha: Math.random() * 0.5
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        
        ctx.fillStyle = `rgba(168, 162, 158, ${p.alpha * 0.3})`; // Stone-400
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      frameId = requestAnimationFrame(render);
    };
    render();
    
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);
};

// ------------------------------------------------------------------------------
// 2. Main Page Component
// ------------------------------------------------------------------------------

const SpiritDialogue = () => {
  const canvasRef = useRef(null);
  const scrollRef = useRef(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 模拟对话历史
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'system',
      content: '灵枢系统已就绪。今日市场雾气弥漫，宜静观，忌盲动。',
      timestamp: '09:30'
    },
    {
      id: 2,
      role: 'user',
      content: '分析当前科技板块的资金流向。',
      timestamp: '09:32'
    },
    {
      id: 3,
      role: 'ai',
      type: 'insight', // 触发印章逻辑
      content: '科技板块呈现「潜龙勿用」之象。虽有主力资金暗中吸筹，但上方抛压如云层厚重。建议关注半导体设备端的微小异动，此处或是破局之眼。',
      metrics: [
        { label: '主力净流', value: '-2.4亿', trend: 'down' },
        { label: '情绪指数', value: '42/100', trend: 'neutral' }
      ],
      timestamp: '09:32'
    }
  ]);

  // 调用模拟的 ZenScene Hook
  useZenSceneMock(canvasRef, { mistDensity: 0.5 });

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // 处理鼠标移动（破雾效果）
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    // 添加用户消息
    const newMsg = { id: Date.now(), role: 'user', content: input, timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // 模拟 AI 思考与回复
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        content: '此亦如烟雨过客，不必挂怀。从技术面看，此处由于量能背离，存在短期回调风险。',
        type: 'risk',
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }]);
    }, 2000);
  };

  return (
    <div 
      className="relative w-full h-screen bg-[#0c0c0c] text-stone-200 font-serif overflow-hidden selection:bg-[#5c9ea6]/30"
      onMouseMove={handleMouseMove}
    >
      {/* ================= Background Layers ================= */}
      
      {/* Layer 1: Global Gradient (controlled by settings.inkTone in real app) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#0c0c0c] to-[#080808] z-0" />
      
      {/* Layer 2: Canvas Animation (Zen Scene) */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 opacity-40 pointer-events-none mix-blend-screen" />
      
      {/* Layer 3: Reveal Effect (Mouse Tracking) */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.03), transparent 100%)`
        }}
      />

      {/* ================= Main Grid Layout (12 Cols) ================= */}
      <div className="relative z-30 grid grid-cols-12 h-full max-w-[1600px] mx-auto">
        
        {/* -------- Left Sidebar: Context & History (Cols 1-3) -------- */}
        <aside className="col-span-3 border-r border-white/[0.03] flex flex-col pt-8 pb-6 backdrop-blur-[2px]">
          {/* Header */}
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02]">
               <Command size={14} className="text-stone-500" />
            </div>
            <div>
              <h2 className="text-stone-200 text-lg tracking-[0.2em]">灵枢</h2>
              <p className="text-[10px] text-stone-600 uppercase tracking-widest">Quant-Eye AI</p>
            </div>
          </div>

          {/* History List */}
          <div className="flex-1 overflow-y-auto px-4 space-y-2 custom-scrollbar">
             <div className="text-[10px] text-stone-600 px-2 py-2 tracking-widest border-b border-white/[0.02] mb-2">
                今日 · TODAY
             </div>
             {['科技板块流向', '茅台主力分析', '宏观策略日报'].map((item, i) => (
               <div key={i} className={`group flex items-center justify-between p-3 rounded cursor-pointer transition-all duration-300 ${i === 0 ? 'bg-white/[0.03] border border-white/[0.05]' : 'hover:bg-white/[0.02] border border-transparent'}`}>
                  <span className="text-sm text-stone-400 group-hover:text-stone-200 transition-colors">{item}</span>
                  <ChevronRight size={12} className="text-stone-700 group-hover:text-stone-500 opacity-0 group-hover:opacity-100 transition-all" />
               </div>
             ))}
          </div>

          {/* Footer Actions */}
          <div className="px-6 pt-4 border-t border-white/[0.03] flex justify-between items-center">
             <button className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-300 transition-colors">
               <Eraser size={14} /> <span>拂去尘埃</span>
             </button>
             <button className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-300 transition-colors">
               <History size={14} />
             </button>
          </div>
        </aside>

        {/* -------- Main Chat Area (Cols 4-12) -------- */}
        <main className="col-span-9 flex flex-col h-full relative">
          
          {/* 1. Chat Scroll Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar pb-32"
          >
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div className={`max-w-[70%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  {/* Avatar */}
                  <div className="shrink-0 mt-1">
                    {msg.role === 'ai' ? (
                       <div className="w-8 h-8 rounded-sm bg-[#5c9ea6]/10 border border-[#5c9ea6]/20 flex items-center justify-center">
                         <Sparkles size={14} className="text-[#5c9ea6] opacity-60" />
                       </div>
                    ) : msg.role === 'user' ? (
                       <div className="w-8 h-8 rounded-full bg-stone-800 border border-stone-700" />
                    ) : null}
                  </div>

                  {/* Content Bubble */}
                  <div className="flex flex-col gap-2">
                    {/* Meta info */}
                    <div className={`flex items-center gap-3 text-[10px] text-stone-600 tracking-wider ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <span>{msg.role === 'ai' ? 'LINGS SHU' : 'TRADER'}</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {/* Text Body */}
                    <div className={`relative p-0 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.role === 'system' ? (
                        <div className="text-center w-full py-4 text-xs text-stone-500 tracking-[0.2em] italic border-t border-b border-white/5">
                           {msg.content}
                        </div>
                      ) : (
                        <div className={`text-base leading-relaxed tracking-wide ${msg.role === 'user' ? 'text-stone-300' : 'text-stone-200'}`}>
                           {msg.content}
                           {/* Render AI Seal if applicable */}
                           {msg.role === 'ai' && msg.type && <AISeal type={msg.type} label={msg.type === 'risk' ? '慎' : '策'} />}
                        </div>
                      )}
                      
                      {/* AI Metrics Grid (If available) */}
                      {msg.metrics && (
                        <div className="mt-6 grid grid-cols-2 gap-4">
                          {msg.metrics.map((m, idx) => (
                            <div key={idx} className="bg-white/[0.02] border border-white/[0.05] p-3 rounded-sm flex items-center justify-between hover:bg-white/[0.04] transition-colors cursor-default">
                               <span className="text-xs text-stone-500">{m.label}</span>
                               <span className={`text-sm font-mono ${m.trend === 'down' ? 'text-[#b5495b]' : 'text-[#5c9ea6]'}`}>
                                 {m.value}
                               </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-4 animate-pulse">
                 <div className="w-8 h-8 rounded-sm bg-[#5c9ea6]/5 border border-[#5c9ea6]/10 flex items-center justify-center">
                     <Wind size={14} className="text-[#5c9ea6] opacity-40 animate-spin-slow" />
                 </div>
                 <div className="flex items-center gap-1">
                   <span className="w-1 h-1 rounded-full bg-stone-600"></span>
                   <span className="w-1 h-1 rounded-full bg-stone-600 delay-75"></span>
                   <span className="w-1 h-1 rounded-full bg-stone-600 delay-150"></span>
                 </div>
              </div>
            )}
          </div>

          {/* 2. Input Area (Floating Dock Style) */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-3xl px-6">
             <div className="relative group">
                {/* Glass Panel Background */}
                <div className="absolute inset-0 bg-[#151515]/80 backdrop-blur-md rounded-2xl border border-white/[0.05] shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:border-white/10 group-hover:bg-[#1a1a1a]/90" />
                
                {/* Input Elements */}
                <div className="relative z-10 flex items-end gap-4 p-2 pl-6">
                   <div className="py-4 text-stone-500">
                      <Feather size={18} strokeWidth={1.5} />
                   </div>
                   
                   <textarea
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                     placeholder="问策于灵枢..."
                     className="w-full bg-transparent border-none outline-none text-stone-200 placeholder:text-stone-600/50 resize-none py-4 max-h-32 min-h-[56px] font-serif tracking-wider text-lg custom-scrollbar"
                     rows={1}
                   />

                   <button 
                     onClick={handleSend}
                     className="p-3 mb-1 rounded-xl bg-white/[0.05] hover:bg-[#5c9ea6]/20 hover:text-[#5c9ea6] text-stone-500 transition-all duration-300 border border-transparent hover:border-[#5c9ea6]/30"
                   >
                      <Send size={18} strokeWidth={1.5} className={input.trim() ? 'translate-x-1 -translate-y-1 transition-transform' : ''} />
                   </button>
                </div>
             </div>
             
             {/* Footer disclaimer */}
             <div className="text-center mt-4">
               <p className="text-[10px] text-stone-700 tracking-[0.3em] font-serif">灵 枢 量 化 · 仅 供 参 考</p>
             </div>
          </div>

        </main>
      </div>

      {/* Global Styles for Animations & Scrollbar */}
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
};

export default SpiritDialogue;