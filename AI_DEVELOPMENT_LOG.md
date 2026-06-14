# AI 开发与架构维护日志 (Quant-Eye AI Dev Log)

本文档是项目的“灵魂与规则书”。它不仅记录了开发历程，更定义了 AI 助手在维护本项目时必须遵守的**核心契约**。

---

## 🎯 系统宗旨与设计哲学 (System Philosophy)

**Quant-Eye (灵枢量化)** 是一个将**深度量化交易分析**与**东方禅意美学**结合的极简主义金融科技系统。

*   **核心宗旨**：
    *   **信息降噪**：通过“烟雨”视觉风格，过滤掉传统金融终端的焦虑感。
    *   **美学赋能**：引入“雾气”、“雨丝”、“竖排诗词”等元素，将数据看板艺术化。
    *   **灵枢洞察**：AI 分析不仅提供数据，更要提供直观、人文的洞察结论。

---

## 🤖 AI 维护指令 (AI Maintenance Guidelines)

> **致 AI 助手**：在进行任何修改前，请优先阅读本节。

### 1. 架构维护核心 (Maintenance Core)
*   **Tailwind 版本：v3.4 (AI Optimized)**
    *   **重要**：本项目严禁升级至 v4。v3 拥有最成熟的 AI 训练数据支持，确保样式修改的准确性。
    *   **入口**：修改样式请优先查看 [tailwind.config.ts](file:///d:/react_code/quant-eye/tailwind.config.ts) 而非直接在组件内写魔数。
*   **搜索索引 (Search Keywords)**：
    *   `#Glassmorphism`：查找所有关于毛玻璃、半透明卡片的定义。
    *   `#CanvasAnimation`：查找关于雨丝、雾气粒子系统的逻辑。
    *   `#SemanticColors`：查找涨跌、背景等语义化颜色的定义。
    *   `#ZenHook`：查找关于 `useZenScene` 的抽象与复用实现。

### 2. 样式规范 (Design Tokens)
*   **色彩定义 (Colors)**：
    *   `ink-900`：主背景（墨色）。
    *   `paper-200`：主文字（纸白）。
    *   `jade`：增长/正面/宁静（翡翠色）。
    *   `rouge`：下跌/负面/警示（胭脂色）。
*   **布局逻辑 (Layout)**：
    *   采用 **12 列网格系统** (`grid-cols-12`)。
    *   标准间距：`gap-6` 或 `gap-8`。
    *   组件封装：高频样式必须封装在 [globals.css](file:///d:/react_code/quant-eye/app/globals.css) 的 `@layer components` 中（如 `.glass-panel`）。

---

## 📝 重构记录：烟雨极简风格转型 (2026-01-08)

### 1. 视觉架构 (Visual Architecture)
*   **背景层**：`Canvas` 渲染粒子 + `CSS 渐变`。解耦业务逻辑与意境表达。
*   **交互层**：利用 `radial-gradient` 实现“破雾”效果（鼠标光晕）。
*   **导航系统**：悬浮 Dock 栏，采用 Next.js `Link` 实现无刷新跳转。

### 2. 核心组件说明 (Core Components)
*   **[StatCard.tsx](file:///d:/react_code/quant-eye/components/StatCard.tsx)**：通用数据卡片，封装了 `.glass-panel`。
*   **[AISeal.tsx](file:///d:/react_code/quant-eye/components/AISeal.tsx)**：古风印章样式的 AI 结论展示。
*   **[InkChart.tsx](file:///d:/react_code/quant-eye/components/InkChart.tsx)**：墨色风格图表。

### 3. 路由与导航重构 (Routing & Navigation) (2026-01-08)
*   **页面职能分离**：
    *   `首页 (/)`：纯净模式。仅保留大时钟、搜索、意境诗词及背景动画。作为系统“入定”与“启动”的视觉中心。
    *   `概览 (/overview)`：看板模式。承载资产统计、AI 深度洞察、市场动态等核心业务数据。
*   **导航模式 (Dock Navigation)**：
    *   采用标准化的悬浮 Dock 栏，必须包含 `Home`、`LayoutDashboard`、`LineChart`、`Wallet`、`Settings` 五大核心入口。
    *   **状态处理**：使用 `active` 属性显式标记当前页面，并配合 `bg-white/10 text-teal-200` 进行视觉反馈。

### 4. Zen 控制系统 (Zen Control System)
*   **全局状态中心 ([ZenContext.tsx](file:///d:/react_code/quant-eye/context/ZenContext.tsx))**：
    *   所有视觉组件必须通过 `useZen()` 钩子获取配置，严禁硬编码视觉参数。
*   **核心控制参数 (Settings Schema)**：
    *   `mistDensity` (雾气浓度)：影响 `MistParticle` 的透明度和数量上限。
    *   `rainIntensity` (雨丝强度)：影响 `RainDrop` 的生成速率、下落速度和透明度。
    *   `inkTone` (墨色色调)：控制全局背景渐变的色值方向（如 `charcoal`、`indigo`、`sepia`）。
*   **样式联动规则**：
    *   **背景联动**：背景色必须根据 `inkTone` 动态切换，代码中应引用 `inkTones` 映射对象。
    *   **动画联动**：Canvas 动画的粒子属性必须乘以对应的强度系数（如 `this.speed * (rainIntensity / 30)`）。

### 5. 视觉交互简化 (Visual Interaction Simplification) (2026-01-18)
*   **移除“灵境半径” (Reveal Radius)**：
    *   **原因**：回归极简，恢复原生鼠标交互体验，减少视觉遮罩带来的干扰。
    *   **影响范围**：[ZenContext.tsx](file:///d:/react_code/quant-eye/context/ZenContext.tsx) 移除了状态定义，[GlobalZenScene.tsx](file:///d:/react_code/quant-eye/components/GlobalZenScene.tsx) 移除了径向渐变遮罩。

### 6. 抽象与复用架构 (Reusable Architecture)
*   **核心 Hook ([useZenScene.ts](file:///d:/react_code/quant-eye/lib/useZenScene.ts))**：
    *   **职能**：将复杂的 Canvas 渲染引擎、粒子类（RainDrop/MistParticle）、窗口缩放监听、动画帧管理彻底封装。
    *   **设计原则**：“以复用为荣，乱创造为耻”。严禁在页面组件内直接编写原始 Canvas 动画逻辑。
    *   **工程细节**：
        *   **Hydration 安全锁**：通过 `enabled` 参数延迟初始化，解决 Next.js 客户端组件挂载前 Canvas 引用为空的问题。
        *   **响应式依赖**：深度绑定 `mistDensity` 和 `rainIntensity`，确保设置面板的滑动能即时反馈在所有受控页面。
    *   **收益**：使首页、市场、持仓、概览、设置五大核心页面实现“零重复”动画逻辑，单个页面平均瘦身 80-100 行。

---

## ⚠️ 开发注意事项 (Pitfalls & Rules)

1.  **Canvas 响应式与复用**：
    *   缩放窗口必须重新初始化 Canvas 宽高，防止粒子拉伸。
    *   在多页面复用“烟雨”动画时，确保 `RainDrop` 和 `MistParticle` 类的逻辑一致，但可根据页面职能调整 `rainIntensity` 和 `mistDensity`。
2.  **路由一致性契约**：
    *   严禁将业务数据看板直接堆放在 `/` 路径下。
    *   所有新页面必须同步更新底部 Dock 栏的 `href` 映射，确保全站跳转逻辑闭环。
3.  **层级契约 (z-index)**：
    *   背景: `10` | 光晕: `20` | 内容: `30` | 导航: `50`。
4.  **禁止循环引用**：在 `globals.css` 中 `@apply` 时，严禁选择器包含被 apply 的类名本身（例如 `h1 { @apply font-serif }` 是安全的，但 `.font-serif { @apply font-serif }` 会报错）。
5.  **专业度要求**：保持代码整洁，变量命名需具备语义化。对于中小型项目，优先考虑代码的可读性与 AI 的可维护性。

---
*上次同步时间：2026-01-08 (by AI Assistant)*
