import type { Config } from "tailwindcss";

/**
 * Quant-Eye 核心设计系统配置文件 (v3.4 AI 兼容版)
 * 
 * 重要提示（AI 必读）：
 * 1. 本文件遵循 Tailwind CSS v3 标准规范。
 * 2. 所有设计令牌（Design Tokens）在此定义。
 */

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0C10",
          900: "#0F1115",
          800: "#1C1F26",
          700: "#2C323D",
        },
        paper: {
          100: "#FFFFFF",
          200: "#E6E6E6",
          400: "#8C8C8C",
          600: "#595959",
        },
        jade: "#7A9A95",
        rouge: "#8F4B4E",
        mist: "#AFBEC8",
      },
      fontFamily: {
        serif: ["var(--font-noto-serif)", "Source Han Serif SC", "Songti SC", "serif"],
        sans: ["var(--font-geist-sans)", "Inter", "Source Han Sans SC", "PingFang SC", "sans-serif"],
      },
      animation: {
        'spin-slow': 'spin-slow 12s linear infinite',
        'fade-in': 'fade-in 1.2s ease-out forwards',
        'slide-up': 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'slide-up': {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
