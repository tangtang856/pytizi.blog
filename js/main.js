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
    { title: "首页：2026 中文机场推荐与 VPN 节点选购指南", url: "index.html", type: "首页" },
    { title: "性价比机场排行榜（每 GB 成本自动折算）", url: "ranking/value/index.html", type: "排行榜" },
    { title: "机场综合排行榜（公开维度评分）", url: "ranking/overall/index.html", type: "排行榜" },
    { title: "低预算机场排行榜", url: "ranking/budget/index.html", type: "排行榜" },
    { title: "稳定性机场排行榜", url: "ranking/stable/index.html", type: "排行榜" },
    { title: "机场横向对比工具（2-4家对比）", url: "compare/index.html", type: "对比工具" },
    { title: "低预算机场推荐专题", url: "recommend/budget/index.html", type: "推荐专题" },
    { title: "高端专线机场推荐专题", url: "recommend/premium/index.html", type: "推荐专题" },
    { title: "新手入门机场推荐专题", url: "recommend/beginner/index.html", type: "推荐专题" },
    { title: "稳定优先机场推荐专题", url: "recommend/stable/index.html", type: "推荐专题" },
    { title: "AI 服务专用机场推荐（ChatGPT / Claude）", url: "recommend/ai/index.html", type: "推荐专题" },
    { title: "流媒体解锁机场推荐（Netflix / YouTube）", url: "recommend/streaming/index.html", type: "推荐专题" },
    { title: "Just My Socks 品牌资料与独立评测", url: "review/justmysocks/index.html", type: "评测" },
    { title: "魔戒机场 (Mojie) 品牌资料与独立评测", url: "review/mojie/index.html", type: "评测" },
    { title: "FlowerCloud (花云) 品牌资料与独立评测", url: "review/flowercloud/index.html", type: "评测" },
    { title: "TAG 机场品牌资料与独立评测", url: "review/tagcloud/index.html", type: "评测" },
    { title: "AmyTelecom 品牌资料与独立评测", url: "review/amytelecom/index.html", type: "评测" },
    { title: "Windows 客户端使用教程（Clash Verge Rev / v2rayN）", url: "guides/windows/index.html", type: "教程" },
    { title: "Android 安卓客户端使用教程", url: "guides/android/index.html", type: "教程" },
    { title: "iOS 苹果手机小火箭 / Stash 教程", url: "guides/ios/index.html", type: "教程" },
    { title: "macOS 苹果电脑客户端使用教程", url: "guides/macos/index.html", type: "教程" },
    { title: "机场节点是什么意思？IPLC、IEPL 与中转区别", url: "blog/airport-nodes-guide/index.html", type: "博客" },
    { title: "VPN 与机场有什么区别？协议与适用场景对比", url: "blog/vpn-vs-airport/index.html", type: "博客" },
    { title: "新手如何挑选靠谱机场：避坑与核验清单", url: "blog/how-to-choose-airport/index.html", type: "博客" },
    { title: "如何正确解读机场测速图与延迟数据", url: "blog/how-to-read-speedtest/index.html", type: "博客" },
    { title: "不限时按量计费机场适合谁？成本对比分析", url: "blog/pay-as-you-go-airports/index.html", type: "博客" },
    { title: "什么是 VPN？工作原理与常见协议基础", url: "glossary/vpn/index.html", type: "百科" },
    { title: "什么是 VPN 节点与机场节点？", url: "glossary/node/index.html", type: "百科" },
    { title: "机场节点倍率与流量折算说明", url: "glossary/multiplier/index.html", type: "百科" },
    { title: "什么是 IPLC 与 IEPL 专线？", url: "glossary/iplc/index.html", type: "百科" },
    { title: "什么是 Trojan、VLESS 与 Shadowsocks 协议？", url: "glossary/trojan/index.html", type: "百科" },
    { title: "什么是机场订阅链接？安全使用注意事项", url: "glossary/subscription/index.html", type: "百科" }
  ];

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
    }).slice(0, 12);

    if (matches.length === 0) {
      searchResults.innerHTML = '<div style="padding:16px;color:#64748b;font-size:0.9rem;">未找到相关内容，请尝试输入“机场”“节点”“教程”或品牌名称。</div>';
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
    var selectedIds = ["justmysocks", "mojie", "flowercloud"];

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
        { label: "数据核验状态", fn: function (a) { return (a.testStatus === "official-data" ? "公开资料整理" : "尚未核实") + "（" + (a.lastVerified || "尚未核实") + "）"; } }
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
})();
