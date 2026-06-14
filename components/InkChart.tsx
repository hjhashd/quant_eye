"use client";

import { ResponsiveContainer, AreaChart, Area, Tooltip } from "recharts";
import { GlassCard } from "./ui/GlassCard";

const data = [
  { name: '一', value: 400 },
  { name: '二', value: 300 },
  { name: '三', value: 500 },
  { name: '四', value: 420 },
  { name: '五', value: 600 },
  { name: '六', value: 550 },
  { name: '日', value: 700 },
  { name: '一', value: 680 },
  { name: '二', value: 750 },
];

export function InkChart({ title }: { title: string }) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="inkGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7A9A95" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#7A9A95" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-ink-light/90 border border-white/10 p-2 rounded shadow-xl backdrop-blur-sm">
                    <p className="text-paper font-serif text-sm tracking-widest">{`净值: ${payload[0].value}`}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#7A9A95"
            strokeWidth={1.5}
            fillOpacity={1}
            fill="url(#inkGradient)"
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
