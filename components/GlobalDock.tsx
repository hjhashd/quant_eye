"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LineChart,
  Wallet,
  Settings,
  Search,
  MessageSquare,
  Home as HomeIcon,
} from "lucide-react";

const DOCK_ITEMS = [
  { icon: HomeIcon, label: "首页", href: "/" },
  { icon: LayoutDashboard, label: "概览", href: "/overview" },
  { icon: LineChart, label: "市场", href: "/market" },
  { icon: Wallet, label: "持仓", href: "/portfolio" },
  { icon: MessageSquare, label: "灵识", href: "/ai" },
  { icon: Settings, label: "设置", href: "/settings" },
];

export function GlobalDock() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);
  const hideTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const showDock = React.useCallback(() => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setIsVisible(true);
  }, []);

  const hideDockWithDelay = React.useCallback(() => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 2000);
  }, []);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // 当鼠标在屏幕底部 80px 范围内时显示
      if (window.innerHeight - e.clientY < 80) {
        showDock();
      } else if (isVisible && !hideTimeoutRef.current) {
        // 如果已经显示且没有正在计时，则开始延迟隐藏
        hideDockWithDelay();
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, [isVisible, showDock, hideDockWithDelay]);

  return (
    <>
      {/* 触发区域：一个几乎透明的底部区域，用于辅助鼠标捕获 */}
      <div
        className="fixed bottom-0 left-0 right-0 h-4 z-[49]"
        onMouseEnter={showDock}
      />

      <div
        className={`fixed bottom-12 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-in-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
          }`}
        onMouseEnter={showDock}
        onMouseLeave={hideDockWithDelay}
      >
        <div className="flex items-center gap-6 px-8 py-3 rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-white/[0.06] transition-all duration-500">
          {DOCK_ITEMS.map((item, i) => {
            const active = pathname === item.href;
            return (
              <Link href={item.href} key={i} className="relative group">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 text-[10px] text-white/50 tracking-[0.2em] whitespace-nowrap">
                  {item.label}
                </div>
                <div
                  className={`p-2.5 rounded-full transition-all cursor-pointer hover:scale-110 duration-300 ripple ${active
                      ? "bg-white/10 text-teal-200"
                      : "text-white/40 hover:text-teal-200 hover:bg-white/5"
                    }`}
                >
                  <item.icon size={18} strokeWidth={1.2} />
                </div>
              </Link>
            );
          })}
          <div className="w-[1px] h-4 bg-white/10 mx-2"></div>
          <button
            aria-label="打开搜索"
            onClick={() => setOpen(true)}
            className="relative group"
          >
            <div className="p-2.5 rounded-full hover:bg-white/10 transition-all cursor-pointer text-white/40 hover:text-teal-200 ripple">
              <Search size={18} strokeWidth={1.2} />
            </div>
          </button>
        </div>
      </div>

      {open && <Overlay onClose={() => setOpen(false)} />}
    </>
  );
}

function Overlay({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const SITEMAP = [
    { label: "首页", href: "/" },
    { label: "概览", href: "/overview" },
    { label: "市场", href: "/market" },
    { label: "持仓", href: "/portfolio" },
    { label: "灵识", href: "/ai" },
    { label: "设置", href: "/settings" },
  ];
  const results = SITEMAP.filter(
    (item) =>
      item.label.includes(query) ||
      item.href.replace("/", "").includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-40 w-full max-w-xl mx-auto p-6 rounded-xl glass-panel">
        <div className="flex items-center gap-3">
          <Search size={18} className="text-white/40" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter") {
                const target = results[0] || SITEMAP[0];
                router.push(target.href);
                onClose();
              }
            }}
            placeholder="寻找页面或灵感…"
            className="bg-transparent border-none outline-none text-white/80 placeholder:text-white/30 font-serif tracking-widest w-full text-lg"
          />
        </div>
        <div className="mt-4">
          <div className="text-[10px] text-white/30 tracking-[0.3em] mb-2">
            快速跳转
          </div>
          <div className="flex flex-col">
            {(results.length ? results : SITEMAP).map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  router.push(item.href);
                  onClose();
                }}
                className="flex items-center justify-between px-3 py-2 rounded-sm hover:bg-white/[0.06] text-white/70 hover:text-white transition-colors ripple"
              >
                <span className="text-sm tracking-widest">{item.label}</span>
                <span className="text-[10px] text-white/20">{item.href}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
