# Kowton Lie — Visual & Growth Designer Portfolio

个人作品集静态网站。五语（中 / 繁 / EN / 日 / ES），14 个深度案例，无构建步骤，纯 HTML/CSS/JS。基于真实素材：OSL、moomoo 3D 广告图 + 品牌大数据版式页 + 增长视频。

## 本地预览

双击 `index.html`，或在本目录运行静态服务器：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 内容结构

- Hero：五语身份 + 真实作品轮播背景
- Works：14 个作品，五品类筛选（品牌视觉 / 平面广告 / 视频广告 / Web/UI / 3D）
- Case study：点任意作品卡片，打开全屏案例面板（挑战 → 角色 → 过程 → 图集 → 视频 → 结果数据 → 收获）
- About：履历时间线 + 荣誉 + 数据成果
- Approach：4 项创作能力
- Contact：邮件 + 站酷

## 更新内容

- `data-v2.js`：作品、案例、文案数据
- `i18n.js` / `i18n-extra.js` / `i18n-v2.js`：五语词典（i18n-v2 是 14 个案例的翻译）
- `assets/real/`：真实素材（osl / moomoo / graphic / video，均已压缩为 WebP / 轻量 MP4）

改完提交并 push，Netlify 自动部署：

```bash
git add . && git commit -m "更新作品集" && git push
```

## 部署

Netlify 通过本仓库自动部署（见 `netlify.toml`）：push 到 `main` 即上线。

## 文件

- `index.html` — 结构
- `styles.css` — 样式
- `app-v2.js` — 渲染与交互
- `data-v2.js` — 数据
- `i18n*.js` — 五语词典
- `resume.pdf` — 简历
- `assets/real/` — 真实素材
- `netlify.toml` — Netlify 配置
