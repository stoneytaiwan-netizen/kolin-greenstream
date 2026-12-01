/* 建築設計裝修工場 — 內容資料
   型錄、案例、試算單價都集中在這裡，營運人員可直接修改。
   ⚠ 目前為「示範資料」：價格為市場參考區間，案例為示意，正式上線前請替換。 */

window.DATA = {};

/* ---------- 十大服務 ---------- */
// status: live = 線上可用、staff = 專人服務、soon = 規劃中
DATA.topics = [
  { no:'01', icon:'building', title:'建築規劃設計', status:'staff', href:'inquiry.html?type=design',
    desc:'住宅、透天、別墅、商業空間規劃，建築師媒合、法規檢討與設計提案。' },
  { no:'02', icon:'sofa', title:'室內設計裝修', status:'live', href:'inquiry.html?type=renovate',
    desc:'新屋裝潢、老屋翻新、局部改造、商業空間，3D 設計與裝修預算規劃。' },
  { no:'03', icon:'cabinet', title:'系統櫃與全屋訂製', status:'live', core:true, href:'catalog.html?cat=cabinet',
    desc:'廚具、衣櫃、收納櫃、浴櫃、電視櫃，模組化設計與板材五金選配。' },
  { no:'04', icon:'brick', title:'建材設備型錄', status:'live', href:'catalog.html',
    desc:'磁磚、地板、門窗、衛浴、燈具、五金、塗料、智慧家居，一次詢價比價。' },
  { no:'05', icon:'factory', title:'工廠製造與供應鏈', status:'live', core:true, href:'inquiry.html?type=b2b',
    desc:'台灣與海外工廠、OEM／ODM、客製製造、工廠直供、BOM 材料清單與物流。' },
  { no:'06', icon:'hammer', title:'師傅網與施工媒合', status:'staff', href:'inquiry.html?type=worker',
    desc:'木工、水電、泥作、油漆、防水、空調、拆除清運，專人審核派工。' },
  { no:'07', icon:'clipboard', title:'工程管理與品質驗收', status:'soon', href:'cases.html#guide',
    desc:'工程排程、進度回報、預算控管、付款節點、品質檢驗、保固售後。' },
  { no:'08', icon:'calc', title:'智慧預算試算', status:'live', href:'estimate.html',
    desc:'輸入坪數與屋況，即時估算裝修預算、工項拆解與工期。AI 設計提案規劃中。' },
  { no:'09', icon:'book', title:'作品案例與裝修知識', status:'live', href:'cases.html',
    desc:'完工案例、施工前後比較、預算解析、建材評測與裝修避坑指南。' },
  { no:'10', icon:'handshake', title:'專業會員與 B2B 合作', status:'live', href:'inquiry.html?type=b2b',
    desc:'設計師、建商、裝修公司、經銷商、供應商：專案詢價、批發採購與商機媒合。' },
];

/* ---------- 型錄分類 ---------- */
DATA.categories = [
  { id:'cabinet', name:'系統櫃', icon:'cabinet', color:'#8b6a48' },
  { id:'kitchen', name:'系統廚具', icon:'kitchen', color:'#5d6b74' },
  { id:'tile', name:'磁磚石材', icon:'grid', color:'#9a958c' },
  { id:'floor', name:'地板', icon:'floor', color:'#a77b4f' },
  { id:'window', name:'門窗', icon:'window', color:'#4f6f86' },
  { id:'bath', name:'衛浴設備', icon:'bath', color:'#5f8b94' },
  { id:'light', name:'燈具照明', icon:'bulb', color:'#b08a2e' },
  { id:'hardware', name:'五金配件', icon:'wrench', color:'#6c6f73' },
  { id:'paint', name:'塗料', icon:'brush', color:'#7a8b6a' },
  { id:'smart', name:'智慧家居', icon:'wifi', color:'#3f5a7a' },
];

/* ---------- 型錄商品（示範） ----------
   price: [低, 高] 新台幣；unit 計價單位；factory = 工廠直供；origin 產地 */
DATA.products = [
  { id:'C01', cat:'cabinet', name:'頂天衣櫃（雙開門）', spec:'F1 等級塑合板 18mm・緩衝鉸鍊・含吊衣桿', unit:'尺', price:[5200,7800], factory:true, origin:'台灣', tags:['客製尺寸','F1 低甲醛'] },
  { id:'C02', cat:'cabinet', name:'電視收納櫃（懸浮式）', spec:'寬 240cm・LED 間接照明預留・抽屜三層', unit:'組', price:[28000,46000], factory:true, origin:'台灣', tags:['客製尺寸'] },
  { id:'C03', cat:'cabinet', name:'玄關鞋櫃（含穿鞋椅）', spec:'防潮塑合板・可調層板・透氣孔設計', unit:'尺', price:[4800,7200], factory:true, origin:'台灣', tags:['防潮'] },
  { id:'C04', cat:'cabinet', name:'浴櫃（防水發泡板）', spec:'PVC 發泡板・人造石檯面・寬 80cm', unit:'組', price:[12000,22000], factory:true, origin:'台灣', tags:['防水'] },
  { id:'C05', cat:'cabinet', name:'書櫃／展示櫃', spec:'開放＋門片混搭・層板承重 30kg', unit:'尺', price:[4200,6500], factory:true, origin:'台灣', tags:['模組化'] },
  { id:'K01', cat:'kitchen', name:'一字型系統廚具 240cm', spec:'石英石檯面・不鏽鋼水槽・上下櫃・緩衝抽屜', unit:'套', price:[85000,150000], factory:true, origin:'台灣', tags:['含安裝'] },
  { id:'K02', cat:'kitchen', name:'L 型系統廚具', spec:'240＋150cm・轉角小怪物・抽油煙機預留', unit:'套', price:[130000,230000], factory:true, origin:'台灣', tags:['含安裝'] },
  { id:'K03', cat:'kitchen', name:'中島吧檯', spec:'寬 180cm・雙面收納・人造石檯面', unit:'座', price:[60000,120000], factory:true, origin:'台灣', tags:['客製尺寸'] },
  { id:'T01', cat:'tile', name:'60×120 霧面拋光石英磚', spec:'吸水率 <0.5%・防滑 R10・地壁兩用', unit:'坪', price:[3200,5200], factory:false, origin:'海外', tags:['大板磚'] },
  { id:'T02', cat:'tile', name:'30×60 浴室壁磚', spec:'釉面・易清潔・多色可選', unit:'坪', price:[1800,3200], factory:false, origin:'台灣', tags:[] },
  { id:'T03', cat:'tile', name:'岩板檯面（12mm）', spec:'耐高溫・抗刮・可做廚房檯面與背牆', unit:'才', price:[900,1600], factory:true, origin:'海外', tags:['工廠直供'] },
  { id:'F01', cat:'floor', name:'超耐磨木地板（AC4）', spec:'12mm・卡扣式・耐磨轉數 6000+', unit:'坪', price:[3800,6200], factory:false, origin:'海外', tags:['含施工'] },
  { id:'F02', cat:'floor', name:'SPC 石塑地板', spec:'5mm・100% 防水・適合老屋覆蓋', unit:'坪', price:[3200,5000], factory:true, origin:'海外', tags:['防水','含施工'] },
  { id:'F03', cat:'floor', name:'海島型實木地板', spec:'表層實木 2mm・多層夾板基材', unit:'坪', price:[7500,13000], factory:false, origin:'台灣', tags:['含施工'] },
  { id:'W01', cat:'window', name:'氣密隔音窗（鋁窗）', spec:'5+5 膠合玻璃・氣密 2 等級・含拆除安裝', unit:'才', price:[650,1100], factory:true, origin:'台灣', tags:['隔音'] },
  { id:'W02', cat:'window', name:'防火房門（含門框）', spec:'60A 防火・實木貼皮・靜音門檔', unit:'樘', price:[16000,28000], factory:true, origin:'台灣', tags:['防火'] },
  { id:'W03', cat:'window', name:'鋁框玻璃拉門', spec:'極窄框 2cm・長虹玻璃・上吊軌', unit:'才', price:[900,1500], factory:true, origin:'台灣', tags:['客製尺寸'] },
  { id:'B01', cat:'bath', name:'單體馬桶（省水標章）', spec:'一段式省水 4.8L・緩降蓋', unit:'組', price:[9000,22000], factory:false, origin:'台灣', tags:['省水'] },
  { id:'B02', cat:'bath', name:'淋浴拉門（強化玻璃）', spec:'8mm 強化玻璃・一字型・不鏽鋼五金', unit:'組', price:[15000,28000], factory:true, origin:'台灣', tags:['客製尺寸'] },
  { id:'B03', cat:'bath', name:'暖風乾燥機', spec:'110V/220V・乾燥・暖房・換氣・涼風', unit:'台', price:[9000,18000], factory:false, origin:'台灣', tags:[] },
  { id:'L01', cat:'light', name:'LED 崁燈 9.5cm', spec:'12W・3000K/4000K・高演色 Ra90', unit:'盞', price:[350,750], factory:true, origin:'海外', tags:['工廠直供'] },
  { id:'L02', cat:'light', name:'LED 線性燈條（含鋁槽）', spec:'24V・每米 10W・可調光', unit:'米', price:[600,1200], factory:true, origin:'海外', tags:['可調光'] },
  { id:'H01', cat:'hardware', name:'隱藏式緩衝滑軌', spec:'全展開・承重 30kg・耐開關 5 萬次', unit:'組', price:[650,1400], factory:true, origin:'海外', tags:['工廠直供'] },
  { id:'H02', cat:'hardware', name:'電子門鎖（指紋＋密碼）', spec:'推拉式・指紋/密碼/卡片/鑰匙', unit:'組', price:[9000,18000], factory:false, origin:'海外', tags:[] },
  { id:'P01', cat:'paint', name:'低 VOC 乳膠漆', spec:'環保標章・可擦洗・含批土兩底兩度施工', unit:'坪', price:[700,1300], factory:false, origin:'台灣', tags:['環保','含施工'] },
  { id:'P02', cat:'paint', name:'礦物塗料／特殊漆', spec:'清水模、礦物漆、珪藻土效果', unit:'坪', price:[3500,7000], factory:false, origin:'台灣', tags:['含施工'] },
  { id:'S01', cat:'smart', name:'智慧照明開關組', spec:'Wi-Fi/Zigbee・手機 App・語音助理', unit:'組', price:[1800,3600], factory:true, origin:'海外', tags:['工廠直供'] },
  { id:'S02', cat:'smart', name:'電動窗簾軌道', spec:'靜音馬達・定時・最長 6m', unit:'組', price:[9000,16000], factory:true, origin:'海外', tags:['客製尺寸'] },
];

/* ---------- 預算試算單價 ----------
   per: 'ping' 每坪、'unit' 依數量；qtyDefault 可用坪數計算
   金額為「標準等級」參考區間，經濟 ×0.8、精緻 ×1.5 */
DATA.estimate = {
  levels: [
    { id:'eco', name:'經濟實用', factor:0.8, desc:'基本機能、國產建材' },
    { id:'std', name:'標準舒適', factor:1.0, desc:'品質與預算平衡' },
    { id:'pre', name:'精緻質感', factor:1.5, desc:'進口建材、細節工法' },
  ],
  conditions: [
    { id:'new', name:'新成屋', desc:'屋齡 0–5 年', defaults:['ceiling','paint','floor','cabinet','light','ac'] },
    { id:'mid', name:'中古屋', desc:'屋齡 5–25 年', defaults:['demo','plumb','masonry','ceiling','paint','floor','cabinet','kitchen','bath','light','ac'] },
    { id:'old', name:'老屋翻新', desc:'屋齡 25 年以上', defaults:['demo','plumb','masonry','ceiling','paint','floor','cabinet','kitchen','bath','window','light','ac'] },
  ],
  spaces: [
    { id:'apt', name:'公寓／大樓', factor:1.0 },
    { id:'house', name:'透天／別墅', factor:1.12 },
    { id:'shop', name:'商業空間', factor:1.2 },
  ],
  items: [
    { id:'design', name:'室內設計費', note:'平面配置、3D 圖、施工圖', per:'ping', range:[3000,8000], fixed:true },
    { id:'demo', name:'拆除清運', note:'含垃圾清運、保護工程', per:'ping', range:[3000,6000] },
    { id:'plumb', name:'水電管線更新', note:'全室配電、給排水管', per:'ping', range:[8000,14000] },
    { id:'masonry', name:'泥作與防水', note:'浴廚防水、地壁整平', per:'ping', range:[4000,8000] },
    { id:'ceiling', name:'木作天花板', note:'矽酸鈣板、間接照明', per:'ping', range:[4000,7000] },
    { id:'paint', name:'油漆粉刷', note:'批土、兩底兩度', per:'ping', range:[2500,4500] },
    { id:'floor', name:'地板工程', note:'超耐磨或 SPC 地板', per:'ping', range:[4000,7000] },
    { id:'cabinet', name:'系統櫃（工廠直供）', note:'衣櫃、鞋櫃、電視櫃', per:'unit', unit:'尺', qty:p=>Math.round(p*1.1), range:[5000,8000] },
    { id:'kitchen', name:'系統廚具', note:'含檯面、水槽', per:'unit', unit:'套', qty:()=>1, range:[90000,180000] },
    { id:'bath', name:'衛浴翻新', note:'含拆除、防水、設備', per:'unit', unit:'間', qty:p=>p>=30?2:1, range:[90000,180000] },
    { id:'window', name:'氣密窗更換', note:'全室鋁窗', per:'ping', range:[2500,5000] },
    { id:'light', name:'燈具照明', note:'崁燈、燈條、主燈', per:'ping', range:[1000,2500] },
    { id:'ac', name:'冷氣空調', note:'分離式變頻含安裝', per:'unit', unit:'台', qty:p=>Math.max(1,Math.round(p/8)), range:[32000,55000] },
  ],
};

/* ---------- 案例（示意） ---------- */
DATA.cases = [
  { id:'A1', title:'35 年老公寓全室翻新', tags:['老屋翻新','公寓'], city:'新北市', size:28, budget:'約 260–300 萬', weeks:14,
    style:'北歐暖木', before:'#6f6a62', after:'#c9a77b',
    summary:'全室管線更新、浴室移位、增加一房。系統櫃全數工廠直供，比傳統木作節省約兩成櫃體費用。' },
  { id:'A2', title:'新成屋輕裝修＋全屋系統櫃', tags:['新成屋','系統櫃'], city:'桃園市', size:32, budget:'約 120–150 萬', weeks:6,
    style:'現代簡約', before:'#b9b6af', after:'#7f8c8d',
    summary:'不做多餘木作，以系統櫃與燈光設計完成收納與氛圍，6 週即可入住。' },
  { id:'A3', title:'透天厝一樓改為咖啡店', tags:['商業空間','透天'], city:'台中市', size:22, budget:'約 180–220 萬', weeks:9,
    style:'工業風', before:'#55524d', after:'#3c4a52',
    summary:'協助申請室內裝修審查、規劃廚房排煙與給排水，吧檯與展示櫃由合作工廠客製。' },
  { id:'A4', title:'小宅 18 坪收納最大化', tags:['中古屋','系統櫃'], city:'台北市', size:18, budget:'約 110–140 萬', weeks:8,
    style:'日式無印', before:'#8a857c', after:'#d8c7a8',
    summary:'架高地板收納、隱藏式餐桌與頂天櫃，收納量較改造前增加約一倍。' },
  { id:'A5', title:'建商樣品屋廚具批量供貨', tags:['B2B','工廠直供'], city:'新竹縣', size:0, budget:'60 戶批量', weeks:10,
    style:'BOM 專案', before:'#4d5a63', after:'#9aa5ab',
    summary:'依建商圖面產出 BOM 清單、打樣確認後分批排產，配合工地進度分三次出貨。' },
  { id:'A6', title:'設計師合作：精品住宅全屋訂製', tags:['B2B','設計師'], city:'台北市', size:45, budget:'櫃體約 95 萬', weeks:7,
    style:'輕奢', before:'#6b6660', after:'#2f2f33',
    summary:'設計師提供立面圖，工廠端負責拆單、BOM 與五金選配，現場安裝由合作師傅完成。' },
];

/* ---------- 縣市 ---------- */
DATA.cities = ['台北市','新北市','基隆市','桃園市','新竹市','新竹縣','苗栗縣','台中市','彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','台南市','高雄市','屏東縣','宜蘭縣','花蓮縣','台東縣','澎湖縣','金門縣','連江縣','海外'];
