/**
 * 禅意诗词库 (Zen Poem Library)
 * 用于全站视觉意境展示，支持随机获取。
 */

export interface Poem {
  content: string;
  author?: string;
  source?: string;
  tag?: 'zen' | 'market' | 'life' | 'weather';
}

export const ZEN_POEMS: Poem[] = [
  { content: "微雨燕双飞 · 落花人独立", author: "晏几道", source: "临江仙" },
  { content: "行到水穷处 · 坐看云起时", author: "王维", source: "终南别业", tag: 'zen' },
  { content: "山中何所有 · 岭上多白云", author: "陶弘景", source: "诏问山中何所有赋诗以答", tag: 'zen' },
  { content: "疏影横斜水清浅 · 暗香浮动月黄昏", author: "林逋", source: "山园小梅", tag: 'zen' },
  { content: "春有百花秋有月 · 夏有凉风冬有雪", author: "无门慧开", source: "颂古四十八首", tag: 'zen' },
  { content: "若无闲事挂心头 · 便是人间好时节", author: "无门慧开", source: "颂古四十八首", tag: 'zen' },
  { content: "寒夜客来茶当酒 · 竹炉汤沸火初红", author: "杜耒", source: "寒夜", tag: 'zen' },
  { content: "采菊东篱下 · 悠然见南山", author: "陶渊明", source: "饮酒", tag: 'zen' },
  { content: "晚来天欲雪 · 能饮一杯无", author: "白居易", source: "问刘十九", tag: 'weather' },
  { content: "青箬笠 · 绿蓑衣 · 斜风细雨不须归", author: "张志和", source: "渔歌子", tag: 'weather' },
  { content: "小楼一夜听春雨 · 深巷明朝卖杏花", author: "陆游", source: "临安春雨初霁", tag: 'weather' },
];

/**
 * 禅意状态词 (Zen Status Quotes)
 * 用于侧边栏或系统提示。
 */
export const STATUS_QUOTES: string[] = [
  "今日日程：无事，听雨",
  "今日日程：烹茶，读研报",
  "今日日程：观海，待变",
  "今日日程：抚琴，看盘",
  "系统状态：心如止水，波澜不惊",
  "系统状态：灵台清明，洞悉万象",
  "系统状态：静谧如渊，深藏不露",
  "AI 状态：智虑周详，虚怀若谷",
];

/**
 * 市场意境词 (Market Zen Quotes)
 * 结合量化交易与诗意。
 */
export const MARKET_QUOTES: Poem[] = [
  { content: "天青色等烟雨 · 行情在等放量", tag: 'market' },
  { content: "静水流深 · 财富自成", tag: 'market' },
  { content: "万象观潮 · 顺势而为", tag: 'market' },
  { content: "利弗莫尔的雨 · 落在华尔街的钟声里", tag: 'market' },
  { content: "不畏浮云遮望眼 · 自缘身在最高层", author: "王安石", source: "登飞来峰", tag: 'market' },
  { content: "回首向来萧瑟处 · 归去 · 也无风雨也无晴", author: "苏轼", source: "定风波", tag: 'market' },
];

/**
 * 随机获取一句诗词
 */
export function getRandomPoem(tag?: Poem['tag']): Poem {
  const pool = tag ? ZEN_POEMS.concat(MARKET_QUOTES).filter(p => p.tag === tag) : ZEN_POEMS;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * 随机获取首页的一句诗词（包含 Zen 和 Weather）
 */
export function getRandomHomePoem(): Poem {
  const pool = ZEN_POEMS.filter(p => p.tag === 'zen' || p.tag === 'weather' || !p.tag);
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * 随机获取两条状态信息
 */
export function getRandomStatuses(count: number = 2): string[] {
  const shuffled = [...STATUS_QUOTES].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
