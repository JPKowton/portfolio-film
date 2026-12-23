/* ============================================================
   作品集 v2 —— 真实素材 + 深度案例面板 + 五语
   ============================================================ */
(function(){
  'use strict';
  var D = window.PORTFOLIO_DATA || {};
  var I = window.I18N || {ui:{},projects:{},extra:{}};
  var $ = function(s,r){ return (r||document).querySelector(s); };
  var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var LANG = localStorage.getItem('pf_lang') || 'tw';
  if(!I.ui[LANG] || LANG==='zh') LANG='tw';
  try{ localStorage.setItem('pf_lang', LANG); }catch(e){}

  function setText(el,v){ if(el && v!=null) el.textContent=v; }
  function ui(key){ var e=I.ui[key]; return e ? (e[LANG]!=null?e[LANG]:(e.zh||'')) : ''; }
  function applyStatic(){
    $$('[data-i18n]').forEach(function(el){ var v=ui(el.dataset.i18n); if(v!=null) el.innerHTML=v.replace(/\n/g,'<br>'); });
    document.documentElement.lang = LANG==='tw'?'zh-Hant':(LANG==='en'?'en':(LANG==='ja'?'ja':(LANG==='es'?'es':'zh-Hant')));
    $$('#langSwitch button').forEach(function(b){ b.classList.toggle('on', b.dataset.lang===LANG); });
  }
  function pt(p, field){
    var tr=I.projects && I.projects[p.frame];
    if(tr && tr[LANG] && tr[LANG][field]!=null) return tr[LANG][field];
    return p[field]||'';
  }
  function catLabel(key){
    var map={all:'allWorks',brand:'catBrand',print:'catPrint',video:'catVideo',webui:'catWebui','3d':'cat3d'};
    return map[key] ? ui(map[key]) : key;
  }
  /* deep case translation: fall back to base (zh) text */
  function caseText(p, field, idx){
    var tr=I.projects && I.projects[p.frame];
    if(tr && tr[LANG]){
      if(field==='challenge'||field==='role'||field==='learnings'||field==='summary') {
        if(tr[LANG][field]!=null) return tr[LANG][field];
      }
      if(field==='process' && tr[LANG].process && tr[LANG].process[idx]!=null) return tr[LANG].process[idx];
      if(field==='results' && tr[LANG].results && tr[LANG].results[idx]){
        var r=tr[LANG].results[idx]; return r;
      }
    }
    if(field==='process') return (p.case.process||[])[idx]||'';
    if(field==='results') return (p.case.results||[])[idx]||null;
    if(field==='summary') return p.summary||'';
    return (p.case&&p.case[field])||'';
  }

  /* ---------- profile ---------- */
  function renderProfile(){
    var p=D.profile||{}, a=D.about||{};
    setText($('#navName'),p.nameCn); setText($('#navRole'),p.roleEn);
    var n=(D.projects||[]).length;
    setText($('#navCount'),n); setText($('#heroCount'),n); setText($('#projTotal'),n+' '+ui('projects'));
    setText($('#heroIdent'),ui('heroTopLine'));
    setText($('#signName'),p.nameEn?p.nameEn.toUpperCase():'');
    setText($('#heroSub'),ui('heroSub'));
    var an=$('#aboutName'); if(an) an.textContent=p.nameCn||'';
    setText($('#aboutEn'),p.nameEn||'');
    setText($('#aboutRole'),p.roleEn);
    setText($('#aboutCurrent'),ui('aboutCurrent'));
    if(p.email){ var ml=$('#mailLink'); ml.href='mailto:'+p.email; ml.textContent=p.email+' ↗'; }
    if(p.zcool) $('#zcoolLink').href=p.zcool;

    var st=$('#aboutStats'); st.innerHTML='';
    (p.stats||[]).forEach(function(s){
      var d=document.createElement('div'); d.className='st';
      d.innerHTML='<b>'+s.num+'</b><span>'+(s[LANG]||s.label)+'</span>'; st.appendChild(d);
    });
    var ab=$('#aboutBody'); ab.innerHTML='';
    [ui('aboutBody1'),ui('aboutBody2')].forEach(function(t){ var q=document.createElement('p'); q.textContent=t; ab.appendChild(q); });

    function fill(id,items,dictKey,keyF,descF){
      var box=$(id); box.innerHTML='';
      (items||[]).forEach(function(t,i){
        var d=document.createElement('div'); d.className='ti';
        var k=t[keyF]||'', ds=t[descF]||'';
        if(I.extra && I.extra[dictKey] && I.extra[dictKey][i] && I.extra[dictKey][i][LANG]){
          var ex=I.extra[dictKey][i][LANG]; k=ex.role||ex.title||k; ds=ex.desc||ds;
        }
        d.innerHTML='<span class="yr">'+t.year+'</span><div><h5>'+k+'</h5><p>'+ds+'</p></div>'; box.appendChild(d);
      });
    }
    fill('#timeline',a.timeline||[],'timeline','role','desc');
    fill('#awards',a.awards||[],'awards','title','desc');

    var cg=$('#capGrid'); cg.innerHTML='';
    var CAP_PROJ=['01','03','10','09'];
    (D.capabilities||[]).forEach(function(c,i){
      var d=document.createElement('div'); d.className='cap cap-text';
      var title=ui('cap'+(i+1))||c.title, desc=ui('cap'+(i+1)+'Desc')||c.desc;
      var proj=(D.projects||[]).filter(function(x){return x.frame===CAP_PROJ[i];})[0];
      d.innerHTML='<div class="top"><span>'+c.no+' / '+c.en+'</span><span class="cap-link">'+(proj?pt(proj,'title'):'')+'</span></div>'+
        '<h3>'+title+'</h3><p>'+desc+'</p>'+
        '<button class="see">'+ui('viewCase')+' <span>↗</span></button>';
      d.querySelector('.see').addEventListener('click',function(){ if(proj) openCase(proj); });
      cg.appendChild(d);
    });

  }

  /* ---------- hero background — 高级品牌图片 + 视频混合轮播 ---------- */
  var heroBg=$('#heroBg'), heroVideo=$('#heroVideo'), bgIdx=0, bgTimer=null;
  // 交替排列：图片与视频穿插，保证每屏都出现高级品牌影像
  var SLIDES=[
    {t:'img', s:'assets/stills/ikea.jpg'},
    {t:'vid', s:'assets/clean/hero-brand-gift.mp4'},
    {t:'img', s:'assets/stills/underarmour.jpg'},
    {t:'vid', s:'assets/clean/hero-brand-money.mp4'},
    {t:'img', s:'assets/clean/film-ikea.webp'},
    {t:'vid', s:'assets/clean/hero-brand-reveal.mp4'},
    {t:'img', s:'assets/clean/film-ua.webp'},
    {t:'img', s:'assets/clean/gift-base.webp'}
  ];
  function showSlide(i){
    if(i<0||i>=SLIDES.length) return;
    var sl=SLIDES[i];
    if(sl.t==='vid'){
      heroVideo.src=sl.s;
      heroVideo.classList.add('on');
      var pr=heroVideo.play(); if(pr&&pr.catch) pr.catch(function(){});
    }else{
      heroVideo.classList.remove('on');
      try{heroVideo.pause();}catch(e){}
      heroBg.style.backgroundImage='url("'+sl.s+'")';
    }
  }
  function schedule(){
    clearInterval(bgTimer);
    bgTimer=setInterval(function(){ if(window.scrollY<200){ bgIdx=(bgIdx+1)%SLIDES.length; showSlide(bgIdx); } },6000);
  }
  function initBgs(){ showSlide(0); schedule(); }
  $('#replayBtn').addEventListener('click',function(){bgIdx=0;showSlide(0);schedule();window.scrollTo({top:0,behavior:'smooth'})});
  $('#bgBtn').addEventListener('click',function(){bgIdx=(bgIdx+1)%SLIDES.length;showSlide(bgIdx);schedule()});

  /* ---------- works grid — grouped into big collections ---------- */
  var activeFilter='all';
  var GROUPS=[
    {key:'brand', n:'01', cats:['brand'],
     label:{zh:'品牌视觉',tw:'品牌視覺',en:'BRAND',ja:'ブランド',es:'MARCA'}},
    {key:'print', n:'02', cats:['print','graphic'],
     label:{zh:'平面广告',tw:'平面廣告',en:'PRINT',ja:'印刷広告',es:'PUBLICIDAD'}},
    {key:'video', n:'03', cats:['video'],
     label:{zh:'视频广告',tw:'視頻廣告',en:'VIDEO ADS',ja:'動画広告',es:'VÍDEO'}},
    {key:'webui', n:'04', cats:['webui'],
     label:{zh:'Web/UI',tw:'Web/UI',en:'Web/UI',ja:'Web/UI',es:'Web/UI'}},
    {key:'3d', n:'05', cats:['3d'],
     label:{zh:'3D',tw:'3D',en:'3D',ja:'3D',es:'3D'}}
  ];
  function grpText(g){ return g.label[LANG]!=null ? g.label[LANG] : g.label.zh; }
  function renderFilters(){
    var fb=$('#filters'); fb.innerHTML='';
    var all={key:'all',label:{zh:'全部',tw:'全部',en:'ALL',ja:'すべて',es:'TODO'}};
    var list=[all].concat(GROUPS);
    list.forEach(function(g){
      var b=document.createElement('button');
      b.textContent = g.label ? (g.label[LANG]||g.label.zh) : catLabel(g.key);
      b.dataset.key=g.key;
      if(g.key===activeFilter) b.classList.add('on');
      b.addEventListener('click',function(){
        activeFilter=g.key;
        fb.querySelectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.add('on');
        applyFilter();
      });
      fb.appendChild(b);
    });
  }
  /* ---------- selected works — 5 projects, each with a measurable outcome ---------- */
  var SELECTED=['01','03','10','09','11'];
  function renderSelected(){
    var box=$('#selectedList'); if(!box) return; box.innerHTML='';
    SELECTED.forEach(function(frame,idx){
      var p=(D.projects||[]).filter(function(x){return x.frame===frame;})[0];
      if(!p) return;
      var results=(p.case&&p.case.results)||[];
      var metrics=results.slice(0,2).map(function(r,i){
        var tr=caseText(p,'results',i)||r;
        return '<div class="sel-metric"><b>'+(tr.value||'')+'</b><span>'+(tr.metric||'')+'</span></div>';
      }).join('');
      var row=document.createElement('article'); row.className='sel-row';
      row.innerHTML=
        '<div class="sel-visual"><img src="'+p.cover+'" alt="'+pt(p,'title')+'" loading="lazy"><span class="sel-no">'+('0'+(idx+1))+'</span></div>'+
        '<div class="sel-copy"><div class="sel-meta"><span>'+pt(p,'tag')+'</span><span>'+p.client+'</span></div>'+
        '<h3>'+pt(p,'title')+'</h3><p class="sel-sum">'+caseText(p,'summary')+'</p>'+
        '<div class="sel-results">'+metrics+'</div>'+
        '<button class="sel-open">'+ui('viewCase')+' <span>↗</span></button></div>';
      row.querySelector('.sel-open').addEventListener('click',function(){ openCase(p); });
      row.querySelector('.sel-visual').addEventListener('click',function(){ openCase(p); });
      box.appendChild(row);
    });
  }

  /* 视频作品在网格里直接播放视频（竖屏合集 = 4 条视频） */
  /* 每个视频单元用「视频自身的真实帧」做海报（不是别的静态广告图），保证未播放时显示的也是视频画面 */
  var VIDEO_SETS={
    '06':[{src:'assets/real/video/moo-tfsa-live.mp4', poster:'assets/real/video/moo-tfsa-live.jpg'}],
    '08':[{src:'assets/real/video/moo-s100.mp4',     poster:'assets/real/video/moo-s100.jpg'}],
    '09':[{src:'assets/real/video/moo-gemini.mp4',   poster:'assets/real/video/moo-gemini.jpg'}],
    '10':[{src:'assets/real/video/moo-smartcash.mp4',poster:'assets/real/video/moo-smartcash.jpg'}]
  };
  var gridObserver=null;
  function watchGridVideos(){
    if(!('IntersectionObserver' in window)){
      $$('.cat-video-cell video').forEach(function(v){ var p=v.play(); if(p&&p.catch)p.catch(function(){}); });
      return;
    }
    if(gridObserver) gridObserver.disconnect();
    gridObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        var v=e.target;
        if(e.isIntersecting){ var p=v.play(); if(p&&p.catch)p.catch(function(){}); }
        else { try{v.pause();}catch(err){} }
      });
    },{rootMargin:'120px'});
    $$('.cat-video-cell video').forEach(function(v){ gridObserver.observe(v); });
  }
  /* 全部作品平铺：所有作品的图片/视频铺成一面连续墙，分类按钮直接过滤 */
  function catToGroup(cat){
    for(var i=0;i<GROUPS.length;i++){ if(GROUPS[i].cats.indexOf(cat)>=0) return GROUPS[i].key; }
    return cat||'';
  }
  function addCell(wall, html, gk, p, isVideo){
    var cell=document.createElement('figure');
    cell.className='cat-cell'+(isVideo?' cat-video-cell':'');
    cell.dataset.group=gk;
    cell.tabIndex=0;
    cell.setAttribute('role','button');
    cell.setAttribute('aria-label', pt(p,'title'));
    cell.innerHTML=html;
    cell.addEventListener('click',function(){ openCase(p); });
    cell.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openCase(p); }
    });
    wall.appendChild(cell);
  }
  function renderProjects(){
    var wall=$('#projectsGrid'); wall.innerHTML='';
    (D.projects||[]).forEach(function(p){
      var gk=catToGroup(p.cat);
      var rawVids=VIDEO_SETS[p.frame]||(p.video?[p.video]:[]);
      var posters=(p.images||[]).filter(function(im){ return im.indexOf('assets/real/video/')>=0 && /\.jpg$/.test(im); });
      var vids=rawVids.map(function(v,vi){
        if(typeof v==='string') return {src:v, poster:posters[vi]||v.replace(/\.mp4$/,'.jpg')};
        return v;
      });
      vids.forEach(function(v){
        var poster=v.poster||(p.images&&p.images[0])||p.cover||'';
        addCell(wall,'<video src="'+v.src+'" muted loop playsinline preload="metadata" poster="'+poster+'"></video>'+
          '<span class="video-badge">▶ VIDEO</span><figcaption>'+pt(p,'title')+'</figcaption>',gk,p,true);
      });
      var imgs=vids.length ? [] : (p.images||[]).filter(function(im){ return !(im.indexOf('assets/real/video/')>=0 && /\.jpg$/.test(im)); });
      if(!imgs.length && !vids.length) imgs=[p.cover];
      imgs.forEach(function(im){
        addCell(wall,'<img src="'+im+'" alt="'+pt(p,'title')+'" loading="lazy"><figcaption>'+pt(p,'title')+'</figcaption>',gk,p,false);
      });
    });
    watchGridVideos();
    applyFilter();
  }
  function applyFilter(){
    var isAll=activeFilter==='all', shown=0;
    $$('.cat-cell').forEach(function(c){
      var hide=!isAll && c.dataset.group!==activeFilter;
      c.classList.toggle('hidden',hide);
      if(!hide) shown++;
    });
    var note=$('#wallEmpty');
    if(!note){ note=document.createElement('div'); note.id='wallEmpty'; note.className='cat-empty'; $('#projectsGrid').appendChild(note); }
    var emptyMap={zh:'暂无作品',tw:'暫無作品',en:'NO WORKS YET',ja:'作品は準備中',es:'SIN TRABAJOS'};
    if(!shown){ note.textContent=emptyMap[LANG]||emptyMap.zh; note.style.display=''; }
    else note.style.display='none';
  }

  /* ---------- case panel ---------- */
  var panel=$('#casePanel'), caseScroll=$('#caseScroll');
  function openCase(p){
    $('#caseTopTitle').textContent = pt(p,'title');
    var h='';
    h+='<div class="case-hero"><img src="'+p.cover+'" alt="'+p.title+'"></div>';
    h+='<div class="case-body"><div class="case-meta"><span class="badge">'+pt(p,'tag')+'</span><span>'+p.client+'</span>'+
       '<span>'+p.en+'</span></div><h2>'+pt(p,'title')+'</h2><p class="case-summary">'+caseText(p,'summary')+'</p>';
    h+='<div class="case-section"><h4>'+ui('caseChallenge')+'</h4><p>'+caseText(p,'challenge')+'</p></div>';
    h+='<div class="case-section"><h4>'+ui('caseRole')+'</h4><p>'+caseText(p,'role')+'</p></div>';
    h+='<div class="case-section"><h4>'+ui('caseProcess')+'</h4><ol class="case-process">';
    (p.case.process||[]).forEach(function(_,i){ h+='<li>'+caseText(p,'process',i)+'</li>'; });
    h+='</ol></div>';
    h+='<div class="case-gallery">';
    (p.images||[]).forEach(function(im){ h+='<img src="'+im+'" alt="'+p.title+'" loading="lazy">'; });
    h+='</div>';
    if(p.video){ h+='<div class="case-video"><button class="case-play" data-video="'+p.video+'">▶ '+ui('playVideo')+'</button></div>'; }
    h+='<div class="case-section"><h4>'+ui('caseResults')+'</h4><div class="case-results">';
    (p.case.results||[]).forEach(function(_,i){
      var r=caseText(p,'results',i)||{};
      h+='<div class="res"><div class="res-m">'+(r.metric||'')+'</div><div class="res-v">'+(r.value||'')+'</div><div class="res-n">'+(r.note||'')+'</div></div>';
    });
    h+='</div></div>';
    var learn=caseText(p,'learnings');
    if(learn){ h+='<div class="case-section"><h4>'+ui('caseLearnings')+'</h4><p>'+learn+'</p></div>'; }
    h+='</div>';
    caseScroll.innerHTML=h;
    caseScroll.scrollTop=0;
    panel.classList.add('open'); document.body.style.overflow='hidden';
    $$('.case-play',caseScroll).forEach(function(b){
      b.addEventListener('click',function(){ openVideo(b.dataset.video,p.title,p.client); });
    });
  }
  function closeCase(){ panel.classList.remove('open'); document.body.style.overflow=''; }
  $('#caseBack').addEventListener('click',closeCase);
  $('#caseClose').addEventListener('click',closeCase);

  /* ---------- video / lightbox ---------- */
  var modal=$('#modal'), video=$('#modalVideo');
  function openVideo(src,title,meta){
    video.src=src; $('#modalTitle').textContent=title; $('#modalMeta').textContent=meta||'';
    modal.classList.add('open'); document.body.style.overflow='hidden'; video.play().catch(function(){});
  }
  function closeModal(){ video.pause(); video.removeAttribute('src'); video.load(); modal.classList.remove('open'); document.body.style.overflow=''; }
  $('#modalClose').addEventListener('click',closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click',closeModal);
  var lb=$('#lightbox'), lbImg=$('#lbImg');
  function lightbox(src){ lbImg.src=src; lb.classList.add('open'); }
  $('#lbClose').addEventListener('click',function(){lb.classList.remove('open')});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('open')});
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeModal(); lb.classList.remove('open'); closeCase(); } });

  /* ---------- language ---------- */
  $$('#langSwitch button').forEach(function(b){
    b.addEventListener('click',function(){ LANG=b.dataset.lang; localStorage.setItem('pf_lang',LANG); renderAll(); });
  });

  function renderAll(){
    applyStatic(); renderProfile(); initBgs(); renderFilters(); renderProjects();
  }
  renderAll();

  var nav=$('#nav');
  var toolbar=$('.work-toolbar');
  function syncNavH(){ document.documentElement.style.setProperty('--nav-h', nav.getBoundingClientRect().height+'px'); }
  syncNavH(); window.addEventListener('resize', syncNavH, {passive:true});
  window.addEventListener('scroll',function(){
    nav.classList.toggle('scrolled',window.scrollY>40);
    if(toolbar){
      var navH=nav.getBoundingClientRect().height;
      toolbar.classList.toggle('stuck', toolbar.getBoundingClientRect().top<=navH+1);
    }
  },{passive:true});
})();
