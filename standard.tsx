import React, { useEffect, useRef, useState } from 'react';
import { CloudRain, Wind, Disc, Search, Command, Minus, Maximize2, MoreHorizontal } from 'lucide-react';

/**
 * 烟雨系统 - 核心逻辑
 * 包含：Canvas 粒子雨/雾系统 + 玻璃态 UI + 竖排文字排版
 */
const MistOS = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [time, setTime] = useState(new Date());
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  // 模拟鼠标移动时的"拨开云雾"效果
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setHoverPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Canvas 动画逻辑：雨丝与雾气
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;

    // 粒子类定义
    class RainDrop {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.speed = Math.random() * 2 + 1.5; // 雨速慢一点，像烟雨
        this.length = Math.random() * 15 + 5;
        this.opacity = Math.random() * 0.3 + 0.1;
      }
      update() {
        this.y += this.speed;
        if (this.y > height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(175, 190, 200, ${this.opacity})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
      }
    }

    class MistParticle {
      constructor() {
        this.reset();
        // 初始位置随机分布
        this.x = Math.random() * width;
        this.y = height - Math.random() * (height / 2); // 雾气主要在下半部分
      }
      reset() {
        this.x = Math.random() * width;
        this.y = height + 50;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 0.2 + 0.1);
        this.radius = Math.random() * 80 + 40;
        this.opacity = 0;
        this.life = 0;
        this.maxLife = Math.random() * 200 + 300;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        
        // 简单的淡入淡出
        if (this.life < 50) this.opacity = this.life / 50 * 0.2;
        else if (this.life > this.maxLife - 50) this.opacity = (this.maxLife - this.life) / 50 * 0.2;
        
        if (this.life > this.maxLife) this.reset();
      }
      draw() {
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        gradient.addColorStop(0, `rgba(200, 210, 220, ${this.opacity})`);
        gradient.addColorStop(1, 'rgba(200, 210, 220, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let rainDrops = [];
    let mistParticles = [];

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      rainDrops = Array.from({ length: 150 }, () => new RainDrop());
      mistParticles = Array.from({ length: 40 }, () => new MistParticle());
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      mistParticles.forEach(p => { p.update(); p.draw(); });
      rainDrops.forEach(d => { d.update(); d.draw(); });
      
      animationFrameId = requestAnimationFrame(render);
    };

    init();
    render();
    window.addEventListener('resize', init);

    // 时钟更新
    const timer = setInterval(() => setTime(new Date()), 1000);

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
      clearInterval(timer);
    };
  }, []);

  // 格式化时间为中文
  const formatTimeChinese = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const map = ['零','一','二','三','四','五','六','七','八','九','十'];
    const numToChinese = (num) => {
        if (num <= 10) return map[num];
        if (num < 20) return '十' + (num % 10 !== 0 ? map[num % 10] : '');
        return map[Math.floor(num/10)] + '十' + (num % 10 !== 0 ? map[num % 10] : '');
    };
    // 简单处理，更复杂的可以用库
    const hStr = hours < 10 ? `0${hours}` : hours;
    const mStr = minutes < 10 ? `0${minutes}` : minutes;
    return `${hStr} : ${mStr}`;
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen overflow-hidden bg-[#2c3e50] font-serif select-none"
    >
      {/* 1. 背景层：深青色渐变 + Canvas 动画 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a2a3a] via-[#203040] to-[#2c3e50] z-0" />
      <canvas ref={canvasRef} className="absolute inset-0 z-10 opacity-60 mix-blend-screen pointer-events-none" />

      {/* 2. 交互光晕层：跟随鼠标的"破雾"效果 */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle 300px at ${hoverPos.x}px ${hoverPos.y}px, rgba(255,255,255,0.08), transparent 100%)`
        }}
      />

      {/* 3. 核心界面层 */}
      <div className="relative z-30 w-full h-full p-12 grid grid-cols-12 gap-8">
        
        {/* 左上：天气印章 */}
        <div className="col-span-3 animate-fade-in">
          <div className="w-32 aspect-[3/4] border border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-sm p-4 flex flex-col items-center justify-between group hover:bg-white/[0.05] transition-all duration-700 cursor-pointer">
            <div className="text-white/40 text-xs tracking-[0.4em] vertical-rl">苏 州</div>
            <div className="flex flex-col items-center gap-2">
              <CloudRain size={24} className="text-teal-200/70" />
              <span className="text-2xl text-teal-100/80 font-light">21°</span>
            </div>
            <div className="text-white/30 text-[10px] tracking-widest uppercase">Mist OS</div>
          </div>
        </div>

        {/* 中间：主视觉区 (虚实结合) */}
        <div className="col-span-6 flex flex-col items-center justify-center relative">
          
          {/* 巨大的时间显示 - 半透明，融入背景 */}
          <div className="text-[12rem] leading-none text-white/[0.08] font-thin tracking-widest absolute blur-[2px]">
            {formatTimeChinese(time)}
          </div>
          
          {/* 前景清晰时间 */}
          <h1 className="text-7xl text-white/90 font-light tracking-[0.2em] mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
             {formatTimeChinese(time)}
          </h1>

          {/* 搜索/命令栏 - 极简线条 */}
          <div className="w-[60%] h-12 border-b border-white/20 flex items-center gap-4 px-2 group hover:border-white/40 transition-colors">
            <Search size={18} className="text-white/40 group-hover:text-white/70 transition-colors" />
            <input 
              type="text" 
              placeholder="寻 ..." 
              className="bg-transparent border-none outline-none text-white/70 placeholder:text-white/20 font-serif tracking-widest w-full text-lg focus:placeholder:text-transparent transition-all"
            />
          </div>

          <p className="mt-12 text-white/40 text-sm tracking-[0.5em] opacity-0 animate-slide-up" style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}>
            微 雨 燕 双 飞 · 落 花 人 独 立
          </p>
        </div>

        {/* 右侧：竖排诗词/通知 */}
        <div className="col-span-3 flex justify-end h-full items-center">
            <div className="h-[60%] border-r border-white/10 pr-8 py-4 flex gap-6">
                {/* 音乐播放器抽象 */}
                <div className="flex flex-col items-center justify-end gap-2 group cursor-pointer">
                    <div className="w-[1px] h-12 bg-teal-200/40 group-hover:h-20 transition-all duration-500"></div>
                    <div className="w-[1px] h-8 bg-teal-200/30 group-hover:h-16 transition-all duration-500 delay-75"></div>
                    <div className="w-[1px] h-16 bg-teal-200/50 group-hover:h-10 transition-all duration-500 delay-100"></div>
                    <div className="mt-4 p-2 rounded-full border border-white/10 group-hover:border-teal-200/30 transition-colors">
                        <Disc size={16} className="text-white/40 animate-spin-slow" />
                    </div>
                </div>

                {/* 竖排文字 */}
                <div className="flex flex-row-reverse gap-4 text-white/60 text-sm tracking-widest" style={{ writingMode: 'vertical-rl' }}>
                    <p className="border-t border-white/20 pt-4 hover:text-white transition-colors cursor-default">
                        系统状态正常，内存占用低
                    </p>
                    <p className="border-t border-white/20 pt-4 hover:text-white transition-colors cursor-default delay-100">
                        今日日程：无事，听雨
                    </p>
                </div>
            </div>
        </div>

        {/* 底部 Dock - 悬浮在雾气之上 */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-8 px-8 py-4 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.05] shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:bg-white/[0.06] transition-all duration-500">
             {[Command, Wind, Maximize2, Minus].map((Icon, i) => (
               <div key={i} className="relative group">
                 <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 text-[10px] text-white/50 tracking-widest whitespace-nowrap">
                   {['控制', '氛围', '全屏', '最小'][i]}
                 </div>
                 <div className="p-3 rounded-full hover:bg-white/10 transition-colors cursor-pointer text-white/60 hover:text-teal-200 hover:scale-110 duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                 </div>
               </div>
             ))}
          </div>
        </div>

      </div>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1.5s ease-out;
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        .vertical-rl {
          writing-mode: vertical-rl;
        }
      `}</style>
    </div>
  );
};

export default MistOS;