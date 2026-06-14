"use client";

import { useEffect, RefObject } from "react";

export function useZenScene({
  canvasRef,
  mistDensity,
  rainIntensity,
  snowIntensity = 0,
  starDensity = 0,
  enabled = true,
}: {
  canvasRef: RefObject<HTMLCanvasElement>;
  mistDensity: number;
  rainIntensity: number;
  snowIntensity?: number;
  starDensity?: number;
  enabled?: boolean;
}) {
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let mistCanvas: HTMLCanvasElement | null = null;

    const createMistCanvas = () => {
      const size = 200; // 基础粒子大小
      const mCanvas = document.createElement("canvas");
      mCanvas.width = size * 2;
      mCanvas.height = size * 2;
      const mCtx = mCanvas.getContext("2d");
      if (mCtx) {
        const g = mCtx.createRadialGradient(size, size, 0, size, size, size);
        g.addColorStop(0, "rgba(200, 215, 225, 1)");
        g.addColorStop(1, "rgba(200, 215, 225, 0)");
        mCtx.fillStyle = g;
        mCtx.beginPath();
        mCtx.arc(size, size, size, 0, Math.PI * 2);
        mCtx.fill();
      }
      return mCanvas;
    };

    class RainDrop {
      x = 0;
      y = 0;
      speed = 0;
      length = 0;
      opacity = 0;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.speed = (Math.random() * 2 + 2) * (rainIntensity / 30);
        this.length = (Math.random() * 15 + 5) * (rainIntensity / 30);
        this.opacity = (Math.random() * 0.2 + 0.1) * (rainIntensity / 40);
      }
      update() {
        this.y += this.speed;
        if (this.y > height) this.reset();
      }
      draw() {
        if (rainIntensity <= 0) return;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(200, 225, 255, ${this.opacity})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
      }
    }

    class SnowFlake {
      x = 0;
      y = 0;
      radius = 0;
      speed = 0;
      swing = 0;
      swingStep = 0;
      opacity = 0;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.radius = Math.random() * 2 + 1;
        this.speed = (Math.random() * 0.5 + 0.5) * (snowIntensity / 30);
        this.swing = Math.random() * 1;
        this.swingStep = Math.random() * 0.02;
        this.opacity = (Math.random() * 0.4 + 0.2) * (snowIntensity / 40);
      }
      update() {
        this.y += this.speed;
        this.x += Math.sin(this.swing) * 0.5;
        this.swing += this.swingStep;
        if (this.y > height) this.reset();
      }
      draw() {
        if (snowIntensity <= 0) return;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class Star {
      x = 0;
      y = 0;
      size = 0;
      opacity = 0;
      twinkle = 0;
      twinkleSpeed = 0;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * (height * 0.7); // 星空主要在上方
        this.size = Math.random() * 1 + 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.twinkle = Math.random() * Math.PI;
        this.twinkleSpeed = Math.random() * 0.02 + 0.005;
      }
      update() {
        this.twinkle += this.twinkleSpeed;
      }
      draw() {
        if (starDensity <= 0) return;
        const currentOpacity = this.opacity * (0.5 + Math.sin(this.twinkle) * 0.5);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // 淡淡的光晕
        if (this.size > 0.8) {
          ctx.beginPath();
          const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4);
          g.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity * 0.3})`);
          g.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = g;
          ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    class MistParticle {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      radius = 0;
      opacity = 0;
      life = 0;
      maxLife = 0;
      constructor() {
        this.reset();
        this.x = Math.random() * width;
        this.y = height - Math.random() * (height / 2);
      }
      reset() {
        this.x = Math.random() * width;
        this.y = height + 50;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = -(Math.random() * 0.2 + 0.05);
        this.radius = Math.random() * 120 + 60;
        this.opacity = 0;
        this.life = 0;
        this.maxLife = Math.random() * 400 + 500;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const maxOp = (mistDensity / 100) * 0.2;
        if (this.life < 100) this.opacity = (this.life / 100) * maxOp;
        else if (this.life > this.maxLife - 100)
          this.opacity = ((this.maxLife - this.life) / 100) * maxOp;
        if (this.life > this.maxLife) this.reset();
      }
      draw() {
        if (mistDensity <= 0 || !mistCanvas) return;
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.drawImage(
          mistCanvas,
          this.x - this.radius,
          this.y - this.radius,
          this.radius * 2,
          this.radius * 2
        );
        ctx.restore();
      }
    }

    let rainDrops: RainDrop[] = [];
    let snowFlakes: SnowFlake[] = [];
    let stars: Star[] = [];
    let mistParticles: MistParticle[] = [];

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (!mistCanvas) mistCanvas = createMistCanvas();

      rainDrops = Array.from(
        { length: Math.floor(rainIntensity * 4) },
        () => new RainDrop()
      );

      snowFlakes = Array.from(
        { length: Math.floor(snowIntensity * 3) },
        () => new SnowFlake()
      );

      stars = Array.from(
        { length: Math.floor(starDensity * 2) },
        () => new Star()
      );

      const mistCount = Math.floor(20 + mistDensity * 0.3);
      mistParticles = Array.from({ length: mistCount }, () => new MistParticle());
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 绘制顺序：星空 -> 烟雾 -> 雪花 -> 雨滴
      stars.forEach((s) => {
        s.update();
        s.draw();
      });

      mistParticles.forEach((p) => {
        p.update();
        p.draw();
      });

      snowFlakes.forEach((s) => {
        s.update();
        s.draw();
      });

      rainDrops.forEach((d) => {
        d.update();
        d.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    init();
    render();
    window.addEventListener("resize", init);
    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(animationFrameId);
    };
  }, [canvasRef, mistDensity, rainIntensity, snowIntensity, starDensity, enabled]);
}
