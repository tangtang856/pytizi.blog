import fs from 'node:fs';
import path from 'node:path';

const HOST = 'pytizi.blog';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const ROOT = process.cwd();

function getKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const keyPath = path.join(ROOT, '.indexnow-key');
  if (fs.existsSync(keyPath)) return fs.readFileSync(keyPath, 'utf8').trim();
  return '';
}

function parseArgs(argv) {
  const urls = [];
  let verifyOnly = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--url' && argv[i + 1]) {
      urls.push(argv[++i]);
    } else if (argv[i] === '--urls' && argv[i + 1]) {
      urls.push(...argv[++i].split(',').map(s => s.trim()).filter(Boolean));
    } else if (argv[i] === '--file' && argv[i + 1]) {
      const content = fs.readFileSync(argv[++i], 'utf8');
      urls.push(...content.split(/\r?\n/).map(s => s.trim()).filter(Boolean));
    } else if (argv[i] === '--verify') {
      verifyOnly = true;
    }
  }
  return { urls, verifyOnly };
}

async function submitWithRetry(payload, maxRetries = 2) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[IndexNow] Attempt ${attempt + 1} HTTP ${res.status}: ${text || 'OK'}`);
      if (res.ok) {
        console.log('[IndexNow] 提交成功。注意：HTTP 200/202 仅代表 IndexNow 端点已接收通知，不代表 Bing 已完成收录。');
        return true;
      }
      if (res.status < 500 && res.status !== 429) return false;
    } catch (err) {
      console.error(`[IndexNow] Attempt ${attempt + 1} error:`, err.message);
    }
    if (attempt < maxRetries) {
      await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
  return false;
}

async function main() {
  const key = getKey();
  if (!key) {
    console.error('[IndexNow] 未配置 API Key。请设置环境变量 INDEXNOW_KEY 或在项目根目录创建 .indexnow-key。');
    process.exit(1);
  }

  const keyFile = path.join(ROOT, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`[IndexNow] 缺少验证文件 ${key}.txt（需部署在 https://${HOST}/${key}.txt 且内容等于 Key）。`);
    process.exit(1);
  }
  const keyFileContent = fs.readFileSync(keyFile, 'utf8').trim();
  if (keyFileContent !== key) {
    console.error(`[IndexNow] 验证文件 ${key}.txt 内容与 Key 不一致。`);
    process.exit(1);
  }
  console.log(`[IndexNow] Key 文件本地校验通过: ${key}.txt`);

  const { urls, verifyOnly } = parseArgs(process.argv.slice(2));
  if (verifyOnly) return;

  if (urls.length === 0) {
    console.log('[IndexNow] 未指定待提交 URL。请使用 --url <URL> 或 --urls <u1,u2> 或 --file <path> 仅提交新增或更新的页面（禁止无差别全量提交）。');
    return;
  }

  const validUrls = urls.filter(u => u.startsWith(`https://${HOST}/`));
  if (validUrls.length !== urls.length) {
    console.error(`[IndexNow] 发现非正式域名 URL，所有 URL 必须以 https://${HOST}/ 开头。`);
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: validUrls
  };

  const ok = await submitWithRetry(payload);
  if (!ok) process.exit(1);
}

main();
