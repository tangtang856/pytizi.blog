// 统一机场资料数据库（单一数据源）
// 所有数据标注来源与核验状态，严禁将官方宣传当作实测结果

const AIRPORTS_DATA = [
  {
    id: "justmysocks",
    name: "Just My Socks",
    slug: "justmysocks",
    description: "搬瓦工（BandwagonHost）旗下官方代理服务，提供洛杉矶 CN2 GIA、日本东京、香港及 IPLC 等多种固定周期套餐，主打 IP 自动更换机制。",
    officialUrl: "https://justmysocks.net/",
    startingPrice: 5.88,
    currency: "USD",
    billingNote: "月付 $5.88 起（折合人民币约 ¥42/月，按汇率浮动）",
    startingPriceCnyApprox: 42,
    unitPricePerGbCny: 0.084,
    plans: [
      { name: "LA 500", price: "$5.88/月", priceCnyApprox: 42, trafficGb: 500, cycle: "月付", deviceLimit: "5台", bandwidth: "2.5 Gbps" },
      { name: "LA 1000", price: "$9.88/月", priceCnyApprox: 71, trafficGb: 1000, cycle: "月付", deviceLimit: "不限设备", bandwidth: "5 Gbps" },
      { name: "JMS IPLC HK 300 V2", price: "$21.00/月", priceCnyApprox: 151, trafficGb: 300, cycle: "月付", deviceLimit: "3台", bandwidth: "300 Mbps" }
    ],
    protocols: ["Shadowsocks", "V2Ray (VMess)"],
    regions: ["美国洛杉矶", "英国伦敦", "中国香港", "日本东京"],
    lineType: "CN2 GIA / 混动直连 / 可选 IPLC",
    deviceLimit: "入门 3-5 台，1TB 及以上通常不限",
    aiSupport: ["ChatGPT（视节点而定）", "Claude（视节点而定）", "Gemini"],
    streamingSupport: ["YouTube 4K", "Netflix（部分节点，以官方当前状态为准）"],
    advantages: [
      "背靠搬瓦工老牌主机商，跑路风险相对较低",
      "支持 IP 被阻断后自动更换，减少维护成本",
      "支持月付，支付宝与 PayPal 付款方便"
    ],
    disadvantages: [
      "节点地区较少，主要集中在美/日/英/港",
      "东京与香港高端直连/IPLC 套餐价格偏高",
      "部分流媒体解锁不如专攻流媒体的机场稳定"
    ],
    suitableFor: ["新手入门", "稳定日常办公", "长期备选"],
    sources: ["Just My Socks 官方公开套餐页", "公开技术文档整理"],
    lastVerified: "2026-12-05",
    testStatus: "official-data"
  },
  {
    id: "mojie",
    name: "魔戒机场 (Mojie)",
    slug: "mojie",
    description: "主打纯按量计费（不限时一次性流量包）的轻量级机场，购买流量后不过期、不按月清零，适合低频使用或作为备用节点。",
    officialUrl: "尚未核实（请自行核验防假冒站点）",
    startingPrice: 19.9,
    currency: "CNY",
    billingNote: "不限时流量包 ¥19.9 / 130GB 起（非月付重置套餐）",
    startingPriceCnyApprox: 19.9,
    unitPricePerGbCny: 0.153,
    plans: [
      { name: "轻量按量包", price: "¥19.9（一次性）", priceCnyApprox: 19.9, trafficGb: 130, cycle: "不限时按量", deviceLimit: "官方未严格限制" },
      { name: "标准按量包", price: "¥29.9（一次性）", priceCnyApprox: 29.9, trafficGb: 210, cycle: "不限时按量", deviceLimit: "官方未严格限制" },
      { name: "进阶按量包", price: "¥52.0（一次性）", priceCnyApprox: 52.0, trafficGb: 420, cycle: "不限时按量", deviceLimit: "官方未严格限制" }
    ],
    protocols: ["VMess", "Trojan", "Hysteria 2"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾等"],
    lineType: "中转线路为主（具体入口尚未实测核实）",
    deviceLimit: "官方未严格限制同时在线设备数",
    aiSupport: ["ChatGPT", "Gemini（实际解锁以当期节点为准）"],
    streamingSupport: ["YouTube", "Netflix（部分节点，尚未实测）"],
    advantages: [
      "不限时按量计费，流量用完才需再次购买",
      "节点普遍 1:1 倍率扣费，账面流量直观",
      "门槛低，适合备用机场或轻度文字查询"
    ],
    disadvantages: [
      "重度 4K 视频用户长期使用单价高于大流量包月套餐",
      "高并发晚高峰稳定性尚未经过本站独立长周期实测",
      "存在山寨模仿域名，需注意核对官网"
    ],
    suitableFor: ["低预算用户", "低频备用", "轻度 AI 查询"],
    sources: ["公开套餐整理资料", "社区公开文档"],
    lastVerified: "2026-12-05",
    testStatus: "official-data"
  },
  {
    id: "flowercloud",
    name: "FlowerCloud (花云)",
    slug: "flowercloud",
    description: "老牌 IEPL 专线机场之一，采用 Shadowsocks 与 Trojan 协议，针对个人用户提供年付入门与月/半年/年常规加速套餐。",
    officialUrl: "尚未核实（官方常变更防屏蔽入口）",
    startingPrice: 39,
    currency: "CNY",
    billingNote: "月付 ¥39/月起（另有 Air 入门年付 ¥128/年）",
    startingPriceCnyApprox: 39,
    unitPricePerGbCny: 0.26,
    plans: [
      { name: "Global Acceleration Air", price: "¥128/年", priceCnyApprox: 128, trafficGb: 20, cycle: "年付（每月20GB）", deviceLimit: "仅限本人使用" },
      { name: "Global Acceleration Lite", price: "¥39/月", priceCnyApprox: 39, trafficGb: 150, cycle: "月付", deviceLimit: "仅限本人使用" },
      { name: "Global Acceleration Plus", price: "¥58/月", priceCnyApprox: 58, trafficGb: 300, cycle: "月付", deviceLimit: "仅限本人使用" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    lineType: "IEPL 国际专线",
    deviceLimit: "仅限账户本人合理设备使用",
    aiSupport: ["ChatGPT", "Claude", "Gemini（官方标注支持）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "运营时间较长，采用 IEPL 专线架构",
      "支持月付起步，便于先短期体验再决定",
      "协议轻量稳定，兼容性好"
    ],
    disadvantages: [
      "月付入门价（¥39）高于普通中转机场",
      "订阅安全策略较严，更新订阅需注意后台开关",
      "实际晚高峰速率尚未经过本站独立实测"
    ],
    suitableFor: ["稳定优先用户", "远程办公", "流媒体与 AI 用户"],
    sources: ["公开产品资料汇总", "社区整理记录"],
    lastVerified: "2026-12-05",
    testStatus: "official-data"
  },
  {
    id: "tagcloud",
    name: "TAG",
    slug: "tagcloud",
    description: "主打深港跨境 IEPL 专线与多地区原生/家宽 IP 的老牌机场，覆盖超过 90 个国家与地区节点，适合跨境业务与多区流媒体/AI 用户。",
    officialUrl: "尚未核实（需通过官方发布渠道获取）",
    startingPrice: 58,
    currency: "CNY",
    billingNote: "季付 ¥185/季（约 ¥61.7/月）或 Special 年付 ¥154-162/年",
    startingPriceCnyApprox: 61.7,
    unitPricePerGbCny: 0.247,
    plans: [
      { name: "Special 特选计划", price: "¥154-162/年", priceCnyApprox: 158, trafficGb: 200, cycle: "年付一次性200GB", deviceLimit: "5台" },
      { name: "Bronze 青铜计划", price: "¥185/季", priceCnyApprox: 185, trafficGb: 250, cycle: "季付（每月250GB）", deviceLimit: "10台" },
      { name: "Silver 白银计划", price: "¥114/月", priceCnyApprox: 114, trafficGb: 500, cycle: "月付", deviceLimit: "10台" }
    ],
    protocols: ["Shadowsocks"],
    regions: ["90+ 国家与地区（含大量冷门国家及原生IP）"],
    lineType: "深港跨境 IEPL 专线",
    deviceLimit: "5-10 台（Team 套餐 30 台）",
    aiSupport: ["ChatGPT", "Claude", "Gemini（香港节点除外）"],
    streamingSupport: ["Netflix", "Disney+", "HBO", "多国本地流媒体"],
    advantages: [
      "节点地区极丰富，包含大量原生 IP 与住宅 IP",
      "支持设备数较为宽松（主力套餐 10 台）",
      "同时提供官方客户端与通用订阅"
    ],
    disadvantages: [
      "不支持月付入门低价档，季付起步成本较高",
      "官方说明仅限中国大陆网络环境使用",
      "实际测速与丢包率尚未经过本站独立实测"
    ],
    suitableFor: ["AI 服务重度用户", "跨境业务与冷门地区需求", "流媒体解锁"],
    sources: ["TAG 公开百科资料", "社区文档"],
    lastVerified: "2026-12-05",
    testStatus: "official-data"
  },
  {
    id: "amytelecom",
    name: "AmyTelecom",
    slug: "amytelecom",
    description: "定位中高端专线的机场服务，依托成熟专线网络架构，重点覆盖港、日、台、新、美五大常用地区，强调流媒体与 AI 工具稳定访问。",
    officialUrl: "尚未核实",
    startingPrice: 57.75,
    currency: "CNY",
    billingNote: "Gold 月付约 ¥57.75/月，或年付/半年付方案",
    startingPriceCnyApprox: 57.75,
    unitPricePerGbCny: 0.193,
    plans: [
      { name: "Bronze 青铜", price: "约 ¥273/年", priceCnyApprox: 273, trafficGb: 50, cycle: "年付（每月50GB）", deviceLimit: "个人合理使用" },
      { name: "Silver 白银", price: "约 ¥196/半年", priceCnyApprox: 196, trafficGb: 150, cycle: "半年付（每月150GB）", deviceLimit: "个人合理使用" },
      { name: "Gold 黄金", price: "约 ¥57.75/月", priceCnyApprox: 57.75, trafficGb: 300, cycle: "月付", deviceLimit: "个人合理使用" }
    ],
    protocols: ["Shadowsocks"],
    regions: ["中国香港", "日本", "中国台湾", "新加坡", "美国"],
    lineType: "IPLC / IEPL 专线",
    deviceLimit: "未硬性限制同个人设备数",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube"],
    advantages: [
      "专注五大核心地区，专线维护集中",
      "兼容 Clash、Shadowrocket、Surge 等主流客户端",
      "支持支付宝付款"
    ],
    disadvantages: [
      "不提供冷门国家/地区节点",
      "不支持一键导入客户端，需手动复制订阅链接",
      "入门低价套餐不支持月付"
    ],
    suitableFor: ["高端专线需求", "核心地区低延迟办公", "AI 与流媒体"],
    sources: ["公开产品文档整理"],
    lastVerified: "2026-12-05",
    testStatus: "official-data"
  }
];

if (typeof window !== "undefined") {
  window.PYTIZI_AIRPORTS = AIRPORTS_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = AIRPORTS_DATA;
}
