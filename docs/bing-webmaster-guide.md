# Bing Webmaster Tools 与 IndexNow 操作指南

本指南适用于正式域名：`https://pytizi.blog`。以下操作涉及人工登录 Bing Webmaster Tools 后台与 DNS/文件验证，需由站点管理员手动完成。

## 1. 网站验证（Site Verification）
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 选择“手动添加站点”，输入 `https://pytizi.blog`。
3. 推荐使用 **DNS TXT 记录验证**（在 Cloudflare DNS 中添加 Bing 提供的 TXT 记录）或 **BingSiteAuth.xml 文件验证**（放入项目根目录并重新部署）。

## 2. Sitemap 提交
1. 验证通过后，进入左侧菜单 **Sitemaps（站点地图）**。
2. 点击 **Submit sitemap**，提交：`https://pytizi.blog/sitemap-index.xml`。
3. 等待抓取状态变为 Success，定期检查已发现 URL 数量是否与本地生成一致。

## 3. IndexNow 配置与验证
1. 在 Bing Webmaster Tools 后台生成或自定义一个 16–64 位十六进制 API Key。
2. 在项目根目录创建 `<你的Key>.txt`，文件内容仅写入该 Key，同时将其写入环境变量 `INDEXNOW_KEY`（或 `.indexnow-key`，注意不要泄露敏感密钥到公共环境，Key 文件本身需公开可访问于 `https://pytizi.blog/<你的Key>.txt`）。
3. 执行 `npm run build` 将 Key 文件同步到 `dist/` 并部署上线。
4. 先运行校验命令确认 Key 文件就绪：
   ```bash
   node scripts/indexnow.mjs --verify
   ```
5. 当**新增或更新特定页面**上线后，仅提交变更 URL：
   ```bash
   npm run indexnow -- --url https://pytizi.blog/ranking/value/
   ```
   > 注意：禁止每次构建无差别提交全站 URL；HTTP 200/202 仅代表 IndexNow 接收通知，不代表 Bing 已保证收录。

## 4. URL Inspection（网址检查）
- 对首页 `https://pytizi.blog/`、核心榜单与新发布评测，可在 Bing 后台使用 **URL Inspection** 检查抓取状态、Canonical 识别与结构化数据解析。

## 5. Search Performance、Index Coverage 与 Crawl Issues
- **Search Performance**：每周查看主攻关键词（`机场推荐`、`性价比机场`、`机场节点`、`梯子推荐`、`vpn推荐`）的展示量与点击率。
- **Index Coverage**：排查是否存在 `Excluded` 或 `404` 异常。
- **Crawl Issues**：确认 `robots.txt` 未误拦截 `css/` 与 `js/` 资源，确保无服务器 5xx 错误。
