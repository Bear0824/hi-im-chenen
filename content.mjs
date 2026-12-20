export const person = {
  email: 'crazyfanbear@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chen-en-fan-103279393/',
  github: 'https://github.com/Bear0824',
  base: 'https://bear0824.github.io/hi-im-chenen/'
};

export const projects = [
  {
    id:'tapable', color:'blue', category:'inclusive', year:'2026', image:['tapable-1.jpg','tapable-2.jpg'], photo:'buildmode-team.jpg',
    tags:['ACCESSIBILITY','FINTECH','NFC'],
    zh:{name:'TapAble', subtitle:'讓數位服務，人人都能自主使用。', role:'專案統籌・財務策略・金融合規規劃', award:'BUILDMODE 黑客松第二名',
      summary:'從視障者的操作痛點出發，結合 NFC 與語音導引，探索無須更換機台硬體的無障礙服務。',
      problem:'ATM、醫療與公共自助機台愈來愈普及，視障者卻可能在辨識介面與確認操作結果時遇到障礙。如何利用使用者已有的手機，讓操作更獨立、也讓導入更可行？',
      approach:'團隊以零硬體改造為方向，結合 NFC、語音導引與手機原生無障礙功能，設計跨場域的機台操作流程。不同競賽階段持續探索使用情境、介面回饋與導入模式。',
      contributions:['參與專案統籌、功能規劃及使用者訪談，將需求整理成可討論的產品流程。','負責財務策略、收益結構與商業化可行性分析，評估金融場域的導入條件。','參與資訊安全與 ISO 27001 導入規劃，將便利性、隱私與金融友善納入提案。'],
      outcome:'於 2026 臺灣未來祭 BUILDMODE GEN-AI HACKATHON 獲第二名，賽事共 300 組參賽。作品仍以提案與原型呈現；資訊安全內容為導入規劃，並非已取得認證。',
      learning:'讓科技可及，也要讓商業模式與導入條件說得清楚。', status:'團隊提案與互動原型'},
    en:{name:'TapAble',subtitle:'Independent access to everyday digital services.',role:'Project coordination · Finance strategy · Compliance planning',award:'2nd place · BUILDMODE Hackathon',
      summary:'An accessibility concept combining NFC and voice guidance to help people with visual impairments use public kiosks without replacing their hardware.',
      problem:'ATMs, healthcare kiosks and other self-service machines can create barriers when users cannot read their interfaces or confirm an action. How could a familiar smartphone make these services more accessible?',
      approach:'The team explored a software-led approach combining NFC, voice guidance and native smartphone accessibility. We refined use cases, feedback flows and adoption models through competition proposals and prototypes.',
      contributions:['Contributed to project coordination, feature planning and user interviews.','Developed financial strategy, revenue structure and commercial feasibility considerations for financial-service settings.','Participated in information-security and ISO 27001 adoption planning, considering privacy alongside convenience.'],
      outcome:'Second place among 300 teams in the 2026 BUILDMODE GEN-AI HACKATHON. This work is a team proposal and prototype. Security standards are part of adoption planning, not a claim of certification.',
      learning:'Accessibility is stronger when the implementation conditions and business model are equally clear.',status:'Team proposal & interactive prototype'},
    links:[['demo','https://a96020183.github.io/tapable-demo/start/'],['code','https://github.com/a96020183/tapable_sep'],['video','https://youtu.be/AtMjXhrwr38']]
  },
  {
    id:'financept',color:'mint',category:'finance',year:'2025–2026',image:['financept-1.jpg','financept-2.jpg'],photo:'financept-team.jpg',tags:['FINTECH','AI COACH','PRODUCT'],
    zh:{name:'FinancePT',subtitle:'把日常消費，變成理財的起點。',role:'隊長・產品負責人',award:'AI 金融科技創新創意競賽佳作',
      summary:'整合智能選卡、語音記帳與 AI 理財教練，將金融知識轉化為日常可理解的行動。',
      problem:'年輕族群想開始理財，卻不容易持續記錄與理解自己的財務狀況。單純顯示數字，還不足以幫助使用者建立習慣。',
      approach:'以「理解、行動、回饋」為產品循環，規劃信用卡選擇、語音記帳、金融人格分析、財務健康指標及金融素養內容，讓消費紀錄能連結到清楚的下一步。',
      contributions:['統籌產品定位、使用者需求及開發優先順序。','規劃金融邏輯、財務健康指標與 Financial MBTI 概念模型。','整合商業模式與法規遵循考量，探索金融教育與服務模組化的可能。'],
      outcome:'獲 2025 AI 金融科技創新創意競賽佳作，賽事共 203 組參賽；亦獲臺北科技大學育成中心推薦參加 U-Start 計畫。展示內容為產品原型與服務規劃。',
      learning:'金融資訊的價值，來自它能否被理解並轉化成行動。',status:'產品提案與展示原型'},
    en:{name:'FinancePT',subtitle:'Make everyday spending a starting point for financial habits.',role:'Team lead · Product owner',award:'Honorable mention · AI FinTech competition',
      summary:'A personal-finance concept bringing together smart card selection, voice expense logging and an AI coach.',
      problem:'Young adults may want to manage money but struggle to understand their finances and maintain consistent habits. A dashboard alone does not close that gap.',
      approach:'The proposed product connects understanding, action and feedback through card selection, expense logging, financial-personality analysis, financial-health indicators and financial-literacy content.',
      contributions:['Led product positioning, user requirements and development priorities.','Planned financial logic, financial-health indicators and the Financial MBTI concept model.','Integrated business-model and regulatory considerations, including possible modular services.'],
      outcome:'Honorable mention among 203 teams in the 2025 AI FinTech Innovation and Creativity Competition. Recommended by the National Taipei University of Technology incubation center for U-Start. Presented as a prototype and service proposal.',
      learning:'Financial information creates value when people can understand it and act on it.',status:'Product proposal & demo prototype'},
    links:[['demo','https://smart-spend-buddy-36.lovable.app/card-selector']]
  },
  {
    id:'nutrition',color:'orange',category:'ai',year:'2026',image:['nutrition-1.jpg','nutrition-2.png'],photo:'nutrition-team.jpg',tags:['HEALTHTECH','AI','BUSINESS MODEL'],
    zh:{name:'贏養複利計畫',subtitle:'把複利思維，帶進健康管理。',role:'團隊財務長・健康資產指標規劃',award:'Healthy×Happy 全國第一名',
      summary:'以 AI 生理資產導航為概念，探索體組成數據如何轉化為持續的健康管理行動。',
      problem:'使用者取得了 InBody 等生理數據，卻未必知道如何把數字轉化成日常飲食與長期目標。',
      approach:'團隊規劃串聯體組成數據、穿戴裝置與 AI，透過健康資產指標、動態營養建議及共學內容，建立從資料監測到行為導航的服務概念。',
      contributions:['擔任團隊財務長，將資產配置與複利思維延伸到健康管理。','參與生理行為指紋、健康資產評級與體組成追蹤指標的規劃。','協助設計長期目標與商業提案，整理建議所需的實證與倫理考量。'],
      outcome:'於 2026 第十屆全國大專校院 Healthy×Happy 創新創業競賽獲第一名，賽事共 90 組參賽。作品呈現服務提案與原型，並非臨床成效宣稱。',
      learning:'跨領域不是換一套名詞，而是把專業邏輯轉成別人用得上的服務。',status:'健康服務提案與原型'},
    en:{name:'Nutrition Compounding',subtitle:'Bring a compounding mindset to everyday wellbeing.',role:'Team CFO · Health-asset indicator planning',award:'1st place · Healthy×Happy',
      summary:'A proposed AI health-navigation service translating body-composition data into understandable, sustained actions.',
      problem:'Access to body-composition measurements does not automatically tell users how to connect those numbers with daily routines and long-term goals.',
      approach:'The team proposed connecting body-composition data, wearables and AI with health-asset indicators, personalized guidance and learning content.',
      contributions:['Served as team CFO and applied asset-allocation and compounding concepts to service planning.','Helped define health-asset ratings, behavioral profiles and body-composition tracking indicators.','Contributed to long-term goals, business planning and evidence and ethics considerations.'],
      outcome:'First place among 90 teams in the 2026 Healthy×Happy National College Innovation and Entrepreneurship Competition. A service proposal and prototype, not a claim of clinical efficacy.',
      learning:'Cross-disciplinary work means making the logic of one field useful in another.',status:'Health-service proposal & prototype'},
    links:[['demo','https://nutrition-demo-nine.vercel.app/']]
  },
  {
    id:'family',color:'lavender',category:'inclusive',year:'2026',image:['family-1.jpg','family-2.jpg'],photo:'family-team.jpg',tags:['GENERATIVE AI','LINE','SERVICE DESIGN'],
    zh:{name:'親盈翻譯機',subtitle:'讓科技成為親情的橋梁。',role:'團隊 CEO・需求研究・產品規劃',award:'解決未來問題能力競賽佳作',summary:'以 LINE 為入口，透過語音與生成式 AI，降低長輩的數位焦慮與跨世代溝通門檻。',problem:'打字不便、網路用語陌生與操作焦慮，可能讓長輩更難分享生活，也更難參與家人的數位日常。',approach:'規劃生活明信片、世代用語解碼、防詐檢測與數位小幫手，將多模態辨識、語音輸入與使用者確認流程放進熟悉的 LINE 情境。',contributions:['統籌產品定位與功能規劃，參與長輩與子女的雙向需求調查。','將需求洞察轉化為語音輸入、簡化分享與確認流程。','與團隊整合 AI 應用情境、商業提案與隱私考量。'],outcome:'於 2026 第四屆解決未來問題能力競賽獲佳作，賽事共 88 組參賽。',learning:'好的 AI 服務，可以協助人與人互動，而非取代關係。',status:'團隊服務提案與原型'},
    en:{name:'Family Bridge',subtitle:'Let technology bring generations closer.',role:'Team CEO · User research · Product planning',award:'Honorable mention · Future Problem-Solving',summary:'A LINE-based concept using voice and generative AI to reduce digital anxiety and support intergenerational communication.',problem:'Typing difficulties, unfamiliar online language and complex interfaces can make it harder for older adults to share everyday life.',approach:'The proposal combines life postcards, slang explanations, suspicious-message checks and a digital assistant with voice input and confirmation flows.',contributions:['Led product positioning and feature planning, drawing on research with older adults and their children.','Translated needs into simpler sharing, voice input and confirmation flows.','Collaborated on AI use cases, business planning and privacy considerations.'],outcome:'Honorable mention among 88 teams in the 2026 4th Future Problem-Solving Competition.',learning:'AI can support human connection without replacing it.',status:'Team service proposal & prototype'},
    links:[['demo','https://frontend-zeta-blue-64.vercel.app/']]
  },
  {
    id:'pause',color:'pink',category:'ai',year:'2026',image:['pause-1.jpg','pause-2.jpg'],tags:['MEDIA LITERACY','INTERACTIVE MVP','RESEARCH'],
    zh:{name:'慢一拍',subtitle:'在下判斷前，留一點思考空間。',role:'議題研究・資料分析・互動提案',award:'151 筆網路評論分析',summary:'把社群情緒與資訊識讀議題，轉化為一場關於選擇與後果的互動體驗。',problem:'片段資訊容易引發情緒，人們可能在資訊不足時自行補完故事，迅速形成判斷。',approach:'團隊分析 151 筆網路評論，整理「片段資訊 → 情緒推論 → 補完故事 → 形成判斷」的歷程，再設計互動式 MVP，讓使用者看見選擇帶來的後果。',contributions:['參與議題發想、網路評論蒐集與分析。','整理使用者需求與情緒判斷形成的關聯。','協助將分析轉化為互動 MVP、教育情境與提案內容。'],outcome:'完成互動式 MVP 與應用情境規劃，可作為媒體識讀與校園討論的探索方向。',learning:'把複雜議題變成可以體驗的問題，讓反思有機會發生。',status:'互動式 MVP'},
    en:{name:'A Moment Before',subtitle:'Make room for thought before judgment.',role:'Issue research · Data analysis · Interactive proposal',award:'151 online comments analyzed',summary:'An interactive exploration of emotional judgment, fragmented information and the consequences of our choices.',problem:'Fragmented information can trigger emotions and lead people to fill in missing details before forming a judgment.',approach:'The team analyzed 151 online comments, mapped a judgment-formation sequence and translated it into an interactive MVP about choices and consequences.',contributions:['Contributed to topic exploration, comment collection and analysis.','Connected user needs with patterns in emotional judgment.','Helped translate findings into the MVP, educational scenarios and proposal.'],outcome:'An interactive MVP and proposed applications in media literacy and classroom discussion.',learning:'An experience can make a complex social question easier to examine.',status:'Interactive MVP'},
    links:[['demo','https://echo-case-chi.vercel.app/']]
  },
  {
    id:'d8',color:'yellow',category:'inclusive',year:'2026',image:['d8-1.png','d8-2.jpg'],tags:['FRAUD PREVENTION','AI','TELECOM'],
    zh:{name:'第八秒',subtitle:'讓風險提醒，更早被聽見。',role:'商業模式・財務可行性・金融防詐情境',award:'來電風險分級概念',summary:'將來電風險訊號轉成綠、黃、紅分級與語音提醒，探索高齡友善的防詐服務。',problem:'高齡使用者可能難以判斷電話中的風險訊號，額外安裝與操作 App 也會增加使用門檻。',approach:'提案採電信網路側設計，整合風險訊號為 0–100 分與三級警示，並規劃結合語音辨識與語言模型，提供情境化的風險提醒。',contributions:['參與市場定位、收費模式與商業化可行性分析。','規劃金融防詐情境與高齡族群的加強保護需求。','協助評估 AI 與電信服務整合的實際應用價值。'],outcome:'完成服務概念、Demo 與主控台展示。作品為提案與原型，未宣稱已部署於電信商正式網路。',learning:'風險訊號只有被及時理解，才可能協助使用者做出選擇。',status:'服務概念與 Demo'},
    en:{name:'The Eighth Second',subtitle:'Make risk warnings easier to hear, earlier.',role:'Business model · Financial feasibility · Fraud scenarios',award:'Risk-tiered call warning concept',summary:'A proposal translating call-risk signals into green, yellow and red tiers with accessible voice warnings.',problem:'Older adults may struggle to interpret risk signals during calls, while an additional app introduces further friction.',approach:'The network-side concept combines risk signals into a 0–100 score and three warning tiers, with proposed speech recognition and language-model support.',contributions:['Contributed to market positioning, pricing and commercial feasibility.','Planned financial-fraud scenarios and additional protection for older users.','Evaluated the potential value of connecting AI and telecom services.'],outcome:'A service concept, demo and console. This prototype is not represented as a deployed telecom service.',learning:'Risk signals are useful when people can understand them in time.',status:'Service concept & demo'},
    links:[['demo','https://a96020183.github.io/d8-demo/'],['console','https://a96020183.github.io/d8-demo/console.html']]
  },
  {
    id:'market',color:'blue',category:'finance',year:'2026',image:['market-1.jpg','market-2.jpg'],tags:['FINTECH','TAIWAN EQUITIES','DATA'],
    zh:{name:'盤勢研判',subtitle:'用數據，建立自己的投資判斷。',role:'平台架構・財務指標・分析邏輯規劃',award:'財金理論的數位實作',summary:'整合基本面、技術面與重大訊息，將分散的台股資訊整理成有脈絡的研究線索。',problem:'投資研究需要來回核對不同來源的資訊；指標、成本與比較基準若缺乏整合，就不容易形成系統化的判斷。',approach:'規劃個股健檢、標的比較、條件選股、交易成本與歷史試算、模擬交易等功能，支持使用者建立自主的研究流程。',contributions:['參與平台架構規劃與財務指標設計。','將基本面分析、選股邏輯與交易成本概念融入功能。','探索投資績效與市場資訊的數位呈現方式。'],outcome:'完成台股投資分析平台展示，將課堂金融知識轉化為可操作的研究工具。',learning:'比起單一答案，更重視判斷背後的資料、邏輯與限制。',status:'投資研究平台展示'},
    en:{name:'Market Lens',subtitle:'Build an investment view from evidence.',role:'Platform planning · Financial metrics · Analysis logic',award:'Finance theory in a digital tool',summary:'A Taiwan-equity research platform bringing fundamentals, technical indicators and official disclosures into a structured workflow.',problem:'Research often requires moving between disconnected sources. Without a consistent view of metrics, costs and comparison criteria, decisions can become fragmented.',approach:'The platform explores stock checks, comparisons, screening, cost calculations, historical scenarios and paper trading.',contributions:['Contributed to platform architecture and financial-metric design.','Translated fundamental analysis, screening and trading costs into features.','Explored ways to present investment performance and market information.'],outcome:'A working platform demonstration connecting financial knowledge with a digital research workflow.',learning:'The evidence, logic and limitations behind a view matter more than a single answer.',status:'Investment-research platform demo'},
    links:[['demo','https://pan-shi-yan-pan.vercel.app/']]
  }
];

export const awards = [
 [2026,'ai','ASUS UGen AI League 創新黑客松','最佳創新獎','ASUS UGen AI League Innovation Hackathon','Best Innovation Award'],
 [2026,'ai','和泰 AI 黑客松','第三名','Hotai AI Hackathon','3rd place'],
 [2026,'ai','NASA 黑客松城市賽','金牌獎','NASA Hackathon · City competition','Gold award'],
 [2026,'ai','臺灣未來祭 BUILDMODE GEN-AI HACKATHON','第二名 · 300 組','BUILDMODE GEN-AI HACKATHON','2nd place · 300 teams'],
 [2026,'business','嘉大業大耐斯品牌創意行銷競賽','特優','嘉大業大耐斯 Brand Creative Marketing Competition','Outstanding award'],
 [2026,'ai','TAIA AI AWARD 創意設計大賽','特優','TAIA AI AWARD Creative Design Competition','Outstanding award'],
 [2025,'finance','AI 金融科技創新創意競賽','佳作 · 203 組','AI FinTech Innovation and Creativity Competition','Honorable mention · 203 teams'],
 [2026,'business','第十屆 Healthy×Happy 創新創業競賽','第一名 · 90 組','10th Healthy×Happy Innovation & Entrepreneurship Competition','1st place · 90 teams'],
 [2026,'ai','AI 座艙感知與視覺化 Hackathon · 創意組','金獎','AI Cockpit Perception & Visualization Hackathon · Creative track','Gold award'],
 [2026,'ai','AI 座艙感知與視覺化 Hackathon · 實作組','潛力新星獎','AI Cockpit Perception & Visualization Hackathon · Implementation track','Rising Star award'],
 [2026,'ai','LINE AI 創新創業競賽','第三名','LINE AI Innovation & Entrepreneurship Competition','3rd place'],
 [2026,'business','新竹縣青春靚點子全國學生創業挑戰賽','第三名','Hsinchu County National Student Entrepreneurship Challenge','3rd place'],
 [2026,'business','全國智慧商務創新創業競賽','第一名','National Smart Commerce Innovation & Entrepreneurship Competition','1st place'],
 [2026,'business','銘傳大學管理學院創業競賽','第一名 · 79 組','MCU School of Management Entrepreneurship Competition','1st place · 79 teams'],
 [2026,'social','臺北市政府青年局公共政策創意提案競賽','評審團特別獎','Taipei City Youth Department Public Policy Proposal Competition','Special Jury award'],
 [2026,'business','ATCC 全國大專院校商業個案大賽','全國 36 強 · 300 組','ATCC College Business Case Competition','National Top 36 · 300 teams'],
 [2026,'social','第四屆解決未來問題能力競賽','佳作 · 88 組','4th Future Problem-Solving Competition','Honorable mention · 88 teams'],
 [2026,'social','第十屆 3S 創客競賽','入圍獎','10th 3S Maker Competition','Finalist'],
 [2026,'social','第六屆臺灣尤努斯創新獎','入圍 · 233 組入選 10 組','6th Taiwan Yunus Innovation Award','Finalist · 10 of 233 teams']
];

// Photos are matched to event headings and figure captions in the supplied portfolio.
// Keep this mapping explicit: an award without a confirmed event photo stays text-only.
export const eventPhotos = {
 'asus-ugen-team.jpg': {competition:'asus-ugen',width:1108,height:1477,zh:'2026 ASUS UGen AI League 創新黑客松｜Battlefield Lightning 團隊手持最佳創新獎獎牌合影',en:'2026 ASUS UGen AI League Innovation Hackathon · Team Battlefield Lightning holding the Best Innovation Award sign'},
 'buildmode-team.jpg': {competition:'buildmode',width:1196,height:691,zh:'2026 BUILDMODE GEN-AI HACKATHON｜團隊獲獎合影',en:'2026 BUILDMODE GEN-AI HACKATHON · Team award photo',project:'tapable'},
 'nutrition-team.jpg': {competition:'healthy-happy',width:763,height:489,zh:'2026 Healthy×Happy 創新創業競賽｜第一名合影',en:'2026 Healthy×Happy · First-place team photo',project:'nutrition'},
 'finplanet-team.jpg': {competition:'mcu-entrepreneurship',width:884,height:663,zh:'2026 銘傳大學管理學院創業競賽｜第一名合影',en:'2026 MCU School of Management Entrepreneurship Competition · First-place team photo'},
 'atcc-team.jpg': {competition:'atcc',width:803,height:701,zh:'2026 ATCC 全國大專院校商業個案大賽｜團隊合影',en:'2026 ATCC College Business Case Competition · Team photo'},
 'financept-team.jpg': {competition:'ai-fintech',width:715,height:459,zh:'2025 AI 金融科技創新創意競賽｜與指導教授合影',en:'2025 AI FinTech Innovation and Creativity Competition · With our faculty advisor',project:'financept'},
 'family-team.jpg': {competition:'future-problem-solving',width:651,height:399,zh:'2026 第四屆解決未來問題能力競賽｜團隊獲獎合影',en:'2026 4th Future Problem-Solving Competition · Team award photo',project:'family'},
 'yunus-activity.jpg': {competition:'yunus',width:861,height:909,zh:'2026 第六屆臺灣尤努斯創新獎｜入圍活動現場',en:'2026 6th Taiwan Yunus Innovation Award · At the finalist event'},
 'logitech-ambassadors.jpg': {width:607,height:592,zh:'2026 第五屆羅技校園大使｜夥伴合影',en:'2026 Logitech Campus Ambassador Program · With fellow ambassadors'},
 'logitech-visit.jpg': {width:601,height:672,zh:'2026 第五屆羅技校園大使｜活動合影',en:'2026 Logitech Campus Ambassador Program · Event photo'}
};

// Use exact event titles so a certificate cannot be shown under the other track.
export const awardCertificates = {
 '嘉大業大耐斯品牌創意行銷競賽': {
  id:'nice', team:'Tapable', label:'NCYU × NICE', date:'2026-11-27',
  preview:'nice-certificate.jpg', width:1600, height:1131,
  zh:'耐斯洗髮粉：經典煥新組 · 特優', en:'NICE shampoo powder rebrand · Outstanding award',
  altZh:'嘉大業大耐斯品牌創意行銷競賽特優獎狀，Tapable 團隊成員含范振恩',
  altEn:'NCYU and NICE marketing competition award for Team Tapable, listing Chen-En Fan (范振恩)'
 },
 '和泰 AI 黑客松': {
  id:'hotai', team:'Jalan Bareng', label:'HOTAI AI HACKATHON', date:'2026-11-21',
  preview:'hotai-certificate.jpg', width:1422, height:2000,
  zh:'陪出門 · 季軍', en:'Care Rides · 3rd place',
  altZh:'和泰 AI 黑客松「陪出門」季軍獎狀，Jalan Bareng 團隊成員含范振恩',
  altEn:'Hotai AI Hackathon third-place certificate for Team Jalan Bareng, listing Chen-En Fan (范振恩)'
 },
 'LINE AI 創新創業競賽': {
  id:'line-ai', team:'TabAble', label:'LINE × AI', date:'2026-10-16',
  preview:'line-certificate.jpg', width:1400, height:1981,
  zh:'創新創業競賽 · 季軍', en:'Innovation & Entrepreneurship Competition · 3rd place',
  altZh:'LINE × AI 創新創業競賽季軍獎狀，得獎人含范振恩',
  altEn:'LINE × AI Innovation and Entrepreneurship Competition third-place certificate listing Chen-En Fan (范振恩)'
 },
 '臺灣未來祭 BUILDMODE GEN-AI HACKATHON': {
  id:'buildmode', team:'ChatKTV', pdf:'buildmode-proof.pdf#page=2', preview:'buildmode-certificate.png', width:1280, height:906,
  zh:'第二名獲獎證明', en:'Second place',
  altZh:'BUILDMODE 2026 黑客松第二名獲獎證明，ChatKTV 團隊成員含范振恩',
  altEn:'BUILDMODE 2026 Hackathon second-place certificate for Team ChatKTV, listing Chen-En Fan (范振恩)'
 },
 'AI 座艙感知與視覺化 Hackathon · 創意組': {
  series:'cockpit', label:'4SA × AMSC <br>SMART COCKPIT HACKATHON', date:'2026-10',
  id:'cockpit-creative', team:'TapAble', pdf:'tapable-cockpit-creative.pdf', preview:'tapable-cockpit-creative.png', width:1680, height:1204,
  zh:'創意組金獎', en:'Creative track · Gold award',
  altZh:'4SA × AMSC 智慧座艙黑客松創意組金獎，TapAble 團隊成員含范振恩',
  altEn:'4SA × AMSC Smart Cockpit Hackathon, Creative track Gold award for Team TapAble, listing Chen-En Fan (范振恩)'
 },
 'AI 座艙感知與視覺化 Hackathon · 實作組': {
  series:'cockpit', label:'4SA × AMSC <br>SMART COCKPIT HACKATHON', date:'2026-10',
  id:'cockpit-implementation', team:'TapAble', pdf:'tapable-cockpit-implementation.pdf', preview:'tapable-cockpit-implementation.png', width:1680, height:1204,
  zh:'實作組潛力新星獎', en:'Implementation track · Rising Star award',
  altZh:'4SA × AMSC 智慧座艙黑客松實作組潛力新星獎，TapAble 團隊成員含范振恩',
  altEn:'4SA × AMSC Smart Cockpit Hackathon, Implementation track Rising Star award for Team TapAble, listing Chen-En Fan (范振恩)'
 }
};

export const awardPhotos = {
 'ASUS UGen AI League 創新黑客松':'asus-ugen-team.jpg',
 '臺灣未來祭 BUILDMODE GEN-AI HACKATHON':'buildmode-team.jpg',
 'AI 金融科技創新創意競賽':'financept-team.jpg',
 '第十屆 Healthy×Happy 創新創業競賽':'nutrition-team.jpg',
 '銘傳大學管理學院創業競賽':'finplanet-team.jpg',
 'ATCC 全國大專院校商業個案大賽':'atcc-team.jpg',
 '第四屆解決未來問題能力競賽':'family-team.jpg',
 '第六屆臺灣尤努斯創新獎':'yunus-activity.jpg'
};

export const experiencePhotos = {
 '第五屆羅技校園大使':['logitech-ambassadors.jpg','logitech-visit.jpg']
};

export const certifications = [
 ['金融常識與職業道德','Financial Knowledge & Professional Ethics'],['永續發展基礎能力測驗','Sustainable Development Basic Competency Test'],['MOCC 專業能力認證（Excel）','MOCC Excel Certification'],['MOCC 專業能力認證（PowerPoint）','MOCC PowerPoint Certification'],['Gemini 教師認證證書','Gemini Educator Certificate'],['Google Analytics 證照','Google Analytics Certification'],['全民英檢中級','GEPT Intermediate'],['中華民國羽球協會 C 級運動教練','Level C Badminton Coach']
];

export const experiences=[
 ['2026','第五屆羅技校園大使','Logitech Campus Ambassador · 5th cohort','參與校園大使計畫，拓展品牌溝通與校園實務經驗。','Participated in the campus ambassador program, expanding practical experience in brand communication.'],
 ['114 學年度','財報分析教學助理','Financial Statement Analysis Teaching Assistant','銘傳大學財務金融學系。將財務報表、比率分析與企業經營概念轉化為清楚的解說，依同學需求調整溝通方式。','Department of Finance, Ming Chuan University. Explained statements, ratios and business concepts, adapting explanations to students’ needs.'],
 ['114 學年度','教育部教學實踐研究計畫研究助理','Research Assistant · Teaching Practice Research Project','協助資料整理、文獻彙整、論文準備與研討會發表，參與法人董事與 ESG 研究。','Supported data organization, literature review, paper preparation and conference communication for research on corporate directors and ESG.'],
 ['114 學年度','金融科技實驗室成員','FinTech Laboratory Member','參與金融科技專題與團隊實作，探索金融服務、AI 應用與數位工具的整合。','Participated in fintech projects and team-based prototyping, exploring connections between financial services, AI and digital tools.'],
 ['114 學年度','宿舍自治聯誼會會長','Dormitory Student Association President','協調成員需求與任務分工，推動學生自治與活動執行；113 學年度曾任自治幹部。','Coordinated student needs, responsibilities and activities; previously served as an association officer in academic year 2024–2025.'],
 ['113 學年度','羽球社副社長','Badminton Club Vice President','參與社團管理、活動協調與團隊合作，並取得 C 級羽球教練資格。','Contributed to club management and activity coordination; also holds a Level C badminton coaching qualification.'],
 ['114 學年度','高雄校友會財務長','Kaohsiung Alumni Association Treasurer','負責預算規劃、收支紀錄與財務責任控管。','Worked on budget planning, income and expense records, and financial accountability.'],
 ['112–114 學年度','班級康樂股長','Class Recreation Officer','連續三學年度參與班級活動規劃與協調。','Contributed to class activities and coordination across three academic years.']
];
