// PyTizi.blog — 轻量交互脚本（导航菜单、站内搜索、机场横向对比）
(function () {
  var root = document.body.getAttribute("data-root") || "./";

  // 1. 移动端折叠菜单
  var menuBtn = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open");
    });
  }

  // 2. 站内搜索索引（全部采用相对路径拼接）
  var SEARCH_INDEX = [
  {
    "title": "首页：2026 中文机场推荐与 VPN 节点选购指南",
    "url": "index.html",
    "type": "首页"
  },
  {
    "title": "性价比机场排行榜（14 家每 GB 成本折算）",
    "url": "ranking/value/index.html",
    "type": "排行榜"
  },
  {
    "title": "机场综合排行榜（14 家公开维度排序）",
    "url": "ranking/overall/index.html",
    "type": "排行榜"
  },
  {
    "title": "低预算机场排行榜",
    "url": "ranking/budget/index.html",
    "type": "排行榜"
  },
  {
    "title": "稳定性机场排行榜",
    "url": "ranking/stable/index.html",
    "type": "排行榜"
  },
  {
    "title": "机场横向对比工具（2-4家对比）",
    "url": "compare/index.html",
    "type": "对比工具"
  },
  {
    "title": "使用教程中心目录（共 30 篇）",
    "url": "guides/index.html",
    "type": "教程目录"
  },
  {
    "title": "博客文章大全目录（共 100 篇）",
    "url": "blog/index.html",
    "type": "博客目录"
  },
  {
    "title": "低预算机场推荐专题",
    "url": "recommend/budget/index.html",
    "type": "推荐专题"
  },
  {
    "title": "高端专线机场推荐专题",
    "url": "recommend/premium/index.html",
    "type": "推荐专题"
  },
  {
    "title": "新手入门机场推荐专题",
    "url": "recommend/beginner/index.html",
    "type": "推荐专题"
  },
  {
    "title": "稳定优先机场推荐专题",
    "url": "recommend/stable/index.html",
    "type": "推荐专题"
  },
  {
    "title": "AI 服务专用机场推荐（ChatGPT / Claude）",
    "url": "recommend/ai/index.html",
    "type": "推荐专题"
  },
  {
    "title": "流媒体解锁机场推荐（Netflix / YouTube）",
    "url": "recommend/streaming/index.html",
    "type": "推荐专题"
  },
  {
    "title": "Android 客户端配置使用教程",
    "url": "guides/android/index.html",
    "type": "教程"
  },
  {
    "title": "Android TV 电视盒子代理教程",
    "url": "guides/android-tv-clash/index.html",
    "type": "教程"
  },
  {
    "title": "Apple TV tvOS 代理配置教程",
    "url": "guides/apple-tv-surge/index.html",
    "type": "教程"
  },
  {
    "title": "Chrome / Edge SwitchyOmega 配置教程",
    "url": "guides/chrome-switchyomega/index.html",
    "type": "教程"
  },
  {
    "title": "Clash Meta for Android 进阶教程",
    "url": "guides/clash-meta-android/index.html",
    "type": "教程"
  },
  {
    "title": "Clash 远程规则集与自定义分流教程",
    "url": "guides/clash-rule-providers/index.html",
    "type": "教程"
  },
  {
    "title": "Clash Verge Rev macOS 进阶教程",
    "url": "guides/clash-verge-macos/index.html",
    "type": "教程"
  },
  {
    "title": "Clash Verge Rev Windows 进阶配置教程",
    "url": "guides/clash-verge-rev-windows/index.html",
    "type": "教程"
  },
  {
    "title": "Docker 守护进程代理配置教程",
    "url": "guides/docker-proxy-config/index.html",
    "type": "教程"
  },
  {
    "title": "Fake-IP 与 Redir-Host 模式区别教程",
    "url": "guides/fake-ip-vs-redir-host/index.html",
    "type": "教程"
  },
  {
    "title": "Git / npm / pip 命令行代理速查教程",
    "url": "guides/git-npm-pip-proxy/index.html",
    "type": "教程"
  },
  {
    "title": "Hysteria2 协议客户端调优教程",
    "url": "guides/hysteria2-tuning/index.html",
    "type": "教程"
  },
  {
    "title": "iOS 客户端配置与使用教程",
    "url": "guides/ios/index.html",
    "type": "教程"
  },
  {
    "title": "局域网共享代理配置教程",
    "url": "guides/lan-sharing-setup/index.html",
    "type": "教程"
  },
  {
    "title": "macOS 客户端配置使用教程",
    "url": "guides/macos/index.html",
    "type": "教程"
  },
  {
    "title": "Linux Mihomo 内核配置教程",
    "url": "guides/mihomo-linux/index.html",
    "type": "教程"
  },
  {
    "title": "OpenWrt OpenClash 旁路由设置教程",
    "url": "guides/openwrt-openclash/index.html",
    "type": "教程"
  },
  {
    "title": "OpenWrt PassWall 插件设置教程",
    "url": "guides/openwrt-passwall/index.html",
    "type": "教程"
  },
  {
    "title": "PS5 / Xbox 局域网代理配置教程",
    "url": "guides/ps5-lan-proxy/index.html",
    "type": "教程"
  },
  {
    "title": "华硕梅林固件 Clash 插件教程",
    "url": "guides/router-merlin-clash/index.html",
    "type": "教程"
  },
  {
    "title": "Shadowrocket 小火箭进阶配置教程",
    "url": "guides/shadowrocket-ios/index.html",
    "type": "教程"
  },
  {
    "title": "Linux 命令行 sing-box 配置教程",
    "url": "guides/sing-box-linux/index.html",
    "type": "教程"
  },
  {
    "title": "Stash iOS 客户端使用教程",
    "url": "guides/stash-ios/index.html",
    "type": "教程"
  },
  {
    "title": "Steam Deck 代理配置教程",
    "url": "guides/steam-deck-proxy/index.html",
    "type": "教程"
  },
  {
    "title": "机场订阅更新与节点超时排查教程",
    "url": "guides/subscription-auto-update/index.html",
    "type": "教程"
  },
  {
    "title": "Surge for Mac 基础配置教程",
    "url": "guides/surge-macos/index.html",
    "type": "教程"
  },
  {
    "title": "Nintendo Switch 局域网代理教程",
    "url": "guides/switch-proxy-setup/index.html",
    "type": "教程"
  },
  {
    "title": "v2rayN Windows 客户端使用教程",
    "url": "guides/v2rayn-windows/index.html",
    "type": "教程"
  },
  {
    "title": "v2rayNG 安卓客户端配置教程",
    "url": "guides/v2rayng-android/index.html",
    "type": "教程"
  },
  {
    "title": "Windows 客户端安装与订阅导入教程",
    "url": "guides/windows/index.html",
    "type": "教程"
  },
  {
    "title": "每月 100GB 机场流量够用吗？不同使用习惯消耗测算",
    "url": "blog/100gb-traffic-enough/index.html",
    "type": "博客"
  },
  {
    "title": "20–25 元价位段机场对比：专线入门怎么挑最划算",
    "url": "blog/20-yuan-tier-airports/index.html",
    "type": "博客"
  },
  {
    "title": "海外账号开启双重验证（2FA）后，换节点登录会受影响吗？",
    "url": "blog/account-2fa-with-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "代理客户端能和 AdGuard / 去广告规则一起用吗？冲突排查",
    "url": "blog/adguard-dns-with-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "机场节点是什么意思？线路类型与节点选择指南",
    "url": "blog/airport-nodes-guide/index.html",
    "type": "博客"
  },
  {
    "title": "什么是机场“超售”？为什么低价机场晚高峰容易卡顿",
    "url": "blog/airport-overselling-explained/index.html",
    "type": "博客"
  },
  {
    "title": "购买机场前为什么一定要看退款与试用政策？",
    "url": "blog/airport-refund-policy-check/index.html",
    "type": "博客"
  },
  {
    "title": "为了下载小火箭借用他人外区 Apple ID 有什么风险？如何正确操作",
    "url": "blog/apple-id-region-safety/index.html",
    "type": "博客"
  },
  {
    "title": "策略组里的“自动测速（url-test）”与“故障转移（fallback）”区别",
    "url": "blog/auto-url-test-vs-fallback/index.html",
    "type": "博客"
  },
  {
    "title": "网上公开的“免费节点 / 免费订阅”为什么不能随便用？",
    "url": "blog/avoid-public-free-nodes/index.html",
    "type": "博客"
  },
  {
    "title": "如何识别高风险机场？避免“跑路”失联的 5 个信号",
    "url": "blog/avoid-runaway-airports/index.html",
    "type": "博客"
  },
  {
    "title": "为什么老用户都会准备一个“备用机场”？主备搭配方案",
    "url": "blog/backup-airport-strategy/index.html",
    "type": "博客"
  },
  {
    "title": "机场简介里的“多线 BGP 入口”是什么意思？",
    "url": "blog/bgp-anycast-entry-explained/index.html",
    "type": "博客"
  },
  {
    "title": "如何使用港澳台节点观看 Bilibili 番剧限定内容？",
    "url": "blog/bilibili-hk-tw-unlock/index.html",
    "type": "博客"
  },
  {
    "title": "微风网络 Breezenet vs 飞猫云：10 元以内高性价比机场怎么选？",
    "url": "blog/breezenet-vs-feimaoyun/index.html",
    "type": "博客"
  },
  {
    "title": "使用 Chrome 多用户配置（Profile）隔离日常上网与海外工作环境",
    "url": "blog/browser-isolation-profiles/index.html",
    "type": "博客"
  },
  {
    "title": "机场每 GB 流量成本怎么算？手把手教你识别高性价比套餐",
    "url": "blog/calculate-per-gb-cost/index.html",
    "type": "博客"
  },
  {
    "title": "为什么用 ChatGPT 总提示“访问受限”或需要人机验证？IP 纯净度解析",
    "url": "blog/chatgpt-ip-risk-control/index.html",
    "type": "博客"
  },
  {
    "title": "如何判断是机场节点本身慢，还是本地宽带运营商限速？",
    "url": "blog/check-local-isp-throttling/index.html",
    "type": "博客"
  },
  {
    "title": "中国移动宽带用户选机场攻略：CMI 出口与 QOS 应对",
    "url": "blog/china-mobile-cmi-routing/index.html",
    "type": "博客"
  },
  {
    "title": "中国电信宽带用户怎么选机场节点？路由特性分析",
    "url": "blog/china-telecom-routing-guide/index.html",
    "type": "博客"
  },
  {
    "title": "中国联通宽带用户选机场技巧：为什么联通直连体验常更好",
    "url": "blog/china-unicom-routing-guide/index.html",
    "type": "博客"
  },
  {
    "title": "Clash.Meta (Mihomo) 内核是什么？为什么主流客户端都已迁移至此",
    "url": "blog/clash-mihomo-core-intro/index.html",
    "type": "博客"
  },
  {
    "title": "Claude 账号防封与节点选择指南：地区一致性有多重要",
    "url": "blog/claude-account-node-guide/index.html",
    "type": "博客"
  },
  {
    "title": "路由器或老旧电脑运行代理客户端内存占用过高怎么办？",
    "url": "blog/client-memory-cpu-optimization/index.html",
    "type": "博客"
  },
  {
    "title": "电信 CN2 GIA 与普通 BGP 线路有什么差异？",
    "url": "blog/cn2-gia-vs-ordinary-bgp/index.html",
    "type": "博客"
  },
  {
    "title": "跨境电商与海外社媒账号操作，普通机场能直接用吗？",
    "url": "blog/cross-border-ecommerce-ip/index.html",
    "type": "博客"
  },
  {
    "title": "Cursor、GitHub Copilot 等 AI IDE 代理设置与断连排查",
    "url": "blog/cursor-copilot-proxy-setup/index.html",
    "type": "博客"
  },
  {
    "title": "如何为不同地区与用途建立自定义策略组（AI / 流媒体 / 办公）",
    "url": "blog/custom-proxy-groups-guide/index.html",
    "type": "博客"
  },
  {
    "title": "Disney+ 地区限制与画质要求：为什么提示“该地区暂不可用”",
    "url": "blog/disney-plus-region-guide/index.html",
    "type": "博客"
  },
  {
    "title": "什么是 DNS 泄漏？如何检查并防止国内 DNS 解析海外域名",
    "url": "blog/dns-leak-prevention-guide/index.html",
    "type": "博客"
  },
  {
    "title": "国内中转节点和海外直连节点，实际使用差距有多大？",
    "url": "blog/domestic-relay-vs-direct/index.html",
    "type": "博客"
  },
  {
    "title": "为什么每到晚上 8 点到 11 点机场就变慢？晚高峰拥堵原因解析",
    "url": "blog/evening-peak-congestion-cause/index.html",
    "type": "博客"
  },
  {
    "title": "揭秘机场推广中的“虚假测速图”套路",
    "url": "blog/fake-speedtest-traps/index.html",
    "type": "博客"
  },
  {
    "title": "多设备或家庭共享使用机场时，如何分摊成本与防止风控",
    "url": "blog/family-multi-device-cost/index.html",
    "type": "博客"
  },
  {
    "title": "飞V vs 萤火虫（Firefly）：极低预算与轻度备用对比",
    "url": "blog/feiv-vs-firefly/index.html",
    "type": "博客"
  },
  {
    "title": "机场所有节点突然全部超时（Timeout）的常见原因与解决方法",
    "url": "blog/fix-all-nodes-timeout/index.html",
    "type": "博客"
  },
  {
    "title": "安卓手机锁屏几分钟后代理就自动断开？系统省电杀后台解决教程",
    "url": "blog/fix-android-background-kill/index.html",
    "type": "博客"
  },
  {
    "title": "浏览器能正常上网，但终端命令行（Git/curl/pip）连不上怎么办？",
    "url": "blog/fix-browser-works-terminal-fails/index.html",
    "type": "博客"
  },
  {
    "title": "白天很快晚上卡成 PPT？晚高峰卡顿的实用缓解技巧",
    "url": "blog/fix-high-ping-at-night/index.html",
    "type": "博客"
  },
  {
    "title": "macOS 切换节点或关闭代理后网页打不开？清理系统 DNS 缓存",
    "url": "blog/fix-macos-dns-cache/index.html",
    "type": "博客"
  },
  {
    "title": "看 Netflix 提示“您似乎正在使用代理或解锁工具”怎么处理？",
    "url": "blog/fix-netflix-proxy-detected/index.html",
    "type": "博客"
  },
  {
    "title": "导入机场订阅失败 / 提示 Network Error 怎么办？5 步排查法",
    "url": "blog/fix-subscription-import-failed/index.html",
    "type": "博客"
  },
  {
    "title": "Windows 退出代理软件后所有网页都打不开了？系统代理残留修复",
    "url": "blog/fix-windows-system-proxy-stuck/index.html",
    "type": "博客"
  },
  {
    "title": "YouTube 网页能打开但视频一直转圈缓冲？排查步骤指南",
    "url": "blog/fix-youtube-buffering/index.html",
    "type": "博客"
  },
  {
    "title": "使用 AI 服务千万别开“自动测速切换（URL-Test）”策略组",
    "url": "blog/fixed-node-for-ai-accounts/index.html",
    "type": "博客"
  },
  {
    "title": "Google Gemini 与 AI Studio 节点地区要求与配置技巧",
    "url": "blog/gemini-region-availability/index.html",
    "type": "博客"
  },
  {
    "title": "客户端规则里的 GEOSITE 与 GEOIP 是如何实现自动分流的？",
    "url": "blog/geosite-geoip-rules-explained/index.html",
    "type": "博客"
  },
  {
    "title": "Max (HBO)、Hulu 等美区流媒体对美国节点的特殊要求",
    "url": "blog/hbo-max-hulu-streaming/index.html",
    "type": "博客"
  },
  {
    "title": "新手如何挑选靠谱机场：避坑与核验清单",
    "url": "blog/how-to-choose-airport/index.html",
    "type": "博客"
  },
  {
    "title": "如何正确解读机场测速与延迟数据",
    "url": "blog/how-to-read-speedtest/index.html",
    "type": "博客"
  },
  {
    "title": "机场老板能看到我浏览的内容吗？HTTPS 端到端加密原理科普",
    "url": "blog/https-encryption-and-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "Hysteria2 协议深度解析：为什么它在高丢包网络下依然飞快",
    "url": "blog/hysteria2-quic-protocol/index.html",
    "type": "博客"
  },
  {
    "title": "支持 Hysteria2 协议的机场有哪些？弱网提速选择",
    "url": "blog/hysteria2-supported-airports/index.html",
    "type": "博客"
  },
  {
    "title": "2026 支持 IPLC / IEPL 专线的机场汇总对比",
    "url": "blog/iepl-airports-comparison/index.html",
    "type": "博客"
  },
  {
    "title": "IPLC 与 IEPL 专线有什么区别？普通用户需要纠结吗",
    "url": "blog/iplc-vs-iepl-difference/index.html",
    "type": "博客"
  },
  {
    "title": "IPv6 节点在机场中有什么用？双栈支持与开启建议",
    "url": "blog/ipv6-airport-nodes-guide/index.html",
    "type": "博客"
  },
  {
    "title": "梯子云 LadderCloud vs 浪网 WaveNet：25-30 元档对比",
    "url": "blog/laddercloud-vs-wavenet/index.html",
    "type": "博客"
  },
  {
    "title": "灵动云 vs 全球云：20 元优化节点机场怎么选",
    "url": "blog/lingdongcloud-vs-quanqiuyun/index.html",
    "type": "博客"
  },
  {
    "title": "机场节点能用来打外服游戏吗？与专业网游加速器的区别",
    "url": "blog/low-latency-gaming-nodes/index.html",
    "type": "博客"
  },
  {
    "title": "机场买月付还是年付好？从风险与折算成本分析",
    "url": "blog/monthly-vs-annual-plans/index.html",
    "type": "博客"
  },
  {
    "title": "暮光网络 vs 跨界：20 元专线入门机场对比分析",
    "url": "blog/muguang-vs-kuajiecloud/index.html",
    "type": "博客"
  },
  {
    "title": "什么是原生 IP（住宅 IP）与机房 IP？对解锁和风控有何影响",
    "url": "blog/native-ip-vs-datacenter-ip/index.html",
    "type": "博客"
  },
  {
    "title": "Netflix 解锁原理：DNS 流媒体解锁与原生 IP 解锁有什么区别",
    "url": "blog/netflix-unlock-dns-vs-native/index.html",
    "type": "博客"
  },
  {
    "title": "小心节点倍率陷阱：1x、2x 与 5x 倍率如何影响你的钱包",
    "url": "blog/node-multiplier-hidden-cost/index.html",
    "type": "博客"
  },
  {
    "title": "为什么强烈建议使用开源代理客户端？如何核对官方下载渠道",
    "url": "blog/open-source-client-verification/index.html",
    "type": "博客"
  },
  {
    "title": "Python / Node.js 调用 OpenAI & Claude API 的本地代理配置",
    "url": "blog/openai-api-terminal-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "延迟（Ping）低就一定快吗？丢包率与抖动才是流畅度关键",
    "url": "blog/packet-loss-vs-ping-latency/index.html",
    "type": "博客"
  },
  {
    "title": "按量计费与包月套餐对比分析",
    "url": "blog/pay-as-you-go-airports/index.html",
    "type": "博客"
  },
  {
    "title": "警惕搜索引擎山寨机场官网：防钓鱼与防盗号指南",
    "url": "blog/phishing-airport-domains/index.html",
    "type": "博客"
  },
  {
    "title": "不同网络环境下如何选择协议：家庭宽带 vs 校园网 vs 移动 5G",
    "url": "blog/protocol-selection-by-network/index.html",
    "type": "博客"
  },
  {
    "title": "在咖啡厅、机场或酒店连接公共 Wi-Fi 时如何保护隐私？",
    "url": "blog/public-wifi-proxy-safety/index.html",
    "type": "博客"
  },
  {
    "title": "远程办公与视频会议选什么机场？Zoom/Teams/Slack 稳定性要点",
    "url": "blog/remote-work-stable-airport/index.html",
    "type": "博客"
  },
  {
    "title": "Shadowsocks (SS) 协议过时了吗？为什么专线机场仍在大量使用",
    "url": "blog/shadowsocks-aead-overview/index.html",
    "type": "博客"
  },
  {
    "title": "什么是 ShadowTLS 与流量混淆（Obfs）技术？",
    "url": "blog/shadowtls-obfs-guide/index.html",
    "type": "博客"
  },
  {
    "title": "sing-box 新一代通用代理核心简介：统一桌面与移动端生态",
    "url": "blog/sing-box-core-advantages/index.html",
    "type": "博客"
  },
  {
    "title": "如何确保微信、淘宝、网银等国内应用不走机场流量？",
    "url": "blog/split-tunneling-domestic-direct/index.html",
    "type": "博客"
  },
  {
    "title": "Spotify 与 YouTube Music 跨区听歌的节点与流量消耗说明",
    "url": "blog/spotify-youtube-music-nodes/index.html",
    "type": "博客"
  },
  {
    "title": "看流媒体总觉得机场流量掉得太快？4 个实用的省流量技巧",
    "url": "blog/streaming-traffic-saving-tips/index.html",
    "type": "博客"
  },
  {
    "title": "学生党与科研查资料怎么选机场？高性价比配置建议",
    "url": "blog/student-budget-airport-tips/index.html",
    "type": "博客"
  },
  {
    "title": "机场订阅链接泄漏有什么后果？5 条订阅安全防护规范",
    "url": "blog/subscription-url-security/index.html",
    "type": "博客"
  },
  {
    "title": "代理协议里的 TCP 与 UDP 有什么区别？游戏和语音通话必看",
    "url": "blog/tcp-vs-udp-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "使用在线“订阅转换”工具安全吗？如何避免泄露订阅地址",
    "url": "blog/third-party-subscription-converter-risk/index.html",
    "type": "博客"
  },
  {
    "title": "TikTok 地区识别机制与节点选择注意事项",
    "url": "blog/tiktok-region-lock-nodes/index.html",
    "type": "博客"
  },
  {
    "title": "什么是 TLS 指纹（uTLS）？为什么客户端版本太旧会连不上",
    "url": "blog/tls-fingerprint-utls/index.html",
    "type": "博客"
  },
  {
    "title": "Trojan 协议原理解析：为什么它能伪装成正常 HTTPS 流量",
    "url": "blog/trojan-tls-camouflage/index.html",
    "type": "博客"
  },
  {
    "title": "TUIC 协议简介：基于 QUIC 的低延迟代理新选择",
    "url": "blog/tuic-protocol-overview/index.html",
    "type": "博客"
  },
  {
    "title": "TUN 模式和系统代理（System Proxy）有什么区别？该开哪一个",
    "url": "blog/tun-mode-vs-system-proxy/index.html",
    "type": "博客"
  },
  {
    "title": "主机联机里的 NAT Type A/B/C 是什么？机场能否做到 FullCone NAT",
    "url": "blog/udp-nat-type-gaming/index.html",
    "type": "博客"
  },
  {
    "title": "10 元以下月付机场怎么选？4 款低价入门方案横向分析",
    "url": "blog/under-10-yuan-airports-guide/index.html",
    "type": "博客"
  },
  {
    "title": "“无限流量机场”是真的不限流吗？FUP 公平使用原则科普",
    "url": "blog/unlimited-traffic-truth/index.html",
    "type": "博客"
  },
  {
    "title": "什么是 VLESS Reality 协议？免域名 TLS 伪装技术简介",
    "url": "blog/vless-reality-explained/index.html",
    "type": "博客"
  },
  {
    "title": "哪些机场支持 VLESS 协议？支持 VLESS 的品牌整理",
    "url": "blog/vless-supported-airports/index.html",
    "type": "博客"
  },
  {
    "title": "VMess 与 VLESS 协议有什么区别？为什么现在更推荐 VLESS",
    "url": "blog/vmess-vs-vless-comparison/index.html",
    "type": "博客"
  },
  {
    "title": "VPN 与机场的区别：原理、协议与选择建议",
    "url": "blog/vpn-vs-airport/index.html",
    "type": "博客"
  },
  {
    "title": "什么是 WebRTC 真实 IP 泄漏？浏览器防泄漏设置指南",
    "url": "blog/webrtc-ip-leak-test/index.html",
    "type": "博客"
  },
  {
    "title": "为什么香港节点延迟最低，却几乎不能用来上 ChatGPT 和 Claude？",
    "url": "blog/why-hong-kong-nodes-fail-ai/index.html",
    "type": "博客"
  },
  {
    "title": "无忧 vs 灵猫：IPLC 专线机场对比与适用人群",
    "url": "blog/wuyou-vs-lingmao/index.html",
    "type": "博客"
  },
  {
    "title": "隐形人 vs 闪跃 FlashLeap：24 元档纯专线机场深度对比",
    "url": "blog/yinxingren-vs-flashleap/index.html",
    "type": "博客"
  },
  {
    "title": "流畅看 YouTube 4K/8K 需要多少带宽和月流量？真实消耗测算",
    "url": "blog/youtube-4k-bandwidth-calc/index.html",
    "type": "博客"
  },
  {
    "title": "IPLC 与 IEPL 专线技术百科",
    "url": "glossary/iplc/index.html",
    "type": "百科"
  },
  {
    "title": "机场节点倍率与流量折算说明",
    "url": "glossary/multiplier/index.html",
    "type": "百科"
  },
  {
    "title": "VPN 节点与机场节点基础百科",
    "url": "glossary/node/index.html",
    "type": "百科"
  },
  {
    "title": "机场订阅链接基础与安全说明",
    "url": "glossary/subscription/index.html",
    "type": "百科"
  },
  {
    "title": "常见代理协议科普：SS、Trojan 与 VLESS",
    "url": "glossary/trojan/index.html",
    "type": "百科"
  },
  {
    "title": "什么是 VPN？基础概念与工作原理解析",
    "url": "glossary/vpn/index.html",
    "type": "百科"
  }
];

  if (window.PYTIZI_AIRPORTS) {
    window.PYTIZI_AIRPORTS.forEach(function (a) {
      SEARCH_INDEX.push({
        title: a.name + " 评测与套餐价格（" + a.billingNote + "）",
        url: "review/" + a.slug + "/index.html",
        type: "品牌评测"
      });
    });
  }

  var searchBtn = document.getElementById("search-open");
  var searchModal = document.getElementById("search-modal");
  var searchClose = document.getElementById("search-close");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");

  function renderSearch(query) {
    if (!searchResults) return;
    var q = (query || "").trim().toLowerCase();
    var matches = SEARCH_INDEX.filter(function (item) {
      return !q || item.title.toLowerCase().indexOf(q) !== -1 || item.type.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 14);

    if (matches.length === 0) {
      searchResults.innerHTML = '<div style="padding:16px;color:#64748b;font-size:0.9rem;">未找到相关内容，请尝试输入“微风”“飞猫”“隐形人”“性价比”或“Windows”。</div>';
      return;
    }

    searchResults.innerHTML = matches.map(function (item) {
      return '<a class="search-item" href="' + root + item.url + '">' +
        '<div class="search-item-title">' + item.title + '</div>' +
        '<div class="search-item-meta">' + item.type + '</div>' +
        '</a>';
    }).join("");
  }

  if (searchBtn && searchModal) {
    searchBtn.addEventListener("click", function () {
      searchModal.classList.add("open");
      renderSearch("");
      if (searchInput) searchInput.focus();
    });
  }
  if (searchClose && searchModal) {
    searchClose.addEventListener("click", function () {
      searchModal.classList.remove("open");
    });
  }
  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) searchModal.classList.remove("open");
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }

  // 3. 横向对比工具（/compare/index.html）
  var compareControls = document.getElementById("compare-controls");
  var compareBody = document.getElementById("compare-table-body");
  var compareHead = document.getElementById("compare-table-head");
  var compareEmpty = document.getElementById("compare-empty");
  var compareWrap = document.getElementById("compare-table-wrap");

  if (compareControls && compareBody && window.PYTIZI_AIRPORTS) {
    var airports = window.PYTIZI_AIRPORTS;
    var selectedIds = ["breezenet", "feimaoyun", "yinxingren"];

    function renderCompare() {
      compareControls.innerHTML = airports.map(function (a) {
        var active = selectedIds.indexOf(a.id) !== -1;
        return '<button type="button" class="compare-chip ' + (active ? "active" : "") + '" data-id="' + a.id + '">' +
          (active ? "✓ " : "+ ") + a.name +
          '</button>';
      }).join("");

      var selected = airports.filter(function (a) {
        return selectedIds.indexOf(a.id) !== -1;
      });

      if (selected.length < 2) {
        if (compareEmpty) compareEmpty.style.display = "block";
        if (compareWrap) compareWrap.style.display = "none";
        return;
      }
      if (compareEmpty) compareEmpty.style.display = "none";
      if (compareWrap) compareWrap.style.display = "block";

      compareHead.innerHTML = "<tr><th>对比维度</th>" + selected.map(function (a) {
        return '<th>' + a.name + ' <br><a href="' + root + 'review/' + a.slug + '/index.html" style="font-size:0.75rem;font-weight:500;">查看评测 →</a></th>';
      }).join("") + "</tr>";

      var rows = [
        { label: "起步价格", fn: function (a) { return a.billingNote || "尚未核实"; } },
        { label: "入门套餐流量", fn: function (a) { return a.plans && a.plans[0] ? a.plans[0].trafficGb + " GB (" + a.plans[0].cycle + ")" : "尚未核实"; } },
        { label: "参考每 GB 成本", fn: function (a) { return a.unitPricePerGbCny ? "约 ¥" + a.unitPricePerGbCny.toFixed(3) + " / GB" : "尚未核实"; } },
        { label: "线路类型", fn: function (a) { return a.lineType || "尚未核实"; } },
        { label: "节点地区", fn: function (a) { return a.regions.join("、"); } },
        { label: "支持协议", fn: function (a) { return a.protocols.join("、"); } },
        { label: "设备限制", fn: function (a) { return a.deviceLimit || "尚未核实"; } },
        { label: "AI 支持", fn: function (a) { return (a.aiSupport || ["尚未核实"]).join("、"); } },
        { label: "流媒体支持", fn: function (a) { return (a.streamingSupport || ["尚未核实"]).join("、"); } },
        { label: "主要优点", fn: function (a) { return a.advantages.join("；"); } },
        { label: "注意事项 / 缺点", fn: function (a) { return a.disadvantages.join("；"); } },
        { label: "官网直达", fn: function (a) { return a.affiliateUrl ? '<a href="' + a.affiliateUrl + '" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网 →</a>' : "尚未核实"; } }
      ];

      compareBody.innerHTML = rows.map(function (row) {
        return "<tr><td><strong>" + row.label + "</strong></td>" + selected.map(function (a) {
          return "<td>" + row.fn(a) + "</td>";
        }).join("") + "</tr>";
      }).join("");
    }

    compareControls.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-id]");
      if (!btn) return;
      var id = btn.getAttribute("data-id");
      var idx = selectedIds.indexOf(id);
      if (idx !== -1) {
        selectedIds.splice(idx, 1);
      } else {
        if (selectedIds.length >= 4) {
          selectedIds.shift();
        }
        selectedIds.push(id);
      }
      renderCompare();
    });

    renderCompare();
  }

  // 4. 首页品牌目录筛选标签
  var filterTabs = document.getElementById("brand-filter-tabs");
  var brandGrid = document.getElementById("brand-directory-grid");
  if (filterTabs && brandGrid) {
    filterTabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var filter = btn.getAttribute("data-filter");
      var tabs = filterTabs.querySelectorAll("[data-filter]");
      for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove("active");
      btn.classList.add("active");

      var tiles = brandGrid.querySelectorAll(".brand-tile");
      for (var j = 0; j < tiles.length; j++) {
        var tags = (tiles[j].getAttribute("data-tags") || "").split(",");
        tiles[j].style.display = (filter === "all" || tags.indexOf(filter) !== -1) ? "flex" : "none";
      }
    });
  }

  // 5. 联络我们弹窗（Gmail & Telegram）
  var contactBtn = document.getElementById("contact-open");
  if (contactBtn) {
    var modal = document.createElement("div");
    modal.className = "search-modal";
    modal.id = "contact-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "联络我们");
    modal.innerHTML =
      '<div class="search-box">' +
        '<div class="search-input-wrap" style="justify-content:space-between;">' +
          '<strong style="font-size:1.05rem;color:#0f172a;">联络我们 · 商务合作与资料勘误</strong>' +
          '<button type="button" class="search-close" id="contact-close">关闭</button>' +
        '</div>' +
        '<div class="contact-modal-body">' +
          '<p class="contact-modal-desc">欢迎通过以下官方渠道联系 PyTizi 编辑团队，进行机场收录申请、套餐价格勘误、广告合作或技术交流。</p>' +
          '<div class="contact-channels">' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-info">' +
                '<strong>Gmail 官方邮箱</strong>' +
                '<span>xintangtang888@gmail.com</span>' +
              '</div>' +
              '<div class="contact-channel-btns">' +
                '<a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送邮件</a>' +
                '<button type="button" class="btn btn-outline btn-sm" id="copy-gmail-btn">复制邮箱</button>' +
              '</div>' +
            '</div>' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-info">' +
                '<strong>Telegram 即时联络</strong>' +
                '<span>@xintangtang</span>' +
              '</div>' +
              '<div class="contact-channel-btns">' +
                '<a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram</a>' +
                '<button type="button" class="btn btn-outline btn-sm" id="copy-tlg-btn">复制账号</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<p style="margin:14px 0 0;font-size:0.8rem;color:#64748b;">工作时间一般 24 小时内回复 · <a href="' + root + 'contact/index.html">查看完整联系方式页面 →</a></p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var closeBtn = document.getElementById("contact-close");
    var copyGmail = document.getElementById("copy-gmail-btn");
    var copyTlg = document.getElementById("copy-tlg-btn");

    contactBtn.addEventListener("click", function () {
      modal.classList.add("open");
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        modal.classList.remove("open");
      });
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });
    if (copyGmail && navigator.clipboard) {
      copyGmail.addEventListener("click", function () {
        navigator.clipboard.writeText("xintangtang888@gmail.com");
        copyGmail.textContent = "已复制 ✓";
        setTimeout(function () { copyGmail.textContent = "复制邮箱"; }, 1800);
      });
    }
    if (copyTlg && navigator.clipboard) {
      copyTlg.addEventListener("click", function () {
        navigator.clipboard.writeText("@xintangtang");
        copyTlg.textContent = "已复制 ✓";
        setTimeout(function () { copyTlg.textContent = "复制账号"; }, 1800);
      });
    }
  }
})();
