// Editable typography for Fan's personal word cloud. Keywords are drawn from
// the portfolio's research, product planning and team experience.
const words = [
  ['持續好奇','Stay curious',360,62,36,30,'blue'],
  ['願意嘗試','Try new things',525,103,27,22,'muted'],
  ['研究精神','Research minded',190,110,28,22,'muted'],
  ['跨域思考','Cross disciplines',330,157,55,36,'ink'],
  ['金融科技','FinTech',580,162,32,30,'blue'],
  ['理性分析','Think clearly',222,230,62,43,'blue'],
  ['行動力','Take action',525,233,64,43,'ink'],
  ['財金底子','Finance mind',140,292,31,25,'muted'],
  ['Fan','Fan',360,326,108,108,'blue'],
  ['產品規劃','Product thinking',570,297,35,24,'coral'],
  ['有條理','Organized',110,352,28,23,'muted'],
  ['團隊協作','Teamwork',240,400,57,52,'ink'],
  ['解決問題','Solve problems',525,386,46,31,'blue'],
  ['同理心','Empathy',600,440,30,24,'coral'],
  ['把想法做出來','Make ideas happen',320,468,55,40,'coral'],
  ['資料說話','Let data speak',160,528,32,24,'blue'],
  ['重視細節','Care for details',370,534,38,28,'ink'],
  ['永續金融','Sustainable finance',562,503,29,20,'muted'],
  ['使用者思維','Think of users',285,588,37,30,'blue'],
  ['有責任感','Own the work',530,570,30,24,'muted'],
  ['持續學習','Keep learning',420,628,26,24,'blue']
];
const colors={blue:'#244de8',ink:'#17243e',coral:'#c65338',muted:'#526b85'};
export function fanWordCloud(lang='zh') {
  const en=lang==='en';
  const title=en?'Fan, in a few words':'Fan 的文字雲';
  const description=(en?'Keywords drawn from my research, projects and experience: ':'從我的研究、作品與經歷整理出的關鍵字：')+words.map(w=>w[en?1:0]).join(en?', ':'、');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="650" viewBox="0 0 720 650" role="img" aria-labelledby="fan-cloud-title fan-cloud-description" lang="${en?'en':'zh-Hant'}"><title id="fan-cloud-title">${title}</title><desc id="fan-cloud-description">${description}</desc><rect width="720" height="650" rx="24" fill="#fffefa"/><ellipse cx="360" cy="290" rx="110" ry="55" fill="#e9f5b8" transform="rotate(-8 360 290)"/><g font-family="Arial, 'Microsoft JhengHei', 'PingFang TC', 'Noto Sans CJK TC', sans-serif" text-anchor="middle" font-weight="750">${words.map(([zh,english,x,y,zhSize,enSize,color])=>`<text x="${x}" y="${y}" font-size="${en?enSize:zhSize}" fill="${colors[color]}"${zh==='Fan'?' font-weight="900" letter-spacing="-5"':''}>${en?english:zh}</text>`).join('')}</g></svg>`;
}
