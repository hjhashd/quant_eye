import { GlassCard } from "./ui/GlassCard";
import { cn } from "@/lib/utils";

export function AISeal({ analysis }: { analysis: string }) {
  return (
    <div className="relative group h-full">
      {/* Scroll/Paper Effect Background Layer */}
      <div className="absolute inset-0 bg-paper/5 rounded-xl transform rotate-[0.5deg] scale-[1.01] transition-transform group-hover:rotate-0 duration-500" />

      <GlassCard className="relative bg-ink-light/40 border-paper/10 h-full flex flex-col justify-center">
        <div className="flex gap-5 items-start">
          {/* Seal/Stamp Character */}
          <div className="shrink-0 pt-1">
            <div className="w-12 h-12 border border-jade/30 flex items-center justify-center rounded-sm bg-ink/50 relative overflow-hidden shadow-inner">
              <span className="font-serif text-2xl text-jade/80 select-none">策</span>
              <div className="absolute inset-0 border-[2px] border-jade/10 rounded-[1px] m-[3px]" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-3 flex-1">
            <h3 className="text-lg font-serif text-paper tracking-[0.2em] flex items-center gap-2">
              灵枢分析
              <span className="h-[1px] flex-1 bg-gradient-to-r from-jade/30 to-transparent"></span>
            </h3>
            <p className="text-paper-dim text-xs leading-7 font-sans opacity-80 text-justify tracking-widest">
              {analysis}
            </p>
          </div>
        </div>

        {/* Decorative Seal Mark at bottom right */}
        <div className="absolute bottom-6 right-6 opacity-20 rotate-[-12deg] pointer-events-none mix-blend-overlay">
          <div className="w-20 h-20 border-[3px] border-rouge rounded-xl flex items-center justify-center">
            <div className="text-rouge font-serif text-sm grid grid-cols-2 gap-1 p-2 text-center leading-none">
              <span>量</span><span>化</span>
              <span>之</span><span>眼</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
