/* ============================================================
   扩展语言：日语 ja / 西班牙语 es
   在 i18n.js 之后加载，给所有词条补上 ja / es
   ============================================================ */
(function(){
  var I = window.I18N;
  if(!I) return;

  I.langNames.ja = '日'; I.langNames.es = 'ES';

  var ui = {
    skip:{ja:'作品へスキップ',es:'Saltar a los proyectos'},
    navWork:{ja:'作品',es:'Trabajos'},
    navSelected:{ja:'選定',es:'Destacados'},
    heroStatement:{ja:'ブランドの要求を、記憶に残り测定できる映像にする。',es:'Convierto necesidades de marca en trabajo memorable y medible.'},
    factYears:{ja:'年の設計経験',es:'Años de experiencia'},
    factCtr:{ja:'CTR 向上',es:'Mejora de CTR'},
    factTime:{ja:'納期短縮',es:'Reducción de plazos'},
    selectedIndex:{ja:'01 / 選定作品',es:'01 / TRABAJOS DESTACADOS'},
    selectedTitle1:{ja:'5つのプロジェクト、',es:'Cinco proyectos,'},
    selectedTitle2:{ja:'一つのWorking。',es:'Una forma de trabajar.'},
    selectedLead:{ja:'ブランド体系から成長広告まで、各案件は課題から始まり測定可能な結果で終わる。',es:'De sistemas de marca a campañas: cada proyecto parte de un problema y termina en un resultado medible.'},
    viewCase:{ja:'事例を見る',es:'Ver caso' },
    archiveShow:{ja:'全14作品を展開して種類別に見る',es:'Ver los 14 proyectos por tipo' },
    archiveHide:{ja:'全作品を閉じる',es:'Ocultar todos los proyectos' },
    navAbout:{ja:'私について',es:'Sobre mí'},
    navCapability:{ja:'制作スタイル',es:'Enfoque'},
    navContact:{ja:'お問い合わせ',es:'Contacto'},
    heroTopLine:{ja:'列粤湘 Kowton Lie · 海外フィンテックグロースデザイナー',es:'Kowton Lie · Diseñador de Crecimiento Fintech'},
    selectedPortfolio:{ja:'SELECTED PORTFOLIO',es:'PORTAFOLIO SELECCIONADO'},
    heroLine1:{ja:'BRAND',es:'MARCA'},
    heroLine2:{ja:'GROWTH',es:'CRECIMIENTO'},
    heroLine3:{ja:'BEYOND PIXELS',es:'MÁS ALLÁ DE LOS PÍXELES'},
    kicker:{ja:'CREATIVE · BRAND · VISUAL',es:'CREATIVO · MARCA · VISUAL'},
    side1:{ja:'ブランドクリエイティブ',es:'Creatividad de marca'},
    side2:{ja:'ビジュアルストーリー',es:'Narrativa visual'},
    side3:{ja:'グロースデザイン',es:'Diseño de crecimiento'},    heroSub:{ja:'ブランドビジュアルから最終映像まで。',es:'De la identidad visual al fotograma final.'},
    scrollCue:{ja:'スクロール',es:'DESLIZA'},
    backToWork:{ja:'作品に戻る',es:'Volver a trabajos'},
    playVideo:{ja:'動画を再生',es:'Reproducir vídeo'},
    browseWork:{ja:'作品を見る',es:'Ver trabajos'},
    viewResume:{ja:'履歴書を見る',es:'Ver currículum'},
    replay:{ja:'オープニング再生 ↗',es:'Repetir intro ↗'},
    switchBg:{ja:'背景を切り替え',es:'Cambiar fondo'},
    conceptMotion:{ja:'CONCEPT → IMAGE → MOTION',es:'CONCEPTO → IMAGEN → MOVIMIENTO'},
    heroFootCn:{ja:'企画から完成まで。',es:'Del guion al corte final.'},
    workIndex:{ja:'01 / SELECTED WORK',es:'01 / TRABAJOS SELECCIONADOS'},
    workTitle1:{ja:'作品が、',es:'Deja que el trabajo'},
    workTitle2:{ja:'語る。',es:'hable por sí mismo.'},
    workKicker:{ja:'COMMERCIAL & PERSONAL EXPLORATIONS',es:'PROYECTOS COMERCIALES Y PERSONALES'},
    workIntro1:{ja:'ブランドの要求を、記憶に残る映像へ。',es:'Convertir necesidades de marca en imágenes memorables.'},
    workIntro2:{ja:'商用制作から自主探索まで、ここに答えがある。',es:'De la entrega comercial a la exploración propia, aquí están las respuestas.'},
    allWorks:{ja:'すべて',es:'Todo'},
    catBrand:{ja:'ブランドビジュアル',es:'Identidad visual'},
    catPrint:{ja:'印刷広告',es:'Publicidad impresa'},
    catVideo:{ja:'動画広告',es:'Publicidad en vídeo'},
    catWebui:{ja:'Web/UI',es:'Web/UI'},
    cat3d:{ja:'3D',es:'3D'},
    sortBy:{ja:'/ 新しい順 ↓',es:'/ Ordenado por fecha ↓'},
    projects:{ja:'PROJECTS',es:'PROYECTOS'},
    recent:{ja:'RECENT EXPLORATIONS',es:'EXPLORACIONES RECIENTES'},
    earlier:{ja:'EARLIER CHAPTERS',es:'ETAPAS ANTERIORES'},
    workEnd:{ja:'END OF SELECTED WORKS',es:'FIN DE LOS TRABAJOS'},    meetMe:{ja:'レンズの向こうの私 ↗',es:'Conoce a la persona detrás de la cámara ↗'},
    aboutIndex:{ja:'02 / THE PERSON BEHIND THE FRAMES',es:'02 / LA PERSONA DETRÁS DE LAS IMÁGENES'},
    aboutCurrent:{ja:'OSL グループ · 海外フィンテックグロースデザイナー',es:'Grupo OSL · Diseñador de Crecimiento Fintech'},
    viewFullResume:{ja:'履歴書全文を見る ↗',es:'Ver currículum completo ↗'},
    contactMe:{ja:'お問い合わせ ↗',es:'Contáctame ↗'},
    experience:{ja:'EXPERIENCE / 経験',es:'EXPERIENCIA'},
    experienceTitle:{ja:'アイデアは、現場で育つ。',es:'Las ideas crecen en el set.'},
    recognition:{ja:'RECOGNITION / 受賞',es:'RECONOCIMIENTOS'},
    recognitionTitle:{ja:'認められた方法論。',es:'Métodos que se reconocen.'},
    capIndex:{ja:'03 / A WAY OF WORKING',es:'03 / MI FORMA DE TRABAJAR'},
    capTitle1:{ja:'アイデアから、',es:'De una idea'},
    capTitle2:{ja:'最後の一フレームまで。',es:'al último fotograma.'},
    capIntro1:{ja:'創造的な判断、映像表現、商業的な実行。',es:'Juicio creativo, expresión visual y ejecución comercial.'},
    capIntro2:{ja:'具体的な作品の中に、私の仕事の仕方がある。',es:'Mi forma de trabajar, visible en el trabajo.'},
    creativeAbility:{ja:'制作スタイル',es:'Capacidades'},
    seeWork:{ja:'作品で見る ↗',es:'VER EN EL TRABAJO ↗'},
    contactIndex:{ja:'04 / GET IN TOUCH',es:'04 / CONTACTO'},
    contactTitle1:{ja:'次は、',es:'Ahora,'},
    contactTitle2:{ja:'一緒に創ろう。',es:'creemos juntos.'},
    zcool:{ja:'站酷ポートフォリオ ↗',es:'Portafolio ZCOOL ↗'},
    rights:{ja:'© 2026 列粤湘 KOWTON LIE · ALL RIGHTS RESERVED',es:'© 2026 KOWTON LIE · TODOS LOS DERECHOS RESERVADOS'},
    designed:{ja:'DESIGNED WITH INTENT',es:'DISEÑADO CON INTENCIÓN'},
    feat1Title:{ja:'OSL ブランドアイデンティティ',es:'Sistema de Identidad OSL'},
    feat1Desc:{ja:'フル制作から継続的な協業まで',es:'De la producción completa a la colaboración continua'},
    feat2Title:{ja:'富途 moomoo グロースクリエイティブ',es:'Creativos de Crecimiento Futu moomoo'},
    feat2Desc:{ja:'データを再利用できるビジュアルに',es:'Datos convertidos en visuals reutilizables'},
    feat3Title:{ja:'Pollo AI ブランドフィルム',es:'Película de Marca Pollo AI'},
    feat3Desc:{ja:'複雑なアイデアをブランド映像に',es:'Ideas complejas convertidas en imagen de marca'},    aboutBody1:{ja:'8年以上のビジュアルデザイン経験。富途（moomoo）、OSLグループ、Huawei Wallet、Transsion、Tencentなどでフィンテック・デジタルサービス・海外インターネット分野を担当。',es:'Más de 8 años en diseño visual. Futu (moomoo), OSL Group, Huawei Wallet, Transsion y Tencent en fintech, servicios digitales e internet global.'},
    aboutBody2:{ja:'ブランド体系、3Dレンダリング、映像、UIモーションを得意とし、データで反復。Comfy UI、Claude Code、Cursor、Codexを活用し、AI実写映像のワークフローを構築して納期を60%以上短縮。',es:'Sistemas de marca, render 3D, vídeo y motion UI, iterando con datos. Usuario avanzado de Comfy UI, Claude Code, Cursor y Codex; creó un flujo de vídeo con IA que redujo plazos en más de un 60%.'},
    award1:{ja:'協力賞',es:'Premio a la Colaboración'},
    award1Desc:{ja:'計測可能な広告クリエイティブ体系を構築し、Q2のコストを125万ドル削減。',es:'Sistema de creativos medibles; ahorró 1,25 M USD en costes en Q2.'},
    award2:{ja:'チーム業績賞',es:'Premio al Rendimiento del Equipo'},
    award2Desc:{ja:'カナダ市場のグローバル展開でKPIを大幅超過達成。',es:'Impulso global en Canadá; KPI superados con holgura.'},
    cap1:{ja:'ブランドとグロースのビジュアル',es:'Visual de Marca y Crecimiento'},
    cap1Desc:{ja:'ブランド規範から広告素材まで、統一した視覚言語で全チャネルを貫く。',es:'De las normas de marca a los anuncios, un mismo lenguaje visual en todos los canales.'},
    cap2:{ja:'3Dとレンダリング',es:'3D y Renderizado'},
    cap2Desc:{ja:'抽象的な金融の利点を、重みと質感のある3Dビジュアルにする。',es:'Convertir beneficios financieros abstractos en activos 3D tangibles.'},
    cap3:{ja:'映像とモーション',es:'Vídeo y Motion'},
    cap3Desc:{ja:'実写・3D・AIを混在させ、広告用に反復可能な映像素材を提供。',es:'Live action, 3D y AI combinados para vídeos publicitarios iterables.'},
    cap4:{ja:'AIワークフロー',es:'Flujo de Trabajo IA'},
    cap4Desc:{ja:'AIGCを企画から素材出力まで組み込み、納期を60%以上短縮。',es:'AIGC de la ideación a la entrega, reduciendo plazos en más de un 60%.'}
  };

  var projects = {
    '01':{ja:{tag:'ブランドビジュアル',title:'ブランドアイデンティティのアップグレード',desc:'HK Globalの全チャネルのブランドビジュアルとアプリストアCPPを刷新。'},es:{tag:'Identidad visual',title:'Mejora de Identidad de Marca',desc:'Lideró la identidad omnicanal de HK Global y la mejora visual CPP de la App Store.'}},
    '02':{ja:{tag:'グロースクリエイティブ',title:'カナダ ウィンタースポーツシリーズ',desc:'バナーCVR 1.9%→4.2%（+121%）、CTR 4.2倍。'},es:{tag:'Creativo de crecimiento',title:'Serie Deportes de Invierno en Canadá',desc:'CVR de banner 1,9 % → 4,2 % (+121 %); CTR ×4,2.'}},
    '03':{ja:{tag:'3D可視化',title:'3Dデータ可視化テンプレートライブラリ',desc:'フィンテック向け3Dアセットとモーション体系を構築し、大量生産を実現。'},es:{tag:'Visualización 3D',title:'Biblioteca de Visualización 3D',desc:'Sistema de activos 3D y motion de datos para fintech con producción a gran escala.'}},
    '04':{ja:{tag:'UIデザイン',title:'Global HK UIデザイン',desc:'App/WebのUIモーション体系を構築し、Lottieアニメーションを出力。'},es:{tag:'Diseño UI',title:'Diseño UI Global HK',desc:'Sistema de motion UI para App/Web con animaciones Lottie de alta calidad.'}},
    '05':{ja:{tag:'ブランドフィルム',title:'Pollo AI ブランドフィルム',desc:'AIとAEで制作し、複雑なアイデアを公開映像へ。'},es:{tag:'Película de marca',title:'Película de Marca Pollo AI',desc:'Producción asistida por IA en AE que convierte ideas complejas en imágenes de lanzamiento.'}},
    '06':{ja:{tag:'ブランドビジュアル',title:'Beauty Pro ブランドビジュアル',desc:'海外市場向けAppのビジュアルとブランド設計。'},es:{tag:'Identidad visual',title:'Identidad Visual Beauty Pro',desc:'Visuales de app y diseño de marca para mercados internacionales.'}},
    '07':{ja:{tag:'ソーシャルモーション',title:'SNS・運営モーション',desc:'複数チャネルのキャンペーン素材と高転換の方法論。'},es:{tag:'Motion social',title:'Motion Social y Operaciones',desc:'Materiales multicanal y metodología creativa de alta conversión.'}},
    '08':{ja:{tag:'AI映像',title:'Bitunix TradFi コンセプトフィルム',desc:'9:16のAI制作コンテンツでTradFi資産を映像化。'},es:{tag:'Película IA',title:'Película Conceptual Bitunix TradFi',desc:'Contenido vertical 9:16 producido con IA que da movimiento a los activos TradFi.'}},
    '09':{ja:{tag:'AI実写',title:'AI実写映像の量産',desc:'台本から量産・品質管理までの全工程を構築。'},es:{tag:'IA acción real',title:'Vídeo con IA a Escala',desc:'Flujo completo del guion a la producción multiformato y al control de calidad.'}},
    '10':{ja:{tag:'財経ストーリー',title:'Oracle Rise',desc:'映像で人物とビジネス史を見られる物語に。'},es:{tag:'Historia financiera',title:'Oracle Rise',desc:'Storytelling visual que convierte personas e historia empresarial en contenido.'}},
    '11':{ja:{tag:'グロースクリエイティブ',title:'RRSP / TFSA 投資ガイド',desc:'素材企画から転換まで一貫し、主要指標が向上。'},es:{tag:'Creativo de crecimiento',title:'Guía de Inversión RRSP / TFSA',desc:'De la planificación creativa a la conversión; mejoraron todos los indicadores.'}},
    '12':{ja:{tag:'データモーション',title:'空売りデータの可視化',desc:'複雑な金融データを分かりやすい動的映像に。'},es:{tag:'Motion de datos',title:'Visualización de Ventas en Corto',desc:'Datos financieros complejos convertidos en visualizaciones claras.'}},
    '13':{ja:{tag:'グロースクリエイティブ',title:'Want to level up シリーズ',desc:'競合分析とA/Bテストで入金転換を大幅改善。'},es:{tag:'Creativo de crecimiento',title:'Serie Want to Level Up',desc:'Análisis de competencia y tests A/B; conversión de depósitos muy mejorada.'}},
    '14':{ja:{tag:'グロース広告',title:'低手数料グロース広告',desc:'16:9の広告で製品の強みを最も明確な映像で伝える。'},es:{tag:'Publicidad',title:'Publicidad de Bajas Comisiones',desc:'Anuncio 16:9 que explica las fortalezas del producto con claridad visual.'}}
  };

  var extra = {
    timeline:[
      {ja:{role:'OSLグループ · 海外フィンテックグロースデザイナー',desc:'HK Globalの全チャネルブランドを統括。CTR 0.83%→4.6%、CPR $98→$36。'},es:{role:'Grupo OSL · Diseñador de Crecimiento Fintech',desc:'Identidad omnicanal de HK Global; CTR 0,83 % → 4,6 %, CPR 98 → 36 USD.'}},
      {ja:{role:'富途 moomoo · 海外グロースデザイナー',desc:'カナダ・マレーシア市場の広告クリエイティブ全工程を主導。'},es:{role:'Futu moomoo · Diseñador de Crecimiento',desc:'Creatividad publicitaria integral en Canadá y Malasia.'}},
      {ja:{role:'デシン / トランシション · 海外グロースデザイナー',desc:'アフリカ市場の広告映像・モーション全工程を統括。'},es:{role:'Transsion · Diseñador de Crecimiento',desc:'Producción integral de vídeo y motion para el mercado africano.'}},
      {ja:{role:'Huawei Wallet / Tencent NOW · ビジュアルデザイナー',desc:'ブランド運営、発表会素材、ユーザーグロースのデザイン。'},es:{role:'Huawei Wallet / Tencent NOW · Diseñador Visual',desc:'Visuales de marca, materiales de eventos y diseño de crecimiento.'}}
    ],
    awards:[
      {ja:{title:'協力賞',desc:'計測可能な広告クリエイティブ体系を構築し、Q2に125万ドル削減。'},es:{title:'Premio a la Colaboración',desc:'Sistema de creativos medibles; ahorró 1,25 M USD en Q2.'}},
      {ja:{title:'チーム業績賞',desc:'カナダ市場のグローバル展開でKPIを大幅超過。'},es:{title:'Premio al Rendimiento',desc:'Impulso global en Canadá; KPI superados con holgura.'}}
    ]
  };

  Object.keys(ui).forEach(function(k){ if(I.ui[k]){ I.ui[k].ja=ui[k].ja; I.ui[k].es=ui[k].es; } });
  Object.keys(projects).forEach(function(k){ if(I.projects[k]){ I.projects[k].ja=projects[k].ja; I.projects[k].es=projects[k].es; } });
  if(I.extra){
    ['timeline','awards'].forEach(function(g){
      (extra[g]||[]).forEach(function(x,i){ if(I.extra[g] && I.extra[g][i]){ I.extra[g][i].ja=x.ja; I.extra[g][i].es=x.es; } });
    });
  }
})();
