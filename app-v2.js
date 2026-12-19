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
    setText($('#heroTagline'),ui('tagline')); setText($('#heroSub'),ui('heroSub'));
    var an=$('#aboutName'); if(an) an.textContent=p.nameCn||'';
    setText($('#aboutEn'),p.nameEn||'');
    setText($('#aboutRole'),p.roleEn);
    setText($('#aboutQuote'),ui('aboutLead')); setText($('#aboutCurrent'),ui('aboutCurrent'));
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
    (D.capabilities||[]).forEach(function(c,i){
      var d=document.createElement('div'); d.className='cap';
      var title=ui('cap'+(i+1))||c.title, desc=ui('cap'+(i+1)+'Desc')||c.desc;
      d.innerHTML='<div class="top"><span>'+c.no+' / '+c.en+'</span><span>'+ui('creativeAbility')+'</span></div>'+
        '<h3>'+title+'</h3><p>'+desc+'</p><img src="'+c.img+'" alt="'+title+'" loading="lazy"><span class="see">'+ui('seeWork')+'</span>';
      d.addEventListener('click',function(){ lightbox(c.img); });
      cg.appendChild(d);
    });

    var pill=$('#heroPill1'); if(pill) pill.style.backgroundImage='url("assets/clean/gift-base.webp")';
  }

  /* ---------- hero background ---------- */
  var bgs=[], bgIdx=0, heroBg=$('#heroBg');
  function setBg(i){ if(i>=0&&i<bgs.length&&bgs[i]) heroBg.style.backgroundImage='url("'+bgs[i]+'")'; }
  function initBgs(){
    // 只用无内嵌文字的干净视觉做背景，避免与首屏大标题打架
    bgs=['assets/clean/gift-open.webp','assets/clean/gift-stack.webp','assets/clean/film-ikea.webp','assets/clean/gift-base.webp','assets/clean/film-ua.webp'];
    setBg(0);
  }
  $('#replayBtn').addEventListener('click',function(){bgIdx=0;setBg(0);window.scrollTo({top:0,behavior:'smooth'})});
  $('#bgBtn').addEventListener('click',function(){if(bgs.length){bgIdx=(bgIdx+1)%bgs.length;setBg(bgIdx)}});
  setInterval(function(){if(window.scrollY<200&&bgs.length>1){bgIdx=(bgIdx+1)%bgs.length;setBg(bgIdx)}},6000);

  /* ---------- works grid ---------- */
  var activeFilter='all';
  function renderFilters(){
    var fb=$('#filters'); fb.innerHTML='';
    (D.categories||[]).forEach(function(c){
      var b=document.createElement('button'); b.textContent=catLabel(c.key); b.dataset.key=c.key;
      if(c.key===activeFilter) b.classList.add('on');
      b.addEventListener('click',function(){
        activeFilter=c.key;
        fb.querySelectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.add('on');
        applyFilter();
      });
      fb.appendChild(b);
    });
  }
  function renderProjects(){
    var grid=$('#projectsGrid'); grid.innerHTML='';
    (D.projects||[]).forEach(function(p){
      var card=document.createElement('article');
      // 平铺该作品的所有图片，完整显示不裁切
      var imgs=(p.images&&p.images.length)?p.images:[p.cover];
      var cells=imgs.map(function(im){
        return '<div class="media-cell"><img src="'+im+'" alt="'+p.title+'" loading="lazy"></div>';
      }).join('');
      card.className='card'+(p.size==='wide'?' wide':'')+(imgs.length===1?' single':''); card.dataset.cat=p.cat;
      card.innerHTML='<div class="media media-grid">'+cells+
        '<span class="badge">'+pt(p,'tag')+'</span><span class="frame-no">FRAME / '+p.frame+'</span>'+
        '<span class="card-arrow">↗</span></div>'+
        '<div class="info"><div class="en">'+p.client+' / '+p.en+'</div><div class="row"><h3>'+pt(p,'title')+'</h3></div>'+
        '<p class="card-sum">'+caseText(p,'summary')+'</p></div>';
      card.addEventListener('click',function(){ openCase(p); });
      grid.appendChild(card);
    });
    applyFilter();
  }
  function applyFilter(){
    $$('.card').forEach(function(c){ c.classList.toggle('hidden', activeFilter!=='all' && c.dataset.cat!==activeFilter); });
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
    h+='<div class="case-section"><h4>LEARNINGS / 收获</h4><p>'+caseText(p,'learnings')+'</p></div>';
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
  window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
})();
