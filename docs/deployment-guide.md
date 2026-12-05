# GitHub 与 Cloudflare Pages 部署指南

## 1. 本地预览（file:// 协议与静态服务器）
- **直接双击预览**：在文件管理器中直接双击项目根目录的 `index.html`，所有 CSS、JS 与站内链接均使用标准相对路径，可离线正常加载与跳转。
- **构建产物**：运行 `npm run build` 会自动更新 `sitemap.xml` 与 `sitemap-index.xml`，并将完整纯静态站点输出至 `dist/` 目录。

## 2. GitHub 仓库配置与推送
本项目目标远程仓库：`https://github.com/tangtang856/pytizi.blog`

```bash
git init
git branch -M main
git remote add origin https://github.com/tangtang856/pytizi.blog.git
git add .
git commit -m "feat: initial PyTizi.blog pure HTML/CSS site with Bing SEO"
git push -u origin main
```

## 3. Cloudflare Pages 部署配置
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库 `tangtang856/pytizi.blog`，生产分支选择 `main`。
3. 构建设置：
   - **Framework preset**: `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 部署完成后，在 **Custom domains** 中绑定正式域名 `pytizi.blog`（以及按需配置 `www.pytizi.blog` 301 重定向至主域名）。
5. 建议在 Cloudflare 开启 **Always Use HTTPS** 与 **Auto Minify**（可选）。
