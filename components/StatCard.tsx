import { GlassCard } from "./ui/GlassCard";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function StatCard({ label, value, change, trend, className }: StatCardProps) {
  const isUp = trend === "up" || (change && change > 0);
  const isDown = trend === "down" || (change && change < 0);

  return (
    <GlassCard className={cn("flex flex-col justify-between min-h-[160px]", className)}>
      <span className="text-white/60 text-xs font-serif tracking-[0.3em] border-b border-white/10 pb-2 inline-block w-fit">
        {label}
      </span>
      <div className="mt-4">
        <div className="text-3xl md:text-4xl font-light text-white tracking-wider font-serif drop-shadow-sm">
          {value}
        </div>
        {change !== undefined && (
          <div className={cn(
            "mt-3 text-[10px] tracking-widest flex items-center gap-2 font-mono opacity-80",
            isUp ? "text-jade" : isDown ? "text-rouge" : "text-paper-dim"
          )}>
            <span>{isUp ? "↑" : isDown ? "↓" : "•"}</span>
            <span>{Math.abs(change)}%</span>
            <span className="text-paper-dim/40 ml-1">较上周</span>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
