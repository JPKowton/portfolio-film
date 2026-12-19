/* 通过 GitHub API 推送文件，绕过 git 代理限制 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

// 从 Git Credential Manager 读取已登录的 GitHub 令牌（无需手动管理 token）
let TOKEN = process.env.GH_TOKEN;
if (!TOKEN) {
  try {
    const out = execFileSync('git', ['credential', 'fill'], {
      input: 'protocol=https\nhost=github.com\n\n',
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore']
    });
    const m = out.match(/^password=(.+)$/m);
    if (m) TOKEN = m[1].trim();
  } catch(e) {}
}
if (!TOKEN) {
  console.error('未找到 GitHub 凭据。请先在终端运行一次 git push 完成登录。');
  process.exit(1);
}
const OWNER = 'JPKowton';
const REPO = 'portfolio-film';
const ROOT = 'F:/WorkTemp/kowton-portfolio-film';
const BRANCH = 'main';
const API = 'https://api.github.com';

function headers() {
  return {
    'User-Agent': 'workbuddy-portfolio-push',
    'Authorization': 'Bearer ' + TOKEN,
    'Accept': 'application/vnd.github+json'
  };
}

async function api(url, opts) {
  const body = opts && opts.body;
  for (let attempt = 0; attempt < 5; attempt++) {
    let r, txt, data;
    try {
      r = await fetch(url, Object.assign({ headers: headers() }, opts));
      txt = await r.text();
    } catch(e) {
      if (attempt === 4) throw new Error(`network ${url} :: ${e.message}`);
      await new Promise(res => setTimeout(res, 1200 * (attempt + 1)));
      continue;
    }
    try { data = JSON.parse(txt); } catch(e) { data = txt; }
    if (r.ok) return data;
    // 代理偶发返回 HTML 错误页（400/502），重试
    const html = typeof data === 'string' && /<html/i.test(data);
    const retryable = html || r.status === 429 || r.status >= 500;
    if (retryable && attempt < 4) {
      console.log(`  retry ${attempt + 1}/4 ${r.status} ${url.split('/').pop()}`);
      await new Promise(res => setTimeout(res, 1500 * (attempt + 1)));
      if (body) opts.body = body;
      continue;
    }
    throw new Error(`${r.status} ${url} :: ${typeof data==='object' ? (data.message||JSON.stringify(data).slice(0,200)) : String(data).slice(0,200)}`);
  }
}

function walk(dir, base, out) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, base, out);
    else out.push({ full, rel: path.relative(base, full).split(path.sep).join('/') });
  }
}

(async () => {
  const files = [];
  walk(ROOT, ROOT, files);
  console.log('files to upload:', files.length);

  // Ensure repo has a branch reference (create initial commit if empty)
  let hasMain = false;
  try {
    await api(`${API}/repos/${OWNER}/${REPO}/branches/${BRANCH}`);
    hasMain = true;
    console.log('branch exists:', BRANCH);
  } catch(e) {
    console.log('branch missing, will create initial commit');
  }

  if (!hasMain) {
    // Contents API can create a file in a brand-new empty repo
    await api(`${API}/repos/${OWNER}/${REPO}/contents/README.md`, {
      method: 'PUT',
      body: JSON.stringify({
        message: 'Initial commit',
        content: Buffer.from(`# ${REPO}\n\nPortfolio site.\n`).toString('base64'),
        branch: BRANCH
      })
    });
    console.log('created initial commit via Contents API');
  }

  // Build tree entries: upload each file as blob, then one tree + one commit
  const treeEntries = [];
  let i = 0;
  for (const f of files) {
    i++;
    const buf = fs.readFileSync(f.full);
    const content = buf.toString('base64');
    const blob = await api(`${API}/repos/${OWNER}/${REPO}/git/blobs`, {
      method: 'POST', body: JSON.stringify({ content, encoding: 'base64' })
    });
    treeEntries.push({ path: f.rel, mode: '100644', type: 'blob', sha: blob.sha });
    if (i % 10 === 0 || i === files.length) console.log(`uploaded blobs ${i}/${files.length}`);
  }

  const baseSha = (await api(`${API}/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`)).object.sha;
  const baseCommit = await api(`${API}/repos/${OWNER}/${REPO}/git/commits/${baseSha}`);

  const newTree = await api(`${API}/repos/${OWNER}/${REPO}/git/trees`, {
    method: 'POST', body: JSON.stringify({ base_tree: baseCommit.tree.sha, tree: treeEntries })
  });
  const newCommit = await api(`${API}/repos/${OWNER}/${REPO}/git/commits`, {
    method: 'POST', body: JSON.stringify({ message: 'Rebuild portfolio v2 with real assets and 14 case studies', tree: newTree.sha, parents: [baseSha] })
  });
  await api(`${API}/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
    method: 'PATCH', body: JSON.stringify({ sha: newCommit.sha, force: false })
  });
  console.log('DONE commit', newCommit.sha.slice(0,7));
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
