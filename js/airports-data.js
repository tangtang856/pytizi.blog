// 统一机场资料数据库（单一数据源 — 14 家收录品牌，按指定顺位排列）
// 价格与流量基础参数提取自 jiediantuijian.shop 公开页面，测试状态统一标注为公开资料整理

const AIRPORTS_DATA = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "description": "采用 IEPL/IPLC 专线网络并支持 VLESS 先进协议的高性价比机场，¥8/月起提供 200GB 大流量配额，每 GB 单价约 ¥0.04。",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "startingPrice": 8,
    "currency": "CNY",
    "billingNote": "¥8 / 月起（200GB/月，折算约 ¥0.040/GB）",
    "startingPriceCnyApprox": 8,
    "unitPricePerGbCny": 0.04,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥8/月",
        "priceCnyApprox": 8,
        "trafficGb": 200,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IEPL/IPLC 专线网络",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K",
      "Disney+"
    ],
    "advantages": [
      "¥8/月即享 200GB 流量，单 GB 成本约 ¥0.04",
      "支持 VLESS、Shadowsocks、Trojan 协议",
      "兼顾低门槛与大流量观影需求"
    ],
    "disadvantages": [
      "需使用支持 VLESS 的新版客户端（如 Clash Verge Rev / v2rayN）",
      "独立晚高峰实测数据尚未核实"
    ],
    "suitableFor": [
      "极致性价比",
      "流媒体观影",
      "新手月付"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "description": "采用专线节点网络架构，¥20/月起提供 120GB/月充足配额，支持 VLESS 与 Shadowsocks 双协议。",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "currency": "CNY",
    "billingNote": "¥20 / 月起（120GB/月，折算约 ¥0.167/GB）",
    "startingPriceCnyApprox": 20,
    "unitPricePerGbCny": 0.167,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥20/月",
        "priceCnyApprox": 20,
        "trafficGb": 120,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "专线节点架构",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "专线节点架构，¥20/月配 120GB 流量较为均衡",
      "同时提供 VLESS 新协议与 Shadowsocks 轻量协议",
      "覆盖港、台、日、新等常用低延迟地区"
    ],
    "disadvantages": [
      "独立测速数据尚未经过本站核实",
      "高流量需求需升级更高档位"
    ],
    "suitableFor": [
      "日常主力",
      "AI 工具用户",
      "稳定优先"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "description": "主打 IEPL/IPLC 与优质中转线路的高性价比机场，¥7/月起即含 150GB/月流量，单位流量成本仅约 ¥0.047/GB。",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "startingPrice": 7,
    "currency": "CNY",
    "billingNote": "¥7 / 月起（150GB/月，折算约 ¥0.047/GB）",
    "startingPriceCnyApprox": 7,
    "unitPricePerGbCny": 0.047,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥7/月",
        "priceCnyApprox": 7,
        "trafficGb": 150,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IEPL/IPLC / 优质中转线路",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K",
      "Disney+"
    ],
    "advantages": [
      "¥7/月配 150GB 流量，每 GB 成本低至 ¥0.047",
      "同时支持 Shadowsocks、V2Ray、Trojan 三大协议",
      "兼容主流通用客户端，新手易上手"
    ],
    "disadvantages": [
      "高性价比档位晚高峰实际吞吐尚未经本站独立长周期实测",
      "具体节点倍率规则需在后台核对"
    ],
    "suitableFor": [
      "性价比优先",
      "低预算主力",
      "新手入门"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "description": "主打真实 IPLC 专线链路的均衡型机场，¥19/月起提供 100GB 月度流量，支持 Shadowsocks 与 V2Ray 协议。",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "startingPrice": 19,
    "currency": "CNY",
    "billingNote": "¥19 / 月起（100GB/月，折算约 ¥0.190/GB）",
    "startingPriceCnyApprox": 19,
    "unitPricePerGbCny": 0.19,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥19/月",
        "priceCnyApprox": 19,
        "trafficGb": 100,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IPLC 国际专线",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "¥19/月即可体验 IPLC 专线链路",
      "100GB 均衡配额，适合日常办公与资料检索",
      "协议兼容性广泛"
    ],
    "disadvantages": [
      "每 GB 折算成本（¥0.19）高于入门中转机场",
      "实际晚高峰丢包率尚未核实"
    ],
    "suitableFor": [
      "稳定优先",
      "远程办公",
      "中等流量用户"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "description": "真实 IPLC 专线网络机场，¥25/月起提供 150GB/月充足流量，支持 V2Ray 与 Shadowsocks 协议。",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "currency": "CNY",
    "billingNote": "¥25 / 月起（150GB/月，折算约 ¥0.167/GB）",
    "startingPriceCnyApprox": 25,
    "unitPricePerGbCny": 0.167,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥25/月",
        "priceCnyApprox": 25,
        "trafficGb": 150,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "V2Ray",
      "Shadowsocks"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IPLC 国际专线",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "IPLC 专线架构，150GB 月流量适合主力日常",
      "单 GB 折算约 ¥0.167，定位清晰",
      "支持主流 Clash / Shadowrocket / v2rayN 客户端"
    ],
    "disadvantages": [
      "暂未标注支持 VLESS 或 Hysteria2",
      "晚高峰实测吞吐尚未核实"
    ],
    "suitableFor": [
      "高端专线",
      "稳定日常主力",
      "远程办公"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "description": "IPLC 纯专线骨干机场，¥24/月起提供 150GB/月流量，支持 Shadowsocks、Trojan 与 V2Ray 协议，主打低延迟体验。",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "startingPrice": 24,
    "currency": "CNY",
    "billingNote": "¥24 / 月起（150GB/月，折算约 ¥0.160/GB）",
    "startingPriceCnyApprox": 24,
    "unitPricePerGbCny": 0.16,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥24/月",
        "priceCnyApprox": 24,
        "trafficGb": 150,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IPLC 纯专线骨干",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "IPLC 纯专线骨干架构，每 GB 单价约 ¥0.160",
      "150GB 月流量在同价位专线中较充沛",
      "协议覆盖 SS、Trojan、V2Ray，客户端兼容性好"
    ],
    "disadvantages": [
      "实际游戏联机延迟尚未经本站独立实测",
      "月付起步价适合有稳定预算的用户"
    ],
    "suitableFor": [
      "高端专线",
      "低延迟办公",
      "流媒体解锁"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "description": "亲民定价的优质线路机场，¥8/月起含 60GB 月流量，支持 VLESS 与 Trojan 协议，适合轻度日常访问与学生群体。",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "startingPrice": 8,
    "currency": "CNY",
    "billingNote": "¥8 / 月起（60GB/月，折算约 ¥0.133/GB）",
    "startingPriceCnyApprox": 8,
    "unitPricePerGbCny": 0.133,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥8/月",
        "priceCnyApprox": 8,
        "trafficGb": 60,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "优质优化线路",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "YouTube",
      "Netflix（以当期节点为准）"
    ],
    "advantages": [
      "¥8/月亲民起步价，月付无压力",
      "支持 VLESS 与 Trojan 现代加密协议",
      "适合查资料、AI 问答等轻量日常"
    ],
    "disadvantages": [
      "入门 60GB 流量不适合重度 4K 视频用户",
      "晚高峰速率尚未经过本站独立实测"
    ],
    "suitableFor": [
      "低预算轻度用户",
      "AI 日常查询",
      "学生群体"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "description": "全专线网络架构机场，¥20/月起含 120GB/月流量，采用 Shadowsocks 与 Trojan 轻量稳定协议。",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    "startingPrice": 20,
    "currency": "CNY",
    "billingNote": "¥20 / 月起（120GB/月，折算约 ¥0.167/GB）",
    "startingPriceCnyApprox": 20,
    "unitPricePerGbCny": 0.167,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥20/月",
        "priceCnyApprox": 20,
        "trafficGb": 120,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "全专线网络架构",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "全专线网络架构，定价保持在 ¥20/月区间",
      "Shadowsocks 与 Trojan 协议对老旧客户端同样友好",
      "120GB 配额满足多数日常与办公需求"
    ],
    "disadvantages": [
      "不支持 VLESS/Hysteria2 等新协议",
      "实际晚高峰表现尚未核实"
    ],
    "suitableFor": [
      "稳定优先",
      "全平台通用客户端用户",
      "日常办公"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "description": "主打 IEPL 纯专线架构的中高端机场，¥24/月起提供 144GB/月高流量配额，支持 Shadowsocks、Trojan 与 Hysteria2 协议。",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "startingPrice": 24,
    "currency": "CNY",
    "billingNote": "¥24 / 月起（144GB/月，折算约 ¥0.167/GB）",
    "startingPriceCnyApprox": 24,
    "unitPricePerGbCny": 0.167,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥24/月",
        "priceCnyApprox": 24,
        "trafficGb": 144,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria2"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "IEPL 纯专线架构",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "IEPL 纯专线定位，标配 144GB 较高起步流量",
      "支持 Hysteria2 新一代抗丢包协议及 SS/Trojan",
      "兼顾高稳定办公与 AI/流媒体场景"
    ],
    "disadvantages": [
      "起步价格（¥24/月）略高于入门中转机场",
      "独立晚高峰测速数据尚未经本站实测"
    ],
    "suitableFor": [
      "高端专线需求",
      "稳定优先",
      "AI 与流媒体重度用户"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "description": "起步门槛极低的优化线路机场，¥4.9/月起提供 100GB 流量，并支持罕见不限时套餐选择，适合低预算入门与轻量备用。",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "currency": "CNY",
    "billingNote": "¥4.9 / 月起（100GB/月，折算约 ¥0.049/GB）",
    "startingPriceCnyApprox": 4.9,
    "unitPricePerGbCny": 0.049,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥4.9/月",
        "priceCnyApprox": 4.9,
        "trafficGb": 100,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "优化线路（含不限时套餐选项）",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude（视节点地区而定）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube（以官网当期状态为准）"
    ],
    "advantages": [
      "¥4.9/月极低起步门槛，试错成本低",
      "提供罕见不限时套餐，适合低频备用",
      "支持 Trojan 与 V2Ray 主流协议"
    ],
    "disadvantages": [
      "入门定位以性价比为主，高并发专线表现尚未实测",
      "具体设备并发上限需以官网结账页为准"
    ],
    "suitableFor": [
      "低预算用户",
      "新手入门",
      "轻量备用"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "description": "采用优化中转与专线结合架构的机场，¥25/月起提供 125GB 起步流量，支持 Shadowsocks、Trojan 与 V2Ray 协议。",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "currency": "CNY",
    "billingNote": "¥25 / 月起（125GB/月，折算约 ¥0.200/GB）",
    "startingPriceCnyApprox": 25,
    "unitPricePerGbCny": 0.2,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥25/月",
        "priceCnyApprox": 25,
        "trafficGb": 125,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "优化中转与专线结合",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "中转与专线混合架构，兼顾冗余与覆盖",
      "支持 SS、Trojan、V2Ray 三种通用协议",
      "多档弹性流量可选"
    ],
    "disadvantages": [
      "起步每 GB 成本 ¥0.20 略高于同价位 150GB 方案",
      "独立测速尚未核实"
    ],
    "suitableFor": [
      "稳定优先",
      "多协议兼容需求",
      "商务办公"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "description": "提供自研客户端与优化线路的机场服务，¥30/月起含 150GB/月高流量配额，支持 VLESS 与 Trojan 协议。",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "currency": "CNY",
    "billingNote": "¥30 / 月起（150GB/月，折算约 ¥0.200/GB）",
    "startingPriceCnyApprox": 30,
    "unitPricePerGbCny": 0.2,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥30/月",
        "priceCnyApprox": 30,
        "trafficGb": 150,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "优化线路（含自研客户端）",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "支持 VLESS 与 Trojan 先进协议",
      "提供自研客户端选项，降低部分新手配置难度",
      "150GB/月满足高频办公与流媒体观看"
    ],
    "disadvantages": [
      "¥30/月起步门槛相对较高",
      "实际带宽与晚高峰表现尚未经本站独立实测"
    ],
    "suitableFor": [
      "高端专线体验",
      "怕折腾客户端的新手",
      "AI 与流媒体"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "description": "优化节点加速机场，¥20/月起提供 100GB/月均衡配置，支持 Trojan 与 Shadowsocks 协议。",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "currency": "CNY",
    "billingNote": "¥20 / 月起（100GB/月，折算约 ¥0.200/GB）",
    "startingPriceCnyApprox": 20,
    "unitPricePerGbCny": 0.2,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥20/月",
        "priceCnyApprox": 20,
        "trafficGb": 100,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "优化节点加速",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube"
    ],
    "advantages": [
      "¥20/月 100GB 标准化配置，结构简单",
      "支持 Trojan 与 Shadowsocks 常见协议",
      "覆盖主流亚洲节点"
    ],
    "disadvantages": [
      "每 GB 单价 ¥0.20 在同价位中不算最低",
      "独立实测速率尚未核实"
    ],
    "suitableFor": [
      "常规日常访问",
      "新手入门"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "description": "采用深度优化中转架构的机场服务，¥20/月起提供 120GB 经典均衡套餐，支持 VLESS 与 Trojan 双主流协议。",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "startingPrice": 20,
    "currency": "CNY",
    "billingNote": "¥20 / 月起（120GB/月，折算约 ¥0.167/GB）",
    "startingPriceCnyApprox": 20,
    "unitPricePerGbCny": 0.167,
    "plans": [
      {
        "name": "入门月付套餐",
        "price": "¥20/月",
        "priceCnyApprox": 20,
        "trafficGb": 120,
        "cycle": "月付",
        "deviceLimit": "以官网当前规则为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "中国香港",
      "中国台湾",
      "日本",
      "新加坡等"
    ],
    "lineType": "深度优化中转架构",
    "deviceLimit": "以官网当前规则为准",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "支持 VLESS 与 Trojan 现代加密协议",
      "¥20/月 120GB 适合中度日常与流媒体",
      "港台日新核心地区覆盖完整"
    ],
    "disadvantages": [
      "中转架构在极端骨干网波动时表现尚未实测",
      "具体设备数限制需查看官网套餐详情"
    ],
    "suitableFor": [
      "均衡日常",
      "AI 服务",
      "流媒体解锁"
    ],
    "sources": [
      "jiediantuijian.shop 公开资料提取"
    ],
    "lastVerified": "2026-12-05",
    "testStatus": "official-data"
  }
];

if (typeof window !== "undefined") {
  window.PYTIZI_AIRPORTS = AIRPORTS_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = AIRPORTS_DATA;
}
