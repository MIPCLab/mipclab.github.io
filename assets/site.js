const header = document.querySelector('header');
const main = document.querySelector('main');
const footer = document.querySelector('footer');
const brand = '<a class="brand" href="#home" aria-label="MIPCLab"><img src="assets/mark.svg" alt="">MIPCLab</a>';
let en = new URLSearchParams(location.search).get('lang') === 'en';
try { en = localStorage.getItem('mipc-language') ? localStorage.getItem('mipc-language') === 'en' : en; } catch {}
const t = pair => pair[Number(en)];
const external = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const link = (id,label) => `<a href="#${id}">${label}</a>`;
const wrap = html => `<div class="wrap">${html}</div>`;
const band = (html,tint=false) => `<section class="band ${tint?'tint':''}">${wrap(html)}</section>`;
const profile = p => 'https://teacher.nwpu.edu.cn/'+p.profile+'.html';
const heading = (names,to,more=['查看更多','View all']) => `<div class="heading"><h2>${t(names)}${en?'':'<small>'+names[1]+'</small>'}</h2>${to?link(to,t(more)):''}</div>`;
const overview = ['西北工业大学电子信息学院多域智能感知与认知实验室围绕复杂环境中的感知、推理与决策开展研究。团队从多源信息融合与不确定性量化出发，探索遥感影像解译、低空无人机感知、气象预测、无人系统协同控制及智能系统安全等问题。','MIPCLab is part of the School of Electronics and Information at Northwestern Polytechnical University. We study perception, reasoning and decision-making under uncertainty, with applications in remote sensing, low-altitude UAVs, weather prediction, autonomous systems, network security and AI safety.'];
let slide = 0;
let page;
function chromeBar(){
  const nav = Object.entries(pages).map(([id,name])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${t(name)}</a>`).join('');
  header.innerHTML = `<div class="top">${wrap(`<div>${external('https://www.nwpu.edu.cn/',t(university))}<span class="school"> / ${external('https://dianzi.nwpu.edu.cn/',t(school))}</span></div><div><button id="lang" type="button">${en?'中文':'EN'}</button>${external(github,'GitHub')}</div>`)}</div>
  ${wrap(`${brand}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="${t(['菜单','Menu'])}">☰</button><nav id="nav">${nav}</nav>`)}`;
  footer.innerHTML = foot();
  document.querySelector('#lang').onclick = ()=>{
    en=!en;
    try { localStorage.setItem('mipc-language',en?'en':'zh'); } catch {}
    render();
  };
  const menu=document.querySelector('#menu');
  menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('show'));
  document.querySelector('nav').onclick=()=>{
    document.querySelector('nav').classList.remove('show');
    menu.setAttribute('aria-expanded','false');
  };
}
function picture(i){
  return '<span class="picture" aria-hidden="true" style="--x:'+([.36,50,99.64][i%3])+'%;--y:'+([.52,50,99.48][Math.floor(i/3)])+'%"></span>';
}
function research(){
  return '<div class="grid">'+topics.map((p,i)=>link('research/'+p.id,picture(i)+
    '<span class="tileTop">0'+(i+1)+'<span aria-hidden="true">→</span></span><span class="tileText"><strong>'+t(p.title)+'</strong><small>'+p.title[+!en]+'</small></span>')).join('')+'</div>';
}
const interests=[
 [['信息融合','遥感解译','算法安全'],['Fusion','Remote sensing','AI security']],
 [['计算机视觉','弱监督学习','多模态遥感'],['Vision','Weak supervision','Remote sensing']],
 [['证据理论','算法安全','大模型应用'],['Evidence theory','AI security','LLMs']],
 [['多域信息感知与融合','经典和量子不确定信息处理','低空无人机感知','世界模型','大模型与智能体安全'],['Multi-domain perception and fusion','Classical and quantum uncertainty processing','Low-altitude UAV perception','World models','LLM and agent safety']],
 [['气象预测','强化学习智能决策','无人系统控制','世界模型'],['Weather models','RL-based decision-making','Autonomous control','World models']],
 [['跨域通信','流量预测','网络安全'],['Networks','Traffic prediction','Cybersecurity']]
];
function nameplate(p,i){
  const rank=t(teamDetails[i].slice(0,2)).split(' · ')[0];
  return external(profile(p),'<span class="name"><strong>'+t(p.name)+'</strong><span>'+p.name[+!en]+'</span><b>'+rank+'</b></span><span class="interest">'+t(['研究方向','Research interests'])+'</span><span class="tags">'+t(interests[i]).map(x=>'<span>'+x+'</span>').join('')+'</span>');
}

const teamDetails=[
  ['教授 · 博士生导师','Professor · PhD supervisor','jiangwen@nwpu.edu.cn'],
  ['副教授 · 博士生导师','Associate Professor · PhD supervisor','gengjie@nwpu.edu.cn'],
  ['副教授 · 博士生导师','Associate Professor · PhD supervisor','xinyang.deng@nwpu.edu.cn'],
  ['副教授 · 硕士生导师','Associate Professor · Master’s supervisor','zhou_qianli@nwpu.edu.cn','M2UypSUAAAAJ'],
  ['教授','Professor','Yubo.Huang@nwpu.edu.cn','ftufshoAAAAJ'],
  ['副教授 · 博士生导师','Associate Professor · PhD supervisor','nielaisen@nwpu.edu.cn']
];
function people(list=faculty,compact=false){
  return '<div class="'+(compact?'faces':'profiles')+'">'+list.map(p=>{
    const i=faculty.indexOf(p);
    const [zh,eng,mail,scholar]=teamDetails[i];
    const identity='<strong>'+t(p.name)+'</strong>'+
       (compact?'':'<span class="alias">'+p.name[Number(!en)]+'</span>')+'<span class="rank">'+t([zh,eng])+'</span>';
    if(compact)return nameplate(p,i);
    return '<article>'+external(profile(p),identity)+'<p>'+t(p.focus)+'</p><a class="mail" href="mailto:'+mail+'">'+mail+'</a><div class="links">'+external(profile(p),t(['教师主页','Profile']))+link('papers/'+i,t(['学术论文','Papers']))+
      (scholar?external('https://scholar.google.com/citations?user='+scholar,'Google Scholar'):'')+'</div></article>';
  }).join('')+'</div>';
}
function stats(){
  const rows=[[faculty.length,'教师成员','Faculty','people'],[topics.length,'研究方向','Research areas','research'],
  [papers.length,'收录论文及预印本','Publications & preprints','papers'],[projects.length,'展示开源项目','Featured repositories','resources']];
  return '<div class="metrics">'+rows.map(([count,zh,eng,target])=>link(target,'<b>'+count+'</b><span>'+t([zh,eng])+'</span>')).join('')+'</div>';
}
const selections=[
 ['10.1007/s42484-026-00395-4','量子电路中的证据融合','Evidence fusion on quantum circuits'],
 ['10.62762/cjif.2025.592789','不确定性与信息度量','Measuring uncertainty'],
 ['10.1109/tip.2025.3526064','多模态遥感语义分割','Multimodal segmentation'],
 ['10.1109/tii.2026.3728070','低空无人机跨视角定位','Cross-view UAV localization'],
 ['10.1017/s0373463320000284','无人艇动态避碰','Collision avoidance at sea'],
 ['10.1109/tce.2023.3331907','工业网络入侵检测','Industrial intrusion detection']
];
function selected(){
  const journals=['Quantum Machine Intelligence','Chinese Journal of Information Fusion','IEEE TIP','IEEE TII','Journal of Navigation','IEEE TCE'];
  return '<div class="selected">'+selections.map(([doi,zh,eng],i)=>{
    const p=papers.find(q=>q.doi?.toLowerCase()===doi);
    if(!p)return '';
    return '<article><small title="'+escapeHTML(p.journal)+'">'+journals[i]+' · '+p.year+'</small>'+
    '<img src="assets/figures/'+i+'.svg" alt="'+t([zh,eng])+'"><h3>'+external(paperURL(p),escapeHTML(p.title))+'</h3>'+
    '<div class="links">'+external(paperURL(p),'Paper ↗')+(p.repo?external(github+'/'+p.repo,'Code ↗'):'')+
    link('papers/'+doi.replace('/','~'),'BibTeX')+'</div></article>';
  }).join('')+'</div><p class="fine">'+t(['配图为研究示意图，具体方法和实验结果请查看论文原文。','These illustrations summarize the research. See each paper for methods and results.'])+'</p>';
}

function joinPage(){
  return band(heading(['研究生申请与科研合作','Study and collaborate'])+'<div class="apply">'+[
    ['选择方向','Explore our research','从感兴趣的研究问题出发，浏览研究方向和近期论文，再根据下方的教师介绍选择联系对象。','Explore our research and recent papers, then find a faculty member whose work matches your interests.',link('research',t(pages.research))],
    ['联系导师','Contact a supervisor','建议在邮件中注明拟申请的硕士或博士项目、入学年份和研究兴趣。可附上简历，并介绍一个自己参与的项目和具体贡献。','Include your intended degree, entry year and interests. A CV and a brief account of your contribution to a project are helpful.',link('people',t(pages.people))],
    ['核对招生安排','Check admissions','招生专业、名额、报名时间和材料要求以当年学校与学院的通知为准。','Consult the current university and school announcements for programs, openings, deadlines and application documents.',external('https://yzb.nwpu.edu.cn/',t(['研究生招生信息网','Graduate admissions']))]
  ].map(([zh,eng,a,b,url],i)=>'<article><b>0'+(i+1)+'</b><h3>'+t([zh,eng])+'</h3><p>'+t([a,b])+'</p>'+url+'</article>').join('')+'</div>')+
  band(heading(['联系教师','Faculty contacts'])+'<p class="collab">'+t(['如希望开展科研合作，请向相关教师简要介绍研究问题、已有工作和期望的合作方式。','For research collaborations, describe the question, your current work and the type of collaboration you have in mind.'])+'</p>'+people(),true);
}
function foot(){
  return wrap('<div>'+brand+'<p>'+t(university)+' · '+t(school)+'</p><small>© '+new Date().getFullYear()+' MIPCLab</small></div>'+
  '<div><b>'+t(['联系方式','Contact'])+'</b><p>'+t(['学院地址　陕西省西安市长安区东祥路 1 号','1 Dongxiang Road, Chang’an District, Xi’an, China'])+'</p>'+
  link('join',t(['教师联系邮箱 →','Faculty email directory →']))+'</div><div><b>'+t(['友情链接','Quick links'])+'</b>'+
  external('https://www.nwpu.edu.cn/',t(university)+' ↗')+external('https://dianzi.nwpu.edu.cn/',t(school)+' ↗')+
  external(github,'GitHub ↗')+'</div>');
}

const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const paperURL = p => p.url || (p.doi ? 'https://doi.org/'+p.doi : 'https://arxiv.org/abs/'+p.arxiv);
const paperType = p => t({
  article:['期刊论文','Journal'], inproceedings:['会议论文','Conference'],
  incollection:['书籍章节','Chapter'], misc:['预印本','Preprint']
}[p.kind]);
papers.sort((a,b)=>b.date.localeCompare(a.date));
function dateNote(p){
  if(p.date.length===4)return t(['月份未详','Month unknown']);
  if(p.date>new Date().toISOString().slice(0,10))return t(['卷期排期','Scheduled issue']);
  if(p.online)return t(['在线发表','Online']);
  return '';
}
function updates(count){
  const today=new Date().toISOString().slice(0,10);
  return papers.filter(p=>p.doi && p.date.length>=7 && p.date<=today && ['article','inproceedings'].includes(p.kind))
    .slice(0,count).map(p=>`<div class="update"><time>${p.date.slice(0,7).replace('-','.')}</time>
      <div>${external(paperURL(p),escapeHTML(p.title))}<small>${escapeHTML(p.journal)}</small></div></div>`).join('');
}
function bib(p){
  const venue={article:'journal',inproceedings:'booktitle',incollection:'booktitle',misc:'howpublished'}[p.kind];
  const key=(p.doi || p.arxiv || p.url).replace(/[^a-z0-9]/gi,'');
  const fields={title:'{'+p.title+'}',author:p.authors.split(', ').join(' and '),[venue]:p.journal,
    year:p.year,volume:p.volume,pages:p.pages,doi:p.doi,eprint:p.arxiv,archivePrefix:p.arxiv?'arXiv':null,url:paperURL(p)};
  return '@'+p.kind+'{mipc'+key+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>{
    const text=k==='url'?v:String(v).replace(/[&%#_]/g,'\\$&');
    return '  '+k+' = {'+text+'}';
  }).join(',\n')+'\n}';
}
function articles(list){
  return list.map(p=>`<article class="paper">
    <div class="journal"><b><time datetime="${p.date}">${p.date.slice(0,7).replace('-','.')}</time></b><span>${paperType(p)}</span>${dateNote(p)?'<small>'+dateNote(p)+'</small>':''}</div>
    <div><h3>${external(paperURL(p),escapeHTML(p.title))}</h3>
    <p>${escapeHTML(p.authors)}</p><em>${escapeHTML(p.journal)}${String(p.year)!==p.date.slice(0,4)?' · '+p.year:''}</em>
    <div class="links">${p.doi||p.url?external(paperURL(p),'Paper'):''}
    ${p.arxiv?external('https://arxiv.org/abs/'+p.arxiv,'arXiv'):''}
    ${p.repo?external(github+'/'+p.repo,p.repo==='SGIFN'?'Dataset':'Code'):''}
    <button type="button" aria-expanded="false" data-cite>BibTeX</button></div>
    <div class="citation" hidden><pre>${escapeHTML(bib(p))}</pre><button data-copy>${t(['复制引用','Copy citation'])}</button></div></div></article>`).join('') || t(['没有找到符合条件的论文。','No matching publications.']);
}
function publicationPage(){
  const years=[...new Set(papers.map(p=>p.date.slice(0,4)))];
  return band(`<div class="filters">
    <input type="search" aria-label="${t(['搜索论文','Search publications'])}" placeholder="${t(['标题、作者、期刊、DOI 或项目','Title, author, venue, DOI or project'])}">
    <select id="year" aria-label="${t(['年份','Year'])}"><option value="">${t(['全部年份','All years'])}</option>${years.map(y=>'<option>'+y+'</option>').join('')}</select>
    <select id="teacher" aria-label="${t(['教师','Faculty'])}"><option value="">${t(['全部教师','All faculty'])}</option>${faculty.map((p,i)=>`<option value="${i}">${t(p.name)}</option>`).join('')}</select>
    <select id="category" aria-label="${t(['类别','Type'])}"><option value="">${t(['全部类型','All types'])}</option>${[...new Set(papers.map(p=>p.kind))].map(kind=>`<option value="${kind}">${paperType({kind})}</option>`).join('')}</select>
    <button id="reset">${t(['重置','Reset'])}</button>
    </div><div class="date-rule">${t(['按发表日期从新到旧排列，月份未详的论文列在当年末尾。预印本按提交日期排列。','Newest first. Entries without a month appear last in their year. Preprints use submission dates.'])}</div><div id="count" role="status"></div><div id="results"></div><div id="pagination"></div>`);
}
function setupPublications(){
  const field=main.querySelector('input');
  const [year,teacher,category]=main.querySelectorAll('select');
  const preset=location.hash.split('/')[1]||'';
  if(/^[0-9]+$/.test(preset))teacher.value=preset;
  if(preset.startsWith('10.'))field.value=preset.replace('~','/');
  const pager=document.querySelector('#pagination');
  const count=document.querySelector('#count');
  const size=15;
  function draw(current=1){
    const term=field.value.trim().toLowerCase();
    const filtered=papers.filter(p=>{
      if(year.value && p.date.slice(0,4)!==year.value)return false;
      if(teacher.value && !p.faculty.includes(Number(teacher.value)))return false;
      if(category.value && p.kind!==category.value)return false;
      const words=[p.title,p.authors,p.journal,p.doi,p.arxiv,p.repo,...p.faculty.flatMap(i=>faculty[i].name)];
      return words.join(' ').toLowerCase().includes(term);
    });
    const total=Math.ceil(filtered.length/size);
    count.textContent=t(['共 '+filtered.length+' 条记录',filtered.length+' publications']);
    document.querySelector('#results').innerHTML=articles(filtered.slice((current-1)*size,current*size));
    pager.innerHTML=total<2?'':`<button ${current===1?'disabled':''} data-page="${current-1}">${t(['上一页','Previous'])}</button>
      <span>${current} / ${total}</span><button ${current===total?'disabled':''} data-page="${current+1}">${t(['下一页','Next'])}</button>`;
  }
  field.oninput=()=>draw();
  for(const select of [year,teacher,category])select.onchange=()=>draw();
  document.querySelector('#reset').onclick=()=>{
    for(const control of [field,year,teacher,category])control.value='';
    draw();
  };
  pager.onclick=e=>{
    if(!e.target.dataset.page)return;
    draw(Number(e.target.dataset.page));
    main.querySelector('.filters').scrollIntoView();
    count.tabIndex=-1;
    count.focus({preventScroll:true});
  };
  draw();
}

function resources(){
  return projects.map(p=>`<article class="resource"><h3>${external(github+'/'+p.repo,p.repo)}</h3><p>${t(p.title)}</p>${external(github+'/'+p.repo,t(['访问仓库','Repository']))}</article>`).join('');
}
function hero(){
  const slides=[
    [t(lab),lab[1],t(['探索研究方向','Explore research']),'research'],
    [t(topics[4].title),t(['多源观测与低空场景中的不确定性','Multi-source observations and uncertainty at low altitudes']),t(['查看研究方向','Explore research']),'research/uav'],
    [t(topics[3].title),t(['从光学与雷达影像中识别地物','Mapping land cover from optical and radar imagery']),t(['浏览研究成果','View publications']),'papers']
  ];
  const [title,sub,caption,target]=slides[slide];
  return '<div class="hero s'+slide+'">'+wrap('<div class="eyebrow">NORTHWESTERN POLYTECHNICAL UNIVERSITY</div><h1>'+title+'</h1>'+
    (en&&!slide?'':'<p>'+sub+'</p>')+'<div class="caption">'+link(target,caption+'　→')+link('about',t(['了解实验室','About us']))+'</div>'+
    '<div class="dots">'+slides.map(([name],i)=>'<button aria-label="'+name+'" aria-pressed="'+(i===slide)+'" data-slide="'+i+'"></button>').join('')+'</div>')+'</div>';
}
const lifeTitle=['团队风采','Lab Life & Achievements'];
const lifeSections=[
 ['gallery','团队剪影','Lab Gallery'],['faculty','教师荣誉','Faculty Honors'],
 ['students','学生荣誉','Student Honors'],['awards','竞赛获奖','Competition Awards'],['exchange','学术交流','Academic Activities']
];
function lifeTeaser(){
 return band(heading(lifeTitle,'life',['查看全部 →','Explore →'])+'<div class="lifeTeaser">'+lifeSections.map(([id,zh,eng])=>
 link('life/'+id,'<strong>'+t([zh,eng])+'</strong><span>'+t(['待补充','Coming soon'])+'</span>')).join('')+'</div>',true);
}
function lifeGallery(){
 const labels=[['实验室合影','Group photo'],['毕业留影','Graduation'],['科研日常','In the lab'],['团队活动','Team events'],['学术会议','Conferences']];
 const icon='<svg viewBox="0 0 48 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="3" width="42" height="34" rx="4"/><circle cx="15" cy="14" r="4"/><path d="M4 31l10-9 7 6 11-14 13 15"/></svg>';
 return '<div class="lifeGallery">'+labels.map(label=>'<div>'+icon+'<b>'+t(label)+'</b><small>'+t(['照片待补充','Photo pending'])+'</small></div>').join('')+'</div>';
}
function lifePage(){
 return '<div class="lifeNav">'+wrap(lifeSections.map(([id,zh,eng])=>link('life/'+id,t([zh,eng]))).join(''))+'</div>'+
 lifeSections.map(([id,zh,eng])=>'<section class="band lifeBlock '+id+'" id="life-'+id+'">'+wrap(heading([zh,eng])+(id==='gallery'?lifeGallery():'<div class="lifeEmpty">'+t(['内容待补充','Content coming soon'])+'</div>'))+'</section>').join('');
}
function focusLife(){
 const id=location.hash.split('/')[1];
 if(page!=='life')return;
 const dest=document.getElementById('life-'+id);
 if(dest)dest.scrollIntoView({block:'start'});
 const tabs=Array.from(main.querySelectorAll('.lifeNav a'));
 const current=tabs.find(a=>a.hash===location.hash)||tabs[0];
 current.setAttribute('aria-current','location');
 tabs.forEach(tab=>tab.onclick=()=>{if(tab.hash===location.hash)focusLife()});
}

function home(){
  return '<div id="slides">'+hero()+'</div>'+band('<div class="columns"><div>'+heading(['实验室简介','About us'])+'<p>'+t(overview)+'</p>'+link('about',t(['了解更多 →','About the lab →']))+'</div><div>'+heading(['最新动态','Latest News'],'news',['更多动态 →','All news →'])+updates(3)+'</div></div>')+
   '<section class="numbers">'+wrap(stats())+'</section>'+
   band(heading(['研究方向','Research Areas'])+research())+
   band(heading(['代表性成果','Selected Publications'],'papers',['全部论文 ↗','All publications ↗'])+selected(),true)+
   band(heading(['教师团队','Faculty'],'people',['全部成员 →','All members →'])+people(faculty,true))+lifeTeaser()+
   '<section class="invitation">'+wrap('<div><h2>'+t(pages.join)+(en?'':'<small>JOIN US</small>')+'</h2><p>'+t(['欢迎对智能感知、推理与决策感兴趣的同学加入我们，也欢迎研究人员与我们开展合作。','Join us to study perception, reasoning and decision-making. We welcome student applications and research collaborations.'])+'</p></div>'+link('join',t(['了解更多　→','Learn more　→'])))+'</section>';
}

function detail(topic){
  const related=papers.filter(p=>p.topics.includes(topic.id));
  return band(`<div class="topic">${picture(topics.indexOf(topic))}<div><p>${t(topic.desc)}</p>
  ${topic.source?`<p>${external(topic.source,t(topic.label))}</p>`:''}</div></div>`)
  +(related.length?band(heading(['相关论文','Related publications'],'papers',['全部论文','All publications'])+articles(related.slice(0,6)),true):'')
  +(topic.id==='remote'?band(heading(pages.resources)+resources()):'')
  +band(link('research',t(['查看全部研究方向','All research topics'])));
}
function content(topic){
  if(topic)return detail(topic);
  switch(page){
    case 'life':return lifePage();
    case 'home':return home();
    case 'about':return band('<p>'+t(overview)+'</p>'+stats())+band(heading(pages.research)+research(),true);
    case 'people':return band(heading(['教师团队','Faculty'])+people());
    case 'research':return band(research(),true);
    case 'resources':return band(resources()+`<div class="more">${external(github+'?tab=repositories',t(['全部 GitHub 仓库','All repositories']))}</div>`);
    case 'news':return band(heading(['近期发表','Recent Publications'],'papers',['全部论文','All publications'])+updates(30));
    case 'join':return joinPage();
    case 'papers':return publicationPage();

  }
}
function render(){
  const [route,slug]=location.hash.slice(1).split('/');
  page=Object.keys(pages).includes(route)||route==='about'?route:'home';
  const topic=page==='research'&&topics.find(item=>item.id===slug);
  const title=page==='life'?lifeTitle:topic?topic.title:pages[page]||['实验室简介','About MIPCLab'];
  document.documentElement.lang=en?'en':'zh-CN';
  document.title=(page==='home'?t(lab):t(title))+' · MIPCLab';
  chromeBar();
  const lifeHero='<div class="lifeHero">'+wrap('<div>'+link('home',t(pages.home))+' / '+t(pages.life)+'</div><h1>'+t(lifeTitle)+'</h1>'+(en?'':'<small>LAB LIFE &amp; ACHIEVEMENTS</small>'))+'</div>';
  main.innerHTML=(page==='life'?lifeHero:page==='home'?'':`<div class="banner">${wrap(`<div>${link('home',t(pages.home))} / ${topic?link('research',t(pages.research)):t(title)}</div><h1>${t(title)}</h1>`)}</div>`)+content(topic);
  if(page==='life')focusLife();
  if(page==='papers'){setupPublications();if(slug?.startsWith('10.'))main.querySelector('[data-cite]')?.click();}
}
main.addEventListener('click',async event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-slide')){
    slide=Number(button.dataset.slide);
    document.querySelector('#slides').innerHTML=hero();
    main.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
  if(button.hasAttribute('data-cite')){
    const panel=button.parentElement.nextElementSibling;
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
  }
  if(button.hasAttribute('data-copy')){
    const pre=button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent=t(['已复制','Copied']);
    } catch {
      window.getSelection().selectAllChildren(pre);
      button.textContent=t(['已选中，请手动复制','Selected. Copy manually.']);
    }
  }
});
window.addEventListener('hashchange',()=>{
  slide=0;
  render();
  if(page!=='life'||!location.hash.includes('/'))window.scrollTo(0,0);
  main.focus({preventScroll:true});
});
render();
