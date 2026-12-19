列粤湘 Kowton Lie — 作品集 v2（真实素材 + 深度案例）
======================================================

位置：F:\WorkTemp\kowton-portfolio-film（全部在 F 盘，不占 C 盘）
本地预览：双击 index.html（Chrome / Edge）

【本版变化】
- 全部换成你的真实素材：OSL 30 张、moomoo 17 张、品牌大数据版式 55 张、视频 4 条
  （原图在 J 盘未动；这里是压缩后的 WebP/MP4，共约 14MB）
- 14 个作品全部做了深度案例：点卡片打开，含 挑战 / 角色 / 过程 / 图集 / 视频 / 结果数据 / 收获
- 五语：中 / 繁 / EN / 日 / ES，案例正文也全部翻译
- 五品类：品牌视觉 / 平面广告 / 视频广告 / Web/UI / 3D
- 按 GitHub 找到的 interactive-portfolio 与 claude-design skill 方法论设计：
  30 秒测试、真实素材优先、用数据代替空话、反模板化

【改内容】
- data-v2.js：作品与案例数据
- i18n.js / i18n-extra.js / i18n-v2.js：五语词典
- assets/real/：真实素材（osl / moomoo / graphic / video）

【发布】
已配置 Git：分支 main，remote = https://github.com/JPKowton/portfolio-film.git
改完执行：git add . && git commit -m "更新" && git push
Netlify 连该仓库后，push 即自动部署。

【注意】
- 简历 resume.pdf 是你指定的《列粤湘_8年_视觉设计师.pdf》
- 首屏背景用的是 OSL 银卡图；想换在 app-v2.js 的 initBgs() 里调整
- 邮箱与站酷链接按简历填写，可在 data-v2.js 的 profile 里改
