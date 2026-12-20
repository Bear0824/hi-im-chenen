import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects,awards,awardCertificates,awardPhotos,eventPhotos,experiencePhotos,certifications,experiences,person} from './content.mjs';
import {documentGroups} from './documents.mjs';
import {fanWordCloud} from './wordcloud.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<span aria-hidden="true">↗</span>';
const star='<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 0 59 32 85 15 68 41 100 50 68 59 85 85 59 68 50 100 41 68 15 85 32 59 0 50 32 41 15 15 41 32Z" fill="currentColor"/></svg>';
// Public NSTC lookup, filtered by program, student and award year.
const grant={
 url:'https://wsts.nstc.gov.tw/Award/AwardMultiQuery.aspx?code=QS05&name=%E8%8C%83%E6%8C%AF%E6%81%A9&year=115#wUctlAwardQueryPage_grdResult',
 number:'115-2813-C-130-100-H', amount:'NT$48,000',
 zh:'以ESG tilt歪斜與HRP優化ESG投資組合績效：以投資台灣市值前50大公司為例',
 en:'Optimizing ESG portfolios with ESG tilting and hierarchical risk parity (HRP) in Taiwan’s 50 largest companies by market capitalization'
};
const hdPortraits={
 'chenen-suit.webp':{file:'chenen-suit-hd.jpg',width:1920,height:2880},
 'chenen-casual.webp':{file:'chenen-casual-hd.jpg',width:1920,height:2880},
 'chenen-hello.webp':{file:'chenen-hello-hd.jpg',width:1920,height:2880},
 'chenen-curious.webp':{file:'chenen-curious-hd.jpg',width:1920,height:2880},
 'chenen-relaxed.webp':{file:'chenen-relaxed-hd.jpg',width:2880,height:1920}
};
// Media is only embedded on dedicated competition pages.
const competitionPages=awards.filter(([, ,name])=>awardPhotos[name]||awardCertificates[name]).map(award=>{
 const file=awardPhotos[award[2]],certificate=awardCertificates[award[2]];
 const id=certificate?.id||eventPhotos[file]?.competition;
 if(!id||(file&&eventPhotos[file]?.competition!==id))throw new Error(`Check the competition mapping for ${award[2]}`);
 return {award,file,certificate,id,page:`competition-${id}`,anchor:id==='buildmode'?'buildmode-certificate':`event-${id}`};
});
for(const [name,cert] of Object.entries(awardCertificates)){
 if(!competitionPages.some(item=>item.award[2]===name))throw new Error(`Unknown award ${name}`);
 const assets=[`assets/${cert.preview}`];
 if(cert.pdf)assets.push(`docs/${cert.pdf.split("#")[0]}`);
 for(const asset of assets){
  if(!fs.existsSync(path.join(root,asset)))throw new Error(`Missing ${asset}`);
 }
}
if(new Set(competitionPages.map(item=>item.page)).size!==competitionPages.length)throw new Error('Duplicate competition page');
const competitionForPhoto=file=>competitionPages.find(item=>item.file===file);
for(const lang of ['zh','en']){
 const en=lang==='en',pre=en?'../':'',dest=en?path.join(root,'en'):root;
 fs.mkdirSync(dest,{recursive:true});
 const t=(zh,enText)=>en?enText:zh;
 const img=(name,alt,extra='')=>{
  const hd=hdPortraits[name];
  if(hd){name=hd.file;extra=extra.replace(/\b(?:width|height)="\d+"/g,'')+` width="${hd.width}" height="${hd.height}"`;}
  return `<img src="${pre}assets/${name}" alt="${esc(alt)}" ${extra}>`;
 };
 const ext=(url,label,cls='text-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ${arrow}<span class="sr-only">${t('（另開分頁）',' (opens in a new tab)')}</span></a>`;
 const grantLink=(cls='text-link')=>ext(grant.url,t('查看國科會核定紀錄','View NSTC record'),cls);
 const nav=[['works.html',t('作品','Work')],['research.html',t('研究','Research')],['awards.html',t('競賽','Awards')],['about.html',t('關於我','About')],['resume.html',t('履歷','Résumé')]];
 function shell(file,title,content,description){
  const switchUrl=en?`../${file}`:`en/${file}`;
  const eventPage=file.startsWith('competition-'),awardsPage=eventPage||file==='awards.html';
  const eventStyles=awardsPage||projects.some(p=>p.photo&&file===`project-${p.id}.html`);
  const certificateStyles=file==='awards.html'||competitionPages.some(item=>!item.file&&file===item.page+'.html');
  return `<!doctype html><html lang="${en?'en':'zh-Hant'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f8f2"><title>${esc(title)} | ${t('范振恩 Chen-En Fan','Chen-En Fan')}</title><meta name="description" content="${esc(description||t('范振恩的作品與實踐：財務金融、AI 產品、永續投資研究與創新創業。','Chen-En Fan’s portfolio in finance, AI products, sustainable-investment research and entrepreneurship.'))}"><meta property="og:title" content="${esc(title)} | Chen-En Fan"><meta property="og:description" content="${esc(description||t('把財金的邏輯，變成有用的創新。','Turning financial thinking into useful ideas.'))}"><meta property="og:type" content="website"><meta property="og:image" content="${person.base}assets/chenen-suit-hd.jpg"><meta property="og:locale" content="${en?'en_US':'zh_TW'}"><link rel="canonical" href="${person.base}${en?'en/':''}${file==='index.html'?'':file}"><link rel="alternate" hreflang="zh-Hant" href="${person.base}${file}"><link rel="alternate" hreflang="en" href="${person.base}en/${file}"><link rel="icon" href="${pre}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${pre}style.css?v=${['index.html','research.html','resume.html'].includes(file)?'nstc-115-v1':certificateStyles?'team-awards-v2':eventStyles?'competition-pages-v1':'hd-photos-20261213'}"><script src="${pre}app.js${file==='awards.html'?'?v=award-groups-v1':''}" defer></script></head><body data-lang="${lang}"><a class="skip-link" href="#main">${t('跳至主要內容','Skip to content')}</a>
  <header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html" aria-label="${t('Fan，回首頁','Fan, home')}">Fan<span class="brand-star">${star}</span></a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${t('開啟導覽選單','Open navigation')}"><span></span><span></span></button><nav id="main-nav" aria-label="${t('主要導覽','Main navigation')}">${nav.map(([url,label])=>`<a href="${url}" ${(eventPage?'awards.html':file)===url?'aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="nav-right"><a class="lang-switch" href="${switchUrl}" hreflang="${en?'zh-Hant':'en'}" lang="${en?'zh-Hant':'en'}" aria-label="${t('Switch to English','切換至中文')}">${en?'中':'EN'} <span aria-hidden="true">↔</span></a><a class="nav-contact" href="#contact">${t('聊聊吧','Let’s talk')} ${arrow}</a></div></div></header>
  <main id="main">${content}</main><footer id="contact"><div class="container"><div class="footer-top"><div><p class="eyebrow light">A GOOD CONVERSATION IS A GOOD START.</p><h2>${t('下一個想法，<br>一起實現。','Let’s make the<br>next idea happen.')}</h2><p>${t('聊金融科技、聊研究，或一起探索新的可能。','Fintech, research, or a new possibility worth exploring.')}</p></div><a class="contact-orbit" href="mailto:${person.email}" aria-label="${t('寄信給范振恩','Email Chen-En Fan')}">${arrow}</a></div><div class="footer-links"><a href="mailto:${person.email}">${person.email}</a>${ext(person.linkedin,'LinkedIn')}${ext(person.github,'GitHub')}<a href="resume.html">${t('查看履歷','View résumé')}</a></div><div class="footer-bottom"><span>© 2026 Chen-En Fan</span><span>${t('持續好奇，把想法變成果。','Stay curious. Make ideas happen.')}</span><a href="#main">${t('回到上方 ↑','Back to top ↑')}</a></div></div></footer></body></html>`;
 }
 const write=(file,title,content,desc)=>fs.writeFileSync(path.join(dest,file),shell(file,title,content,desc));
 function art(p){return `<div class="project-art ${p.color}" aria-hidden="true"><span class="art-label">${p.tags[0]}</span><span class="art-orbit"></span><div class="phones">${img(p.image[0],'','loading="lazy" width="450" height="850"')}${img(p.image[1],'','loading="lazy" width="450" height="850"')}</div><span class="art-index">0${projects.indexOf(p)+1} / CONCEPT IN ACTION</span></div>`;}
 function card(p){const q=p[lang];return `<article class="project-card" data-category="${p.category}"><a href="project-${p.id}.html" class="project-cover" aria-label="${esc(q.name+' — '+t('查看作品','View project'))}">${art(p)}<span class="card-arrow" aria-hidden="true">↗</span></a><div class="card-meta"><span>${p.tags.slice(0,2).join(' / ')}</span><span>${p.year}</span></div><h3><a href="project-${p.id}.html">${q.name}</a></h3><p>${q.summary}</p><span class="result-label">${q.award}</span></article>`;}
 const heading=(label,title,desc)=>`<section class="page-heading container"><p class="eyebrow">${label}</p><h1>${title}</h1>${desc?`<p class="intro">${desc}</p>`:''}</section>`;
 const photoJournal=()=>`<section class="photo-journal" id="off-duty"><div class="container"><div class="section-heading"><div><p class="eyebrow">A LITTLE MORE ME</p><h2>${t('認真做事，<br>也認真生活。','Work with purpose.<br>Make room for joy.')}</h2></div><div><p>${t('除了作品，也想讓你看見<br>更自在、更有笑容的我。','A few moments beyond the projects.<br>A little more relaxed. A little more me.')}</p><span class="journal-doodle" aria-hidden="true">${star}</span></div></div><div class="photo-journal-grid"><figure class="journal-frame hello-frame">${img('chenen-hello.webp',t('范振恩微笑向鏡頭伸手打招呼','Chen-En smiling and reaching toward the camera'),'loading="lazy" decoding="async" width="900" height="1350"')}<figcaption><span>01 / SAY HELLO</span><strong>${t('先打個招呼。','Good to meet you.')}</strong></figcaption></figure><figure class="journal-frame curious-frame">${img('chenen-curious.webp',t('范振恩穿著休閒服坐著，微笑看向一旁','Chen-En in casual clothes, seated and smiling to the side'),'loading="lazy" decoding="async" width="900" height="1350"')}<figcaption><span>02 / STAY CURIOUS</span><strong>${t('換個角度看世界。','A different perspective.')}</strong></figcaption></figure><figure class="journal-frame relaxed-frame">${img('chenen-relaxed.webp',t('范振恩穿著紅色上衣，放鬆地坐在花藝佈景旁','Chen-En relaxing beside a warm floral backdrop'),'loading="lazy" decoding="async" width="1400" height="933"')}<figcaption><span>03 / TAKE A BREATH</span><strong>${t('留一點時間，放鬆。','Pause. Enjoy the moment.')}</strong></figcaption></figure></div></div></section>`;
 const skills=t(['財務報表分析','產品規劃','商業模式','使用者需求','團隊協作','Python 研究實作'],['Financial analysis','Product planning','Business models','User needs','Team coordination','Python research']);
 const wordCloudSection=()=>`<section class="container section personality-section" id="in-a-few-words"><p class="eyebrow">FAN, IN A FEW WORDS</p><h2>${t('把 Fan，放進一朵文字雲。','A few words. A little more Fan.')}</h2><div class="wordcloud-panel"><div class="wordcloud-copy"><span class="wordcloud-note">${t('好奇心 × 行動力','CURIOSITY × ACTION')}</span><h3>${t('理性思考，<br>也熱愛實作。','Think it through.<br>Then bring it to life.')}</h3><p>${t('財金讓我習慣看資料，研究讓我練習追問，而競賽和團隊合作，讓我把想法帶到現場。','Finance has taught me to look at the data. Research keeps me asking questions. Competitions and teamwork give those ideas a place to take shape.')}</p><p>${t('這朵文字雲整理自我的作品與經歷：從分析問題、規劃產品，到聽懂需求、協調夥伴。每個關鍵字，都能在我的故事裡找到一點線索。','These words come from my projects and experiences: analyzing problems, planning products, listening to users and working with teammates. Each one connects to a story in my portfolio.')}</p><a class="text-link" href="works.html">${t('在作品裡，認識 Fan','Meet Fan through the work')} ${arrow}</a></div><figure class="wordcloud-figure"><a class="wordcloud-art" href="${pre}assets/fan-wordcloud-${lang}.svg" target="_blank" rel="noopener noreferrer" aria-label="${t('放大 Fan 的文字雲（另開分頁）','Open Fan’s word cloud in a new tab')}">${fanWordCloud(lang)}<span class="wordcloud-expand" aria-hidden="true">＋</span></a><figcaption>${t('Fan 的關鍵字：理性分析、持續好奇、團隊協作、把想法做出來。','Fan’s keywords: clear thinking, curiosity, teamwork and ideas in action.')}</figcaption></figure></div></section>`;
 const documentHref=file=>`${pre}docs/${file.file}${file.startPage?`#page=${file.startPage}`:''}`;
 const documentCards=(group)=>`<div class="document-grid">${group.files.map(file=>`<a class="document-card" href="${documentHref(file)}" type="application/pdf" target="_blank" rel="noopener noreferrer"><span class="document-icon" aria-hidden="true">PDF</span><span><strong>${file[lang]}</strong><small>${t('原文 PDF','Original Chinese PDF')} · ${file.pages} ${t('頁','pages')} · ${(file.bytes/1048576).toFixed(1)} MB</small></span>${arrow}<span class="sr-only">${t('（另開分頁）',' (opens in a new tab)')}</span></a>`).join('')}</div><p class="document-credit">${t('團隊共同作品，保留原始內容與署名。','Original team documents with all contributors credited.')}</p>`;
 const awardDocuments=(name)=>{const group=documentGroups.find(g=>g.award===name);return group?`<section class="award-documents" aria-label="${esc(group[lang]+' '+t('提案文件','proposal documents'))}"><p class="mini-label">${t('提案與成果文件','PROPOSALS & REPORTS')}</p><h2>${group[lang]}</h2>${documentCards(group)}</section>`:'';};
 const mediaLabel=item=>!item.certificate?t('查看現場照片','View event photo'):
  item.file?t('查看合照與獎狀','Photo & certificate'):t('查看獎狀','View certificate');
 const projectEvent=file=>{
  if(!file)return '';
  const item=competitionForPhoto(file);
  return `<div class="container project-event"><a href="${item.page}.html">
   <span class="mini-label">${t('競賽紀錄','COMPETITION')}</span>
   <strong>${esc(item.award[en?4:2])}</strong>
   <span class="event-action">${mediaLabel(item)} ${arrow}</span>
  </a></div>`;
 };
 const projectDocuments=(id)=>{const groups=documentGroups.filter(g=>g.project===id);return groups.length?`<section class="container section project-documents" id="documents"><p class="eyebrow">FROM IDEA TO DOCUMENT</p><h2>${t('把提案，完整展開。','Explore the proposals.')}</h2><p class="intro">${t('從問題定義到成果呈現，看看團隊在不同競賽階段的原始文件。','Explore the original team documents from different stages and competitions.')}</p>${groups.map(group=>`<article class="document-group"><h3>${group[lang]}</h3>${documentCards(group)}</article>`).join('')}</section>`:'';};
 const eventImage=(file)=>{const photo=eventPhotos[file];return `<a class="event-image-link" style="--photo-width:${photo.width}px" href="${pre}assets/${file}" target="_blank" rel="noopener noreferrer" aria-label="${esc(photo[lang]+' — '+t('另開分頁查看原圖','Open full photo in a new tab'))}">${img(file,photo[lang],`loading="lazy" decoding="async" width="${photo.width}" height="${photo.height}"`)}<span class="photo-expand" aria-hidden="true">↗</span></a>`;};
 const awardMemory=(name)=>{const file=awardPhotos[name];if(!file)return '';const photo=eventPhotos[file];return `<figure class="award-memory">${eventImage(file)}<figcaption><span class="mini-label">IN THE MOMENT</span><p>${photo[lang]}</p>${photo.project?`<a class="text-link" href="project-${photo.project}.html">${t('看看這個作品','Explore the project')} ${arrow}</a>`:''}<span class="photo-hint">${t('點照片，看看完整現場。','Open the photo for the full view.')}</span></figcaption></figure>`;};
 const timeline=(withPhotos=false)=>`<div class="timeline">${experiences.map(([date,zhName,enName,zhDesc,enDesc])=>`<article><div class="timeline-date">${en?({'114 學年度':'2025–2026','113 學年度':'2024–2025','112–114 學年度':'2023–2026'}[date]||date):date}</div><div><h3>${en?enName:zhName}</h3><p>${en?enDesc:zhDesc}</p>${withPhotos&&experiencePhotos[zhName]?`<div class="experience-gallery">${experiencePhotos[zhName].map(file=>`<figure>${eventImage(file)}<figcaption>${eventPhotos[file][lang]}</figcaption></figure>`).join('')}</div>`:''}</div></article>`).join('')}</div>`;
 const education=()=>`<div class="education-grid"><article><span class="mini-label">2023.09 — 2027.06 ${t('預計','EXPECTED')}</span><h3>${t('銘傳大學','Ming Chuan University')}</h3><p>${t('財務金融學系學士班','Bachelor’s program · Finance')}</p><span class="status">${t('在學中 · 預計 2027 年 6 月畢業','In progress · Expected graduation June 2027')}</span></article><article><span class="mini-label">2027.08 ${t('預計入學','PLANNED START')}</span><h3>${t('國立中正大學','National Chung Cheng University')}</h3><p>${t('金融科技碩士學位學程','Master’s program · Financial Technology')}</p><span class="status neutral">${t('預計就讀 · 尚未入學','Planned study · Not yet enrolled')}</span></article></div>`;

 write('index.html',t('把財金的邏輯，變成有用的創新','Finance, AI & ideas in action'),`
 <section class="hero container"><div class="hero-copy"><p class="eyebrow"><span class="dot"></span> FINANCE × AI × HUMAN IMPACT</p><p class="hero-greeting">${t('嗨，我是 Fan。','Hi, I’m Fan.')}</p><h1>${t('把財金的邏輯，<br>變成<span class="ink-blue">有用的創新</span>。','Financial thinking.<br><span class="ink-blue">Real-world ideas.</span>')}</h1><p class="hero-description">${t('從財務分析到 AI 產品，從研究問題到競賽現場。<br>我喜歡把複雜的問題理清楚，和團隊一起，把想法做出來。','From financial analysis to AI products, and from research questions to competition floors. I connect the dots, work with people, and bring ideas into practice.')}</p><div class="hero-actions"><a class="button primary" href="works.html">${t('看看我的作品','Explore my work')} ${arrow}</a><a class="text-link" href="resume.html">${t('30 秒認識我','My résumé, at a glance')} <span aria-hidden="true">→</span></a></div><div class="hero-footnote"><span class="small-cross">+</span> ${t('銘傳大學財務金融 · 預計 2027 年畢業','Finance at Ming Chuan University · Class of 2027')}</div></div><div class="hero-visual"><div class="portrait-panel"><span class="portrait-number">01 / MEET FAN</span>${img('chenen-suit.webp',t('范振恩穿著西裝，微笑坐在椅背旁','Chen-En smiling in a suit, seated by a chair'),'width="1000" height="1500" fetchpriority="high"')}<span class="portrait-name">FAN.</span><span class="portrait-sticker">MAKE IDEAS<br>HAPPEN ${arrow}</span></div><div class="floating-note"><span>${star}</span><p>${t('理性分析，<br>也保有一點冒險。','Think clearly.<br>Stay a little adventurous.')}</p></div></div></section>
 <div class="identity-strip"><div class="container"><span>${t('財金的底子','FINANCIAL THINKING')}</span><span aria-hidden="true">✳</span><span>${t('跨域的好奇心','CROSS-DISCIPLINARY CURIOSITY')}</span><span aria-hidden="true">✳</span><span>${t('把事做好的執行力','IDEAS INTO ACTION')}</span><span aria-hidden="true">✳</span></div></div>
 <section class="section container" id="selected-work"><div class="section-heading"><div><p class="eyebrow">SELECTED WORK / 01—03</p><h2>${t('從問題出發，<br>把解法做出來。','Start with a problem.<br>Make something useful.')}</h2></div><div><p>${t('三個作品，三種跨域實踐。<br>從金融友善、日常理財，到健康服務。','Three projects, three ways to connect disciplines.<br>Accessible finance, money habits and wellbeing.')}</p><a class="text-link" href="works.html">${t('全部 7 個作品','All 7 projects')} ${arrow}</a></div></div><div class="project-grid">${projects.slice(0,3).map(card).join('')}</div></section>
 <section class="research-band"><div class="container research-feature"><div class="research-art" aria-hidden="true"><span class="mini-label">RESEARCH IN PROGRESS</span><div class="research-orbits"><span>ESG</span><span>HRP</span><i>+</i></div><span class="research-art-caption">DATA → MODEL → EVIDENCE</span></div><div><p class="eyebrow">A QUESTION WORTH EXPLORING</p><h2>${t('不只看報酬，<br>更想理解背後的風險。','Beyond returns.<br>Understand the risk.')}</h2><p>${t(`我的研究獲 115 年度國科會大專學生研究計畫核定補助 ${grant.amount}。我以台灣市值前 50 大公司為例，探討 ESG 傾斜與階層式風險平價（HRP）如何影響投資組合的風險與報酬。`,`The National Science and Technology Council (NSTC) approved ${grant.amount} for my 2026 undergraduate research project. I study how ESG tilting and hierarchical risk parity (HRP) affect risk and return across Taiwan’s 50 largest companies by market capitalization.`)}</p>
  <div class="research-links"><a class="text-link" href="research.html#nstc">${t('走進我的研究','Explore the research')} ${arrow}</a>${grantLink()}</div></div></div></section>
 <section class="section container"><div class="section-heading"><div><p class="eyebrow">EXPERIENCE MAKES THE DIFFERENCE</p><h2>${t('在團隊裡，<br>做連結與推進的人。','Connecting people.<br>Moving ideas forward.')}</h2></div><a class="text-link" href="about.html">${t('更多關於我','More about me')} ${arrow}</a></div><div class="experience-preview"><article><span class="step-no">01</span><h3>${t('把專業說清楚','Make the complex clear')}</h3><p>${t('從財報分析教學助理到研究協作，練習用清楚的結構，讓資訊被理解。','As a teaching and research assistant, I turn financial concepts and evidence into clear explanations.')}</p></article><article><span class="step-no">02</span><h3>${t('讓不同觀點合作','Connect different perspectives')}</h3><p>${t('擔任產品負責人、社團幹部與團隊財務長，在金融、技術與需求之間搭起橋梁。','Product ownership, student leadership and team finance connect my financial background with technology and people.')}</p></article><article><span class="step-no">03</span><h3>${t('把想法帶到現場','Put ideas to the test')}</h3><p>${t('累積黑客松、創業與公共政策競賽經驗，持續透過提案、原型與交流修正想法。','Hackathons, entrepreneurship and policy competitions give my ideas a place to be presented, discussed and refined.')}</p></article></div><div class="numbers-row"><div><strong>07</strong><span>${t('作品與原型','Projects & prototypes')}</span></div><div><strong>${awards.length}</strong><span>${t('精選競賽成果','Competition achievements')}</span></div><div><strong>01</strong><span>${t('國科會研究計畫通過','Approved NSTC project')}</span></div><a class="text-link" href="awards.html">${t('查看競賽歷程','See competition milestones')} ${arrow}</a></div></section>
 ${photoJournal()}
 `);

 write('works.html',t('作品集','Selected work'),`${heading('WORK / IDEAS IN PRACTICE',t('不同的問題，<br>同樣的<span class="ink-blue">實作精神</span>。','Different problems.<br>The same <span class="ink-blue">hands-on spirit.</span>'),t('從金融科技到社會創新。每一個作品，都記錄問題、團隊的解法，以及我的實際參與。','From fintech to social innovation. Each case explains the problem, our team’s approach and my contribution.'))}<section class="container section compact"><div class="filters" role="group" aria-label="${t('作品篩選','Filter projects')}">${[['all',t('全部作品','All work')],['finance',t('金融科技','Fintech')],['ai',t('AI 跨域應用','AI applications')],['inclusive',t('友善服務','Inclusive services')]].map(([v,l],i)=>`<button class="filter-button ${i===0?'active':''}" data-filter="${v}" aria-pressed="${i===0}">${l}</button>`).join('')}</div><p class="filter-count sr-only" aria-live="polite"></p><div class="project-grid" data-filter-grid>${projects.map(card).join('')}</div></section>`);

 for(const p of projects){const q=p[lang];write(`project-${p.id}.html`,q.name,`<section class="container project-heading"><a class="back-link" href="works.html">← ${t('所有作品','All work')}</a><div class="project-head-grid"><div><p class="eyebrow">${p.tags.join(' / ')}</p><h1>${q.name}</h1><p class="project-subtitle">${q.subtitle}</p></div><span class="project-year">${p.year}<span>${q.status}</span></span></div><div class="project-facts"><div><span>${t('我的角色','MY ROLE')}</span><p>${q.role}</p></div><div><span>${t('代表成果','HIGHLIGHT')}</span><p>${q.award}</p></div></div></section><section class="container project-stage ${p.color}"><div class="stage-copy"><span class="eyebrow">FROM IDEA TO INTERFACE</span><p>${q.summary}</p><div class="external-links">${p.links.map(([type,url])=>ext(url,({demo:t('開啟作品','Open demo'),code:t('技術文件','Technical documentation'),video:t('觀看影片','Watch video'),console:t('展示主控台','Demo console')})[type],'button white')).join('')}</div></div><div class="stage-phones">${p.image.map((im,i)=>img(im,q.name+' '+t('作品介面','interface')+' '+(i+1),'width="450" height="850"')).join('')}</div></section><section class="container section case-body"><aside class="case-index"><p class="eyebrow">THE STORY</p><a href="#problem">01 ${t('問題','The problem')}</a><a href="#approach">02 ${t('解法','The approach')}</a><a href="#contribution">03 ${t('我的參與','My contribution')}</a><a href="#outcome">04 ${t('成果與反思','Outcome & reflection')}</a></aside><div class="case-copy"><article id="problem"><span class="mini-label">01 / THE PROBLEM</span><h2>${t('從真實情境開始。','Start with a real situation.')}</h2><p>${q.problem}</p></article><article id="approach"><span class="mini-label">02 / THE APPROACH</span><h2>${t('把想法整理成可行的方向。','Turn the idea into a direction.')}</h2><p>${q.approach}</p></article><article id="contribution"><span class="mini-label">03 / MY CONTRIBUTION</span><h2>${t('這個作品裡，我做了什麼。','Where I contributed.')}</h2><ul class="contribution-list">${q.contributions.map(x=>`<li>${x}</li>`).join('')}</ul></article><article id="outcome"><span class="mini-label">04 / OUTCOME & REFLECTION</span><h2>${t('成果之外，帶走的能力。','The result, and what stayed with me.')}</h2><p>${q.outcome}</p><blockquote>${q.learning}</blockquote></article></div></section>${projectEvent(p.photo)}${projectDocuments(p.id)}<section class="container section next-project"><span class="eyebrow">KEEP EXPLORING</span><h2><a href="project-${projects[(projects.indexOf(p)+1)%projects.length].id}.html">${t('下一個作品：','Next: ')}${projects[(projects.indexOf(p)+1)%projects.length][lang].name} ${arrow}</a></h2><a class="text-link" href="works.html">${t('回到完整作品集','Back to all work')}</a></section>`,q.summary);}

 write('research.html',t('研究與探索','Research'),`${heading('RESEARCH / FINANCE MEETS EVIDENCE',t('讓每一個判斷，<br>都有<span class="ink-blue">依據</span>。','Give every conclusion<br>a basis in <span class="ink-blue">evidence.</span>'),t('關注永續金融、投資組合與資料分析。研究讓我練習把問題問清楚，也把模型的限制說清楚。','Sustainable finance, portfolios and data analysis. Research helps me ask clearer questions and communicate the limits of a model.'))}<section class="container section compact">
  <article class="research-paper" id="nstc" aria-labelledby="nstc-title">
   <div class="paper-label"><strong>${t('115 年度國科會大專學生研究計畫','2026 NSTC Undergraduate Research Project')}</strong><span class="status">${t('已核定 · 研究進行中','Approved · In progress')}</span></div>
   <h2 id="nstc-title">${en?esc(grant.en):esc(grant.zh).replace('：','：<br class="grant-break">')}</h2>
   <div class="grant-panel">
    <div class="grant-amount"><span>${t('核定補助金額','Approved funding')}</span><strong>${grant.amount}</strong>${grantLink('button primary')}</div>
    <dl class="grant-data">
     <div><dt>${t('計畫編號','Project ID')}</dt><dd>${grant.number}</dd></div>
     <div><dt>${t('研究學生','Student')}</dt><dd>${t('范振恩','Chen-En Fan (范振恩)')}</dd></div>
     <div><dt>${t('執行機關','Institution')}</dt><dd>${t('銘傳大學財務金融學系','Department of Finance, Ming Chuan University')}</dd></div>
     <div><dt>${t('指導教授','Advisor')}</dt><dd>${t('楊重任','Chung-Jen Yang')}</dd></div>
     <div><dt>${t('執行期間','Project period')}</dt><dd><time datetime="2026-07-01">${t('2026 年 7 月 1 日','Jul 1, 2026')}</time> ${t('至','–')} <time datetime="2027-02-28">${t('2027 年 2 月 28 日','Feb 28, 2027')}</time></dd></div>
    </dl>
   </div>
   <div class="paper-grid"><div><h3>${t('我在研究什麼','The question')}</h3><p>${t('探索 ESG 權重調整與階層式風險平價配置的結合，如何影響投資組合的永續特性、風險分散與績效。','How might ESG-based weight adjustments and HRP allocation jointly affect sustainability characteristics, diversification and portfolio performance?')}</p></div><div><h3>${t('我如何參與','My work')}</h3><p>${t('從問題界定、文獻整理、金融與 ESG 資料核對，到 Python 程式實作與模型建構，參與完整研究流程。','I participate in framing the question, reviewing literature, checking financial and ESG data, and implementing the model in Python.')}</p></div></div><div class="method-flow"><span>${t('資料與時間對齊','Data & time alignment')}</span><i>→</i><span>ESG Tilt + HRP</span><i>→</i><span>${t('風險與績效檢核','Risk & performance checks')}</span></div><p class="muted">${t('延伸研究方向：樣本外驗證、集中度與交易成本。此處呈現研究主題與方法，不將初步回測視為未來報酬保證。','Further directions include out-of-sample validation, concentration and trading costs. This page presents the research question and method, not a promise of future returns.')}</p></article><article class="research-paper secondary"><div class="paper-label"><span class="mini-label">CONFERENCE / 2026</span><span>${t('共同研究','Collaborative research')}</span></div><h2>${t('法人董事參與對公司<br>ESG 表現之影響','Corporate Director Participation<br>and Firms’ ESG Performance')}</h2><p>${t('參與 2026 管理與創新學術研討會發表。以研究助理身分協助資料整理、文獻彙整、論文準備與成果表達。','Presented at the 2026 Management and Innovation Academic Conference. As a research assistant, I supported data organization, literature review, paper preparation and research communication.')}</p><div class="research-stats"><div><strong>910</strong><span>${t('家上市公司','listed companies')}</span></div><div><strong>7,703</strong><span>${t('筆公司年度觀察值','firm-year observations')}</span></div><div><strong>2016–24</strong><span>${t('研究期間','study period')}</span></div></div><p class="muted">${t('共同作者：邱麗卿、范振恩、張郁晴、周妤軒、何苡杉。資料與研究範圍依論文摘要。','Co-authors: Li-Ching Chiu, Chen-En Fan, Yu-Qing Zhang, Yu-Hsuan Chou and Yi-Shan He. Scope and sample counts follow the paper abstract.')}</p></article></section>`);

 const awardGroups=[
  {id:'highlights',title:t('黑客松與前三名','Hackathons & top-three finishes'),items:[],
   icon:'<path d="M6 3h12v5c0 4-2.5 7-6 7S6 12 6 8V3ZM6 5H2v1a6 6 0 0 0 5 6m11-7h4v1a6 6 0 0 1-5 6M12 15v4m-4 2h8"/>'},
  {id:'other-competitions',title:t('其他競賽成果','Other competitions'),items:[],
   icon:'<circle cx="12" cy="9" r="6.5"/><path d="m8 14-2 7 6-2.8 6 2.8-2-7M9.5 9l1.7 1.7 3.3-3.4"/>'}
 ];
 // Keep one entry per result, including hackathons with a podium finish.
 for(const award of awards){
  const [, ,name,result]=award;
  const featured=/黑客松|hackathon/i.test(name)||/^第[一二三]名(?:\s|$)/.test(result);
  awardGroups[featured?0:1].items.push(award);
 }
 const awardCount=n=>en?`${n} ${n===1?'result':'results'}`:`${n} 筆`;
 const awardIcon=group=>`<span class="award-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${group.icon}</svg></span>`;
 let awardIndex=0;
 const awardMedia=name=>{
  const memory=awardMemory(name),cert=awardCertificates[name];
  if(!cert)return memory;
  const original=pre+(cert.pdf?'docs/'+cert.pdf:'assets/'+cert.preview),alt=en?cert.altEn:cert.altZh;
  const image=img(cert.preview,alt,`width="${cert.width}" height="${cert.height}" ${memory?'loading="lazy" ':''}decoding="async"`);
  if(!memory){
   const related=cert.series&&competitionPages.find(item=>item.certificate?.series===cert.series&&item.certificate!==cert);
   const [year,month,day]=cert.date.split('-').map(Number);
   const issued=t(`${year} 年 ${month} 月${day?' '+day+' 日':''}`,
    new Date(Date.UTC(year,month-1,day||1)).toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:day?'numeric':undefined,year:'numeric'}));
   const openLabel=cert.pdf?t('查看獎狀原檔（PDF）','Open certificate (PDF)'):t('查看獎狀原圖','Open full-size certificate');
   return `<figure class="award-certificate solo-certificate${cert.height>cert.width?' portrait':''}" id="${cert.id}-certificate">
    ${image}
    <figcaption>
     <span class="mini-label">${cert.label}</span>
     <h2>${t(`${cert.team} 團隊`,`Team ${cert.team}`)}</h2>
     <p>${cert[lang]}</p>
     <time datetime="${cert.date}">${issued}</time>
     ${ext(original,openLabel,'button primary')}
    </figcaption>
   </figure>${related?`<div class="related-track"><a class="text-link" href="${related.page}.html">${t('另看','Also view')} ${related.certificate[lang]} ${arrow}</a></div>`:''}`;
  }
  return `<div class="award-media">${memory}
   <figure class="award-certificate" id="${cert.id}-certificate">
    ${image}
    <figcaption><span class="mini-label">AWARD CERTIFICATE</span>
     <p>${t(`${cert.team} 團隊｜${cert.zh}`,`Team ${cert.team} · ${cert.en}`)}</p>
     ${ext(original,t('查看獎狀（PDF 第 2 頁）','View certificate (PDF, p. 2)'))}
    </figcaption>
   </figure></div>`;
 };
 const certificateIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 8h10M7 12h3"/><circle cx="15.5" cy="15" r="3.5"/><path d="m13 18-.6 4 3.1-1.5 3.1 1.5-.6-4"/></svg>';
 const eventIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m3 18 5-4 4 3 5-6 4 4"/></svg>';
 const awardLinks=(name,title,item)=>{
  const group=documentGroups.find(g=>g.award===name);
  if(!item&&!group)return '';
  const visit=item?`<a class="award-visit" href="${item.page}.html" aria-label="${esc(title+' · '+mediaLabel(item))}">${item.file?eventIcon:certificateIcon}${mediaLabel(item)} ${arrow}</a>`:'';
  const documents=group?`<div class="award-files">
   <span class="file-group-name">${esc(group[lang])}</span>
   ${group.files.map(file=>ext(documentHref(file),`<span class="file-type">PDF</span>${esc(file[lang])}`,'award-file')).join('')}
  </div>`:'';
  return `<div class="award-links">${visit}${documents}</div>`;
 };
 const awardRow=([year,cat,zhN,zhR,enN,enR])=>{
  const item=competitionPages.find(entry=>entry.award[2]===zhN),title=t(zhN,enN);
  return `<article class="award-row" data-category="${cat}"${item?` id="${item.anchor}"`:''}>
  <span class="award-index" aria-hidden="true">${String(++awardIndex).padStart(2,'0')}</span><span class="award-year">${year}</span>
  <h3>${esc(title)}</h3><span class="award-result">${esc(t(zhR,enR))}</span>
  ${awardLinks(zhN,title,item)}</article>`;
 };
 for(const {award,page,anchor} of competitionPages){
  const [year,cat,zhN,zhR,enN,enR]=award;
  const title=t(zhN,enN),result=t(zhR,enR);
  const category={ai:'AI',business:t('創業與商務','Business'),finance:t('金融','Finance'),social:t('社會創新','Social innovation')}[cat];
  write(`${page}.html`,title,`<article class="container event-detail">
   <a class="back-link" href="awards.html#${anchor}">← ${t('回到競賽列表','Back to competitions')}</a>
   <header class="event-heading">
    <div class="event-meta"><span class="mini-label">${year} / ${category}</span><span class="event-result">${esc(result)}</span></div>
    <h1>${esc(title)}</h1>
   </header>
   ${awardMedia(zhN)}${awardDocuments(zhN)}
  </article>`,`${year} · ${title} · ${result}`);
 }
 const awardGroup=group=>`<section class="award-group" id="${group.id}" aria-labelledby="${group.id}-title" tabindex="-1">
  <header class="award-group-head"><h2 id="${group.id}-title">${group.title}</h2>
   <span class="group-count" data-count-for="${group.id}">${awardCount(group.items.length)}</span>
   <a href="#award-filters">${t('回到篩選','Back to filters')} <span aria-hidden="true">↑</span></a>
  </header>
  <div class="awards-list" data-filter-grid>${group.items.map(awardRow).join('')}</div>
 </section>`;
 write('awards.html',t('競賽與里程碑','Awards & milestones'),`
  <div class="container page-heading award-hero">
   <div><p class="eyebrow">MILESTONES / LEARNING BY DOING</p>
    <h1>${t('把想法帶上場，<br>把經驗<span class="ink-blue">帶回來</span>。','Take ideas into the arena.<br>Bring the <span class="ink-blue">learning back.</span>')}</h1>
    <p class="intro">${t(`${awards.length} 筆成果，橫跨 AI、金融、創業與社會創新。`,`${awards.length} competition results across AI, fintech, entrepreneurship and social innovation.`)}</p>
   </div>
   <nav class="award-jumps" aria-label="${t('跳至競賽分類','Jump to competition group')}">
    ${awardGroups.map(group=>`<a href="#${group.id}" data-jump-to="${group.id}">${awardIcon(group)}
     <span class="jump-label">${group.title}</span><span data-count-for="${group.id}">${awardCount(group.items.length)}</span>
     <span class="jump-arrow" aria-hidden="true">↓</span></a>`).join('')}
   </nav>
  </div>
  <div class="container section compact">
   <div class="award-toolbar" id="award-filters" tabindex="-1">
    <div class="filters" role="group" aria-label="${t('篩選競賽領域','Filter by field')}">${[['all',t('全部','All')],['ai','AI'],['finance',t('金融','Finance')],['business',t('創業與商務','Business')],['social',t('社會創新','Social innovation')]].map(([v,l],i)=>`<button class="filter-button ${i===0?'active':''}" data-filter="${v}" aria-pressed="${i===0}">${l}</button>`).join('')}</div>
    <span class="award-count" aria-live="polite">${t('共 ','')}${awardCount(awards.length)}</span>
   </div>
   ${awardGroups.map(awardGroup).join('')}
   <p class="muted small section-note">${t('競賽名稱與名次依個人履歷整理；英文為說明性翻譯。更多作品背景可至作品集查看。','Competition names and results follow my résumé. English names are descriptive translations. Visit the portfolio for project context.')}</p>
  </div>`);

 write('about.html',t('關於范振恩','About Chen-En'),`${heading('ABOUT / THE PERSON BEHIND THE WORK',t('理性一點。<br>也<span class="ink-blue">熱血一點</span>。','A clear head.<br>A <span class="ink-blue">hands-on heart.</span>'),t('叫我 Fan 就好。我是范振恩 Chen-En Fan，喜歡分析，也喜歡和人一起把事情做好。','Call me Fan. I’m Chen-En Fan, and I enjoy analysis and working with people to make things happen.'))}<section class="container about-intro"><div class="about-photo">${img('chenen-casual.webp',t('范振恩穿著休閒襯衫，微笑回望鏡頭','Chen-En in a casual shirt, smiling toward the camera'),'width="1000" height="1500" fetchpriority="high"')}<span class="photo-caption">FINANCE MIND. CURIOUS SOUL.</span></div><div><p class="eyebrow">A LITTLE ABOUT ME</p><h2>${t('在財金與科技之間，<br>找到可以實踐的連結。','Finding practical connections<br>between finance and technology.')}</h2><p>${t('我目前就讀銘傳大學財務金融學系，預計 2027 年 6 月畢業，並預計於同年 8 月進入國立中正大學金融科技碩士學位學程。','I study Finance at Ming Chuan University, expecting to graduate in June 2027. I plan to begin the Financial Technology master’s program at National Chung Cheng University in August 2027.')}</p><p>${t('大學期間，我把財務分析、投資管理與企業財務的基礎，帶進研究計畫、AI 服務提案和學生組織。比起只停留在想法，我更喜歡釐清問題、安排分工，再和夥伴一起往前推進。','During university, I have brought financial analysis, investment and corporate-finance thinking into research, AI service proposals and student organizations. I like clarifying problems, coordinating responsibilities and moving forward together.')}</p><div class="tag-cloud">${skills.map(s=>`<span>${s}</span>`).join('')}</div></div></section>${wordCloudSection()}<section class="container section"><div class="section-heading"><div><p class="eyebrow">EXPERIENCE / PEOPLE & PRACTICE</p><h2>${t('在不同角色裡，<br>累積同一份執行力。','Different roles.<br>A consistent drive to deliver.')}</h2></div></div>${timeline(true)}</section><section class="life-band"><div class="container life-grid"><div><p class="eyebrow">BEYOND THE DESK</p><h2>${t('球場上，也在學合作。','Teamwork continues<br>off the screen.')}</h2><p>${t('羽球社副社長、C 級羽球教練、宿舍自治與班級活動。課外的投入讓我練習觀察需求、耐心溝通，也學會在有限資源下排出優先順序。','Badminton club leadership, a Level C coaching qualification, dormitory governance and class activities have taught me to listen, communicate patiently and prioritize with limited resources.')}</p></div>${img('campus.jpg',t('學生自治活動合影','Student association activity'),'loading="lazy"')}</div></section><section class="container section"><p class="eyebrow">EDUCATION / THE NEXT CHAPTER</p><h2>${t('持續學習，繼續往前。','Keep learning. Keep moving.')}</h2>${education()}</section>`);

 write('resume.html',t('履歷總覽','Résumé'),`${heading('RÉSUMÉ / AT A GLANCE',t('范振恩 <span class="ink-blue">Chen-En Fan</span>','Chen-En Fan <span class="ink-blue">范振恩</span>'),t('財務金融 × AI 產品規劃 × 永續投資研究','Finance × AI product planning × Sustainable-investment research'))}<section class="container resume-actions"><button class="button primary print-button">${t('列印／另存 PDF','Print / Save as PDF')} <span aria-hidden="true">↓</span></button>${ext(person.linkedin,'LinkedIn')}<a class="text-link" href="mailto:${person.email}">${person.email}</a></section><div class="container resume-body"><section><h2>${t('個人簡介','Profile')}</h2><p>${t('具備財務金融背景，透過研究計畫、跨域競賽、產品提案與學生組織，累積資料分析、產品規劃及團隊協調經驗。關注金融資訊如何被理解，以及科技如何降低服務門檻。','A Finance student with experience in academic research, interdisciplinary competitions, product proposals and student leadership. Interested in making financial information understandable and digital services more accessible.')}</p></section><section><h2>${t('教育背景','Education')}</h2>${education()}</section><section><h2>${t('工作與領導經驗','Experience & leadership')}</h2>${timeline()}</section><section><h2>${t('研究與代表作品','Research & selected projects')}</h2><div class="resume-projects">${projects.slice(0,3).map(p=>`<article><h3><a href="project-${p.id}.html">${p[lang].name} ${arrow}</a></h3><p>${p[lang].role} · ${p[lang].award}</p></article>`).join('')}<article><h3><a href="research.html#nstc">ESG Tilt × HRP ${arrow}</a></h3><p>${t(`115 年度國科會大專學生研究計畫獲核定補助 ${grant.amount}。參與 2026 管理與創新學術研討會發表。`,`The NSTC approved ${grant.amount} for my 2026 undergraduate research project. I also contributed to a presentation at the 2026 Management and Innovation Academic Conference.`)}</p>${grantLink('grant-resume-link')}</article></div></section><section><h2>${t('技能與工具','Skills & tools')}</h2><div class="tag-cloud">${[...skills,'Microsoft Excel','Microsoft PowerPoint','Google Analytics','Codex','ChatGPT','Gemini','Claude Code','n8n'].map(s=>`<span>${s}</span>`).join('')}</div></section><section><h2>${t('專業證照','Certifications')}</h2><ul class="cert-list">${certifications.map(c=>`<li>${c[en?1:0]}</li>`).join('')}</ul></section><section><h2>${t('培訓與學習','Training & learning')}</h2><ul class="contribution-list"><li>${t('2025 櫃買中心大專生證券菁英種子培育營','2025 Taipei Exchange securities training camp for university students')}</li><li>${t('2025 教育部青年發展署創創工作坊','2025 Youth Development Administration entrepreneurship workshop')}</li><li>${t('113 學年度第二學期書卷獎','Academic Excellence Award · Second semester, 2024–2025')}</li></ul></section><a class="button outline" href="awards.html">${t(`查看全部 ${awards.length} 筆競賽成果`,`View all ${awards.length} competition achievements`)} ${arrow}</a></div>`);
}

fs.writeFileSync(path.join(root,'assets','favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#244de8"/><text x="20" y="45" font-family="Arial,sans-serif" font-weight="bold" font-size="38" fill="#fff">F</text><circle cx="52" cy="13" r="6" fill="#d8f36a"/></svg>');
fs.writeFileSync(path.join(root,'.nojekyll'),'');
const names=['index','works','research','awards','about','resume',...competitionPages.map(item=>item.page),...projects.map(p=>'project-'+p.id)];
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${names.flatMap(n=>['','en/'].map(l=>`<url><loc>${person.base}${l}${n==='index'?'':n+'.html'}</loc></url>`)).join('')}</urlset>`);
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${person.base}sitemap.xml\n`);
console.log(`Generated ${names.length*2} bilingual pages.`);

for (const lang of ['zh','en']) fs.writeFileSync(path.join(root,'assets',`fan-wordcloud-${lang}.svg`),fanWordCloud(lang));
