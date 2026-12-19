/* ============================================================
   三语词典：简体 zh / 繁体 tw / 英文 en
   app.js 根据当前语言替换页面所有可见文字
   ============================================================ */
window.I18N = {
  langNames: { zh:'简体', tw:'繁體', en:'EN' },

  ui: {
    skip:            { zh:'跳到精选作品', tw:'跳到精選作品', en:'Skip to selected work' },
    navWork:         { zh:'精选作品', tw:'精選作品', en:'Work' },
    navSelected:     { zh:'精选', tw:'精選', en:'Selected' },
    heroStatement:   { zh:'我把品牌诉求，做成能被记住、也能被衡量的画面。', tw:'我把品牌訴求，做成能被記住、也能被衡量的畫面。', en:'I turn brand needs into work that is remembered and measured.' },
    factYears:       { zh:'年设计经验', tw:'年設計經驗', en:'Years of experience' },
    factCtr:         { zh:'CTR 提升', tw:'CTR 提升', en:'CTR uplift' },
    factTime:        { zh:'交付周期缩短', tw:'交付週期縮短', en:'Delivery time cut' },
    selectedIndex:   { zh:'01 / SELECTED WORK', tw:'01 / 精選作品', en:'01 / SELECTED WORK' },
    selectedTitle1:  { zh:'五个项目，', tw:'五個項目，', en:'Five projects,' },
    selectedTitle2:  { zh:'看懂我的工作。', tw:'看懂我的工作。', en:'One way of working.' },
    selectedLead:    { zh:'从品牌体系到增长投放，每个项目都从一个问题出发，以可衡量的结果收尾。', tw:'從品牌體系到增長投放，每個項目都從一個問題出發，以可衡量的結果收尾。', en:'From brand systems to growth campaigns, each starts with a problem and ends with a measurable result.' },
    viewCase:        { zh:'查看案例', tw:'查看案例', en:'View case' },
    archiveShow:     { zh:'展开全部 14 个作品，按类型浏览', tw:'展開全部 14 個作品，按類型瀏覽', en:'Show all 14 projects, browse by type' },
    archiveHide:     { zh:'收起全部作品', tw:'收起全部作品', en:'Hide all projects' },
    navAbout:        { zh:'关于我', tw:'關於我', en:'About' },
    navCapability:   { zh:'创作能力', tw:'創作能力', en:'Approach' },
    navContact:      { zh:'联系我', tw:'聯絡我', en:'Contact' },
    heroTopLine:     { zh:'列粤湘 · 海外金融科技增长设计师', tw:'列粵湘 · 海外金融科技增長設計師', en:'Kowton Lie · Overseas Fintech Growth Designer' },
    selectedPortfolio:{ zh:'SELECTED PORTFOLIO', tw:'精選作品集', en:'SELECTED PORTFOLIO' },
    heroLine1:       { zh:'BRAND', tw:'品牌', en:'BRAND' },
    heroLine2:       { zh:'GROWTH', tw:'增長', en:'GROWTH' },
    heroLine3:       { zh:'BEYOND PIXELS', tw:'超越像素', en:'BEYOND PIXELS' },
    kicker:          { zh:'CREATIVE · BRAND · VISUAL', tw:'創意 · 品牌 · 視覺', en:'CREATIVE · BRAND · VISUAL' },
    side1:           { zh:'品牌创意', tw:'品牌創意', en:'Brand Creative' },
    side2:           { zh:'视觉叙事', tw:'視覺敘事', en:'Visual Storytelling' },
    side3:           { zh:'增长设计', tw:'增長設計', en:'Growth Design' },    heroSub:         { zh:'从品牌视觉到最终成片。', tw:'從品牌視覺到最終成片。', en:'From brand identity to final frame.' },
    scrollCue:       { zh:'向下浏览', tw:'向下瀏覽', en:'SCROLL DOWN' },
    backToWork:      { zh:'返回作品', tw:'返回作品', en:'Back to work' },
    playVideo:       { zh:'播放影片', tw:'播放影片', en:'Play video' },
    browseWork:      { zh:'浏览精选作品', tw:'瀏覽精選作品', en:'Browse work' },
    viewResume:      { zh:'查看简历', tw:'查看履歷', en:'View résumé' },
    replay:          { zh:'重播开场 ↗', tw:'重播開場 ↗', en:'Replay intro ↗' },
    switchBg:        { zh:'切换背景', tw:'切換背景', en:'Change background' },
    conceptMotion:   { zh:'CONCEPT → IMAGE → MOTION', tw:'概念 → 图像 → 动态', en:'CONCEPT → IMAGE → MOTION' },
    heroFootCn:      { zh:'从创意脚本到最终成片。', tw:'從創意腳本到最終成片。', en:'From script to final cut.' },

    workIndex:       { zh:'01 / SELECTED WORK', tw:'01 / 精選作品', en:'01 / SELECTED WORK' },
    workTitle1:      { zh:'让作品，', tw:'讓作品，', en:'Let the work' },
    workTitle2:      { zh:'先说话。', tw:'先說話。', en:'speak first.' },
    workKicker:      { zh:'COMMERCIAL & PERSONAL EXPLORATIONS', tw:'商業與個人探索', en:'COMMERCIAL & PERSONAL EXPLORATIONS' },
    workIntro1:      { zh:'把品牌诉求，转化为值得被记住的画面。', tw:'把品牌訴求，轉化為值得被記住的畫面。', en:'Turning brand needs into memorable imagery.' },
    workIntro2:      { zh:'从商业交付到自研探索，这里有一批答案。', tw:'從商業交付到自研探索，這裡有一批答案。', en:'From commercial delivery to self-initiated explorations.' },
    allWorks:        { zh:'全部作品', tw:'全部作品', en:'All work' },
    catBrand:        { zh:'品牌视觉', tw:'品牌視覺', en:'Brand Visual' },
    catPrint:        { zh:'平面广告', tw:'平面廣告', en:'Print Ads' },
    catVideo:        { zh:'视频广告', tw:'視頻廣告', en:'Video Ads' },
    catWebui:        { zh:'Web/UI', tw:'Web/UI', en:'Web/UI' },
    cat3d:           { zh:'3D', tw:'3D', en:'3D' },
    sortBy:          { zh:'/ 按时间排序 ↓', tw:'/ 按時間排序 ↓', en:'/ Sorted by time ↓' },
    projects:        { zh:'PROJECTS', tw:'項目', en:'PROJECTS' },
    recent:          { zh:'RECENT EXPLORATIONS', tw:'近期探索', en:'RECENT EXPLORATIONS' },
    earlier:         { zh:'EARLIER CHAPTERS', tw:'早期篇章', en:'EARLIER CHAPTERS' },
    workEnd:         { zh:'END OF SELECTED WORKS', tw:'精選作品結束', en:'END OF SELECTED WORKS' },    meetMe:          { zh:'认识镜头背后的我 ↗', tw:'認識鏡頭背後的我 ↗', en:'Meet the person behind the frame ↗' },

    aboutIndex:      { zh:'02 / THE PERSON BEHIND THE FRAMES', tw:'02 / 鏡頭背後的人', en:'02 / THE PERSON BEHIND THE FRAMES' },
    aboutCurrentLabel:{ zh:'当前职位', tw:'目前職位', en:'Current role' },
    viewFullResume:  { zh:'查看完整简历 ↗', tw:'查看完整履歷 ↗', en:'View full résumé ↗' },
    contactMe:       { zh:'联系我 ↗', tw:'聯絡我 ↗', en:'Contact me ↗' },
    experience:      { zh:'EXPERIENCE / 经历', tw:'EXPERIENCE / 經歷', en:'EXPERIENCE' },
    experienceTitle: { zh:'创意，在现场生长。', tw:'創意，在現場生長。', en:'Ideas grow on set.' },
    recognition:     { zh:'RECOGNITION / 荣誉', tw:'RECOGNITION / 榮譽', en:'RECOGNITION' },
    recognitionTitle:{ zh:'被看见的方法论。', tw:'被看見的方法論。', en:'Methods worth recognizing.' },

    capIndex:        { zh:'03 / A WAY OF WORKING', tw:'03 / 工作方式', en:'03 / A WAY OF WORKING' },
    capTitle1:       { zh:'从想法，', tw:'從想法，', en:'From an idea' },
    capTitle2:       { zh:'到最后一帧。', tw:'到最後一幀。', en:'to the final frame.' },
    capIntro1:       { zh:'创意判断、影像表达与商业执行。', tw:'創意判斷、影像表達與商業執行。', en:'Creative judgment, visual expression, commercial execution.' },
    capIntro2:       { zh:'在具体的作品里，看我的工作方式。', tw:'在具體的作品裡，看我的工作方式。', en:'See how I work, in the work itself.' },
    creativeAbility: { zh:'创作能力', tw:'創作能力', en:'Capabilities' },
    seeWork:         { zh:'SEE IT IN THE WORK ↗', tw:'作品中見 ↗', en:'SEE IT IN THE WORK ↗' },

    contactIndex:    { zh:'04 / GET IN TOUCH', tw:'04 / 聯絡我', en:'04 / GET IN TOUCH' },
    contactTitle1:   { zh:'下一步，', tw:'下一步，', en:'Next,' },
    contactTitle2:   { zh:'一起创造。', tw:'一起創造。', en:'let’s create.' },
    zcool:           { zh:'站酷作品集 ↗', tw:'站酷作品集 ↗', en:'ZCOOL Portfolio ↗' },
    rights:          { zh:'© 2026 列粤湘 KOWTON LIE · ALL RIGHTS RESERVED', tw:'© 2026 列粵湘 KOWTON LIE · 版權所有', en:'© 2026 KOWTON LIE · ALL RIGHTS RESERVED' },
    designed:        { zh:'DESIGNED WITH INTENT', tw:'用心設計', en:'DESIGNED WITH INTENT' },

    /* featured */
    feat1Title:      { zh:'OSL 品牌视觉体系', tw:'OSL 品牌視覺體系', en:'OSL Brand Identity System' },
    feat1Desc:       { zh:'从全案制作，到持续合作', tw:'從全案製作，到持續合作', en:'From full production to ongoing collaboration' },
    feat2Title:      { zh:'富途 moomoo 增长素材', tw:'富途 moomoo 增長素材', en:'Futu moomoo Growth Creatives' },
    feat2Desc:       { zh:'把数据，变成可复用的视觉', tw:'把數據，變成可複用的視覺', en:'Turning data into reusable visuals' },
    feat3Title:      { zh:'Pollo AI 品牌影片', tw:'Pollo AI 品牌影片', en:'Pollo AI Brand Film' },
    feat3Desc:       { zh:'让复杂创意，成为品牌首发影像', tw:'讓複雜創意，成為品牌首發影像', en:'Complex ideas, launched as brand imagery' },

    /* about body */    aboutCurrent:    { zh:'OSL 集团 · 海外金融科技增长设计师', tw:'OSL 集團 · 海外金融科技增長設計師', en:'OSL Group · Overseas Fintech Growth Designer' },
    aboutBody1:      { zh:'8 年+ 视觉设计经验，先后服务富途控股（moomoo）、OSL 集团、华为钱包、德信与腾讯，覆盖金融科技、数字服务与海外互联网行业。', tw:'8 年+ 視覺設計經驗，先後服務富途控股（moomoo）、OSL 集團、華為錢包、德信與騰訊，涵蓋金融科技、數字服務與海外互聯網產業。', en:'8+ years in visual design, with Futu (moomoo), OSL Group, Huawei Wallet, Transsion and Tencent across fintech, digital services and global internet.' },
    aboutBody2:      { zh:'擅长品牌视觉体系搭建、3D 建模渲染与视频制作、UI 动效，并以数据驱动设计迭代。使用 Comfy UI、Claude Code、Cursor、Codex 等 AIGC 工具，主导搭建 AI 真人视频 Workflow，落地周期缩短 60%+。', tw:'擅長品牌視覺體系搭建、3D 建模渲染與視頻製作、UI 動效，並以數據驅動設計迭代。使用 Comfy UI、Claude Code、Cursor、Codex 等 AIGC 工具，主導搭建 AI 真人視頻 Workflow，落地週期縮短 60%+。', en:'Brand systems, 3D rendering, video and UI motion, iterated with data. AIGC tools (Comfy UI, Claude Code, Cursor, Codex); built an AI live-action video workflow cutting delivery time by 60%+.' },

    /* awards */
    award1:          { zh:'协助共赢奖', tw:'協助共贏獎', en:'Collaborative Win Award' },
    award1Desc:      { zh:'搭建可量化智能投放素材体系，Q2 投放成本节省 $125 万美金。', tw:'搭建可量化智慧投放素材體系，Q2 投放成本節省 125 萬美金。', en:'Built a measurable smart-creative system; saved $1.25M media cost in Q2.' },
    award2:          { zh:'团队业绩奖', tw:'團隊業績獎', en:'Team Performance Award' },
    award2Desc:      { zh:'加拿大市场全球化数字营销，KPI 超额达成。', tw:'加拿大市場全球化數位行銷，KPI 超額達成。', en:'Canada global marketing; KPI exceeded.' },

    /* capabilities */
    cap1:            { zh:'品牌与增长视觉', tw:'品牌與增長視覺', en:'Brand & Growth Visual' },
    cap1Desc:        { zh:'从品牌规范到投放素材，用统一的视觉语言贯穿全渠道。', tw:'從品牌規範到投放素材，用統一的視覺語言貫穿全渠道。', en:'From brand guidelines to ad assets, one visual language across every channel.' },
    cap2:            { zh:'3D 与渲染', tw:'3D 與渲染', en:'3D & Rendering' },
    cap2Desc:        { zh:'把抽象的金融利益点，做成有重量、可感知的 3D 视觉资产。', tw:'把抽象的金融利益點，做成有重量、可感知的 3D 視覺資產。', en:'Turning abstract financial benefits into tangible, weighty 3D assets.' },
    cap3:            { zh:'视频与动效', tw:'視頻與動效', en:'Video & Motion' },
    cap3Desc:        { zh:'真人、3D、AI 多形式混合，为投放提供高频可迭代的影片素材。', tw:'真人、3D、AI 多形式混合，為投放提供高頻可迭代的影片素材。', en:'Live action, 3D and AI combined for rapidly iterable ad films.' },
    cap4:            { zh:'AI 工作流', tw:'AI 工作流', en:'AI Workflow' },
    cap4Desc:        { zh:'把 AIGC 嵌入创意发散到素材输出的全流程，落地周期缩短 60%+。', tw:'把 AIGC 嵌入創意發散到素材輸出的全流程，落地週期縮短 60%+。', en:'AIGC across ideation to output, cutting delivery time by 60%+.' }
  },

  /* 履历 / 荣誉按索引翻译 */
  extra: {
    timeline: [
      { zh:{role:'OSL 集团 · 海外金融科技增长设计师',desc:'统筹 HK Global 市场全渠道品牌视觉，CTR 0.83%→4.6%，CPR $98→$36。'},
        tw:{role:'OSL 集團 · 海外金融科技增長設計師',desc:'統籌 HK Global 市場全通路品牌視覺，CTR 0.83%→4.6%，CPR $98→$36。'},
        en:{role:'OSL Group · Overseas Fintech Growth Designer',desc:'Led HK Global omnichannel brand visuals; CTR 0.83%→4.6%, CPR $98→$36.'} },
      { zh:{role:'富途控股 moomoo · 海外增长设计师',desc:'主导加拿大与马来西亚市场多平台广告创意。'},
        tw:{role:'富途控股 moomoo · 海外增長設計師',desc:'主導加拿大與馬來西亞市場多平台廣告創意。'},
        en:{role:'Futu moomoo · Overseas Growth Designer',desc:'Led full-funnel ad creative for Canada and Malaysia.'} },
      { zh:{role:'德信 / 传音 · 海外增长设计师',desc:'统筹非洲市场广告视频动效。'},
        tw:{role:'德信 / 傳音 · 海外增長設計師',desc:'統籌非洲市場廣告視頻動效。'},
        en:{role:'Transsion · Overseas Growth Designer',desc:'Led African-market ad video and motion production.'} },
      { zh:{role:'华为钱包 / 腾讯 NOW · 视觉设计师',desc:'品牌运营视觉、发布会物料与用户增长设计。'},
        tw:{role:'華為錢包 / 騰訊 NOW · 視覺設計師',desc:'品牌營運視覺、發布會物料與用戶增長設計。'},
        en:{role:'Huawei Wallet / Tencent NOW · Visual Designer',desc:'Brand visuals, launch materials and growth design.'} }
    ],
    awards: [
      { zh:{title:'协助共赢奖',desc:'搭建可量化智能投放素材体系，Q2 投放成本节省 $125 万美金。'},
        tw:{title:'協助共贏獎',desc:'搭建可量化智慧投放素材體系，Q2 投放成本節省 125 萬美金。'},
        en:{title:'Collaborative Win Award',desc:'Built measurable smart-creative system; saved $1.25M in Q2.'} },
      { zh:{title:'团队业绩奖',desc:'加拿大市场全球化数字营销，KPI 超额达成。'},
        tw:{title:'團隊業績獎',desc:'加拿大市場全球化數位行銷，KPI 超額達成。'},
        en:{title:'Team Performance Award',desc:'Canada global marketing; KPI exceeded.'} }
    ]
  },

  /* 项目内容按 id 翻译（frame 号） */
  projects: {
    '01': { tw:{ tag:'品牌視覺', title:'品牌視覺體系升級', desc:'統籌 HK Global 全通路品牌視覺，主導應用商店簡介頁（CPP）視覺體系升級。' }, en:{ tag:'Brand Visual', title:'Brand Identity Upgrade', desc:'Led HK Global omnichannel brand identity and the App Store CPP visual system upgrade.' } },
    '02': { tw:{ tag:'增長素材', title:'加拿大冬季運動系列', desc:'商店 Banner 轉換率 1.9% → 4.2%（+121%），點擊率提升 4.2 倍。' }, en:{ tag:'Growth Creative', title:'Canada Winter Sports Series', desc:'Store banner conversion 1.9% → 4.2% (+121%); CTR up 4.2×.' } },
    '03': { tw:{ tag:'3D 可視化', title:'3D 數據可視化模板庫', desc:'搭建金融科技 3D 資產與數據動效體系，實現高品質批量產出。' }, en:{ tag:'3D Viz', title:'3D Data Visualization Library', desc:'Built a fintech 3D asset and data-motion system for high-volume output.' } },
    '04': { tw:{ tag:'介面設計', title:'Global HK 端 UI 設計', desc:'獨立交付 App / Web 端 UI 動效體系，輸出高品質 Lottie 動畫。' }, en:{ tag:'UI Design', title:'Global HK UI Design', desc:'Delivered App/Web UI motion system with high-quality Lottie animations.' } },
    '05': { tw:{ tag:'品牌影片', title:'Pollo AI 品牌影片', desc:'AI 輔助 AE 製作，讓複雜創意成為品牌首發影像。' }, en:{ tag:'Brand Film', title:'Pollo AI Brand Film', desc:'AI-assisted AE production turning complex ideas into launch imagery.' } },
    '06': { tw:{ tag:'品牌視覺', title:'Beauty Pro 品牌視覺', desc:'海外市場 App 視覺與品牌設計，兼顧文化適配與品牌調性。' }, en:{ tag:'Brand Visual', title:'Beauty Pro Brand Visual', desc:'Overseas App visuals balancing cultural fit and brand tone.' } },
    '07': { tw:{ tag:'營運動效', title:'社群與營運動效', desc:'多渠道活動物料與高轉換創意方法論。' }, en:{ tag:'Social Motion', title:'Social & Ops Motion', desc:'Multichannel campaign assets and high-converting creative methodology.' } },
    '08': { tw:{ tag:'AI 影像', title:'Bitunix TradFi 概念片', desc:'9:16 豎屏 AI 生產內容，把 TradFi 資產概念變成動態影像。' }, en:{ tag:'AI Film', title:'Bitunix TradFi Concept Film', desc:'9:16 AI-produced content bringing TradFi assets to motion.' } },
    '09': { tw:{ tag:'AI 真人', title:'AI 真人視頻量產', desc:'打通腳本創意—多風格內容量產—品質把控的完整鏈路。' }, en:{ tag:'AI Live Action', title:'AI Live-Action at Scale', desc:'Full pipeline from script to multi-style production to QA.' } },
    '10': { tw:{ tag:'財經科普', title:'Oracle Rise 財經科普', desc:'用影像講故事，讓人物與商業史成為可觀看的內容。' }, en:{ tag:'Finance Story', title:'Oracle Rise', desc:'Visual storytelling turning people and business history into watchable content.' } },
    '11': { tw:{ tag:'增長素材', title:'RRSP / TFSA 投資指南', desc:'打通前端素材策劃到後端轉化，關鍵指標全面提升。' }, en:{ tag:'Growth Creative', title:'RRSP / TFSA Investing Guide', desc:'End-to-end creative to conversion; all key metrics improved.' } },
    '12': { tw:{ tag:'數據動效', title:'賣空數據可視化動效', desc:'把複雜金融數據，轉化為清晰可讀的動態視覺。' }, en:{ tag:'Data Motion', title:'Short-Sale Data Motion', desc:'Complex financial data made clear through motion.' } },
    '13': { tw:{ tag:'增長素材', title:'Want to level up 系列', desc:'競品素材拆解模型 + A/B 測試策略，提升入金轉化率。' }, en:{ tag:'Growth Creative', title:'Want to Level Up Series', desc:'Competitor teardown + A/B testing; deposit conversion up.' } },
    '14': { tw:{ tag:'增長廣告', title:'低佣金增長廣告', desc:'16:9 增長廣告，用最直接的視覺語言講清產品優勢。' }, en:{ tag:'Growth Ad', title:'Low-Commission Growth Ad', desc:'16:9 growth ad explaining product strengths in the clearest visual language.' } }
  }
};
