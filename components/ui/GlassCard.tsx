import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  action?: React.ReactNode;
}

export function GlassCard({ className, title, action, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-xl p-6 relative overflow-hidden transition-all duration-500 hover:border-white/10 group",
        className
      )}
      {...props}
    >
      {(title || action) && (
        <div className="flex justify-between items-center mb-6 z-10 relative">
          {title && (
            <h3 className="text-lg font-serif text-paper/90 tracking-widest font-light border-l-2 border-jade/50 pl-3">
              {title}
            </h3>
          )}
          {action}
        </div>
      )}
      <div className="relative z-10">{children}</div>

      {/* Subtle Grain/Texture overlay could be added here */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </div>
  );
}
