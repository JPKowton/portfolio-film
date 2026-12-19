/* ============================================================
   作品集 v2 —— 真实素材 + 深度案例面板 + 五语
   ============================================================ */
(function(){
  'use strict';
  var D = window.PORTFOLIO_DATA || {};
  var I = window.I18N || {ui:{},projects:{},extra:{}};
  var $ = function(s,r){ return (r||document).querySelector(s); };
  var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var LANG = localStorage.getItem('pf_lang') || 'zh';
  if(!I.ui[LANG]) LANG='zh';

  function setText(el,v){ if(el && v!=null) el.textContent=v; }
  function ui(key){ var e=I.ui[key]; return e ? (e[LANG]!=null?e[LANG]:(e.zh||'')) : ''; }
  function applyStatic(){
    $$('[data-i18n]').forEach(function(el){ var v=ui(el.dataset.i18n); if(v) el.innerHTML=v.replace(/\n/g,'<br>'); });
    document.documentElement.lang = LANG==='zh'?'zh-CN':(LANG==='tw'?'zh-TW':(LANG==='ja'?'ja':'es'));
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
      d.innerHTML='<div class="top"><span>'+c.no+' / '+c.en+'</span><span>'+ui('creativeAbility')+'</span></div>'+
        '<h3>'+title+'</h3><p>'+desc+'</p>'+
        '<button class="see">'+ui('seeWork')+' <span>↗</span></button>';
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
  var VIDEO_SETS={
    '06':['assets/real/video/moo-tfsa-live.mp4'],
    '08':['assets/real/video/moo-s100.mp4'],
    '09':['assets/real/video/moo-gemini.mp4'],
    '10':['assets/real/video/moo-smartcash.mp4'],
    '14':['assets/real/video/moo-tfsa-live.mp4','assets/real/video/moo-smartcash.mp4','assets/real/video/moo-s100.mp4','assets/real/video/moo-gemini.mp4']
  };
  var gridObserver=null;
  function watchGridVideos(){
    if(gridObserver) return;
    if(!('IntersectionObserver' in window)){
      $$('.cat-video-cell video').forEach(function(v){ var p=v.play(); if(p&&p.catch)p.catch(function(){}); });
      return;
    }
    gridObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        var v=e.target;
        if(e.isIntersecting){ var p=v.play(); if(p&&p.catch)p.catch(function(){}); }
        else { try{v.pause();}catch(err){} }
      });
    },{rootMargin:'120px'});
    $$('.cat-video-cell video').forEach(function(v){ gridObserver.observe(v); });
  }
  function renderProjects(){
    var grid=$('#projectsGrid'); grid.innerHTML='';
    GROUPS.forEach(function(g){
      var members=(D.projects||[]).filter(function(p){ return g.cats.indexOf(p.cat)>=0; });
      var block=document.createElement('section');
      block.className='cat-block'; block.dataset.group=g.key;
      var head=document.createElement('div'); head.className='cat-block-head';
      head.innerHTML='<span class="cat-no">'+g.n+' / 0'+GROUPS.length+'</span><h3>'+grpText(g)+'</h3><span class="cat-count">'+members.length+' '+(LANG==='zh'||LANG==='tw'?'件':'WORKS')+'</span>';
      var wall=document.createElement('div'); wall.className='cat-wall';
      if(!members.length){
        wall.className='cat-wall cat-empty';
        var emptyMap={zh:'暂无作品',tw:'暫無作品',en:'NO WORKS YET',ja:'作品は準備中',es:'SIN TRABAJOS'};
        wall.textContent=emptyMap[LANG]||emptyMap.zh;
        block.appendChild(head); block.appendChild(wall);
        grid.appendChild(block);
        return;
      }
      members.forEach(function(p){
        var vids=VIDEO_SETS[p.frame]||(p.video?[p.video]:[]);
        var posters=(p.images||[]).filter(function(im){ return im.indexOf('assets/real/video/')>=0 && /\.jpg$/.test(im); });
        vids.forEach(function(vp,vi){
          var cell=document.createElement('figure'); cell.className='cat-cell cat-video-cell';
          var poster=posters[vi]||(p.images&&p.images[0])||p.cover||'';
          cell.innerHTML='<video src="'+vp+'" muted loop playsinline preload="metadata" poster="'+poster+'"></video>'+
            '<span class="video-badge">▶ VIDEO</span><figcaption>'+pt(p,'title')+'</figcaption>';
          cell.addEventListener('click',function(){ openCase(p); });
          wall.appendChild(cell);
        });
        // 有视频的作品只展示视频，不再铺静态图（避免把 AI 生成图误当成视频展示）
        var imgs=vids.length ? [] : (p.images||[]).filter(function(im){ return !(im.indexOf('assets/real/video/')>=0 && /\.jpg$/.test(im)); });
        if(!imgs.length && !vids.length) imgs=[p.cover];
        imgs.forEach(function(im){
          var cell=document.createElement('figure'); cell.className='cat-cell';
          cell.innerHTML='<img src="'+im+'" alt="'+pt(p,'title')+'" loading="lazy"><figcaption>'+pt(p,'title')+'</figcaption>';
          cell.addEventListener('click',function(){ openCase(p); });
          wall.appendChild(cell);
        });
      });
      block.appendChild(head); block.appendChild(wall);
      grid.appendChild(block);
    });
    watchGridVideos();
    applyFilter();
  }
  function applyFilter(){
    $$('.cat-block').forEach(function(b){ b.classList.toggle('hidden', activeFilter!=='all' && b.dataset.group!==activeFilter); });
  }

  /* ---------- case panel ---------- */
  var panel=$('#casePanel'), caseScroll=$('#caseScroll');
  function openCase(p){
    $('#caseTopTitle').textContent = pt(p,'title');
    var h='';
    h+='<div class="case-hero"><img src="'+p.cover+'" alt="'+p.title+'"></div>';
    h+='<div class="case-body"><div class="case-meta"><span class="badge">'+pt(p,'tag')+'</span><span>'+p.client+'</span>'+
       '<span>'+p.en+'</span></div><h2>'+pt(p,'title')+'</h2><p class="case-summary">'+caseText(p,'summary')+'</p>';
    h+='<div class="case-section"><h4>CHALLENGE / 挑战</h4><p>'+caseText(p,'challenge')+'</p></div>';
    h+='<div class="case-section"><h4>ROLE / 角色</h4><p>'+caseText(p,'role')+'</p></div>';
    h+='<div class="case-section"><h4>PROCESS / 过程</h4><ol class="case-process">';
    (p.case.process||[]).forEach(function(_,i){ h+='<li>'+caseText(p,'process',i)+'</li>'; });
    h+='</ol></div>';
    h+='<div class="case-gallery">';
    (p.images||[]).forEach(function(im){ h+='<img src="'+im+'" alt="'+p.title+'" loading="lazy">'; });
    h+='</div>';
    if(p.video){ h+='<div class="case-video"><button class="case-play" data-video="'+p.video+'">▶ '+ui('playVideo')+'</button></div>'; }
    h+='<div class="case-section"><h4>RESULTS / 结果</h4><div class="case-results">';
    (p.case.results||[]).forEach(function(_,i){
      var r=caseText(p,'results',i)||{};
      h+='<div class="res"><div class="res-m">'+(r.metric||'')+'</div><div class="res-v">'+(r.value||'')+'</div><div class="res-n">'+(r.note||'')+'</div></div>';
    });
    h+='</div></div>';
    var learn=caseText(p,'learnings');
    if(learn){ h+='<div class="case-section"><h4>LEARNINGS / 收获</h4><p>'+learn+'</p></div>'; }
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

  /* ---------- archive expand/collapse ---------- */
  var at=$('#archiveToggle'), ab=$('#archiveBody');
  function openArchive(){ if(ab && !ab.classList.contains('open')) at.click(); }
  $$('a[href="#work"]').forEach(function(a){ a.addEventListener('click',openArchive); });
  if(location.hash==='#work') setTimeout(openArchive,100);
  if(at && ab){
    at.addEventListener('click',function(){
      var open=ab.classList.toggle('open');
      at.classList.toggle('open',open);
      at.setAttribute('aria-expanded',open?'true':'false');
      var lab=at.querySelector('[data-i18n]');
      if(lab) lab.textContent=ui(open?'archiveHide':'archiveShow');
      if(open){ watchGridVideos(); }
    });
  }

  function renderAll(){
    applyStatic(); renderProfile(); initBgs(); renderSelected(); renderFilters(); renderProjects();
  }
  renderAll();

  var nav=$('#nav');
  window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
})();
