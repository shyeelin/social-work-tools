// 資源資料：要新增、修改資源，改這個檔案就好。
// checkedOn（查證日期）：書褘打開來源核對過，才填日期，例如 "2026-12-30"。
// todo（核對重點）：還沒核對時會顯示在卡片上，填了查證日期就不再顯示。
// ext（分機）：有分機才寫；手機點了只會撥總機，分機要自己按。
// 查不到的欄位留空字串 ""，不要推測。庇護處所的地址不收錄。

// 第一層：身分
const whoOptions = [
  { id: "self", label: "我自己" },
  { id: "friend", label: "我的家人或朋友" },
  { id: "child", label: "看見或聽見家暴的孩子" },
];

// 第二層：需要的協助。words 是民眾可能會打的其他說法，只用來搜尋，不會顯示
const needOptions = [
  { id: "talk", label: "想找人談、不知道怎麼辦", words: "諮詢 求助 通報" },
  { id: "order", label: "想聲請保護令", words: "家暴令" },
  { id: "law", label: "有法律問題", words: "律師 訴訟" },
  { id: "medical", label: "受傷，要就醫或驗傷", words: "醫院 受傷 醫療" },
  { id: "shelter", label: "需要安全的地方住", words: "庇護 安置 住處" },
  { id: "mind", label: "心情很難受，想要陪伴", words: "諮商 心理 情緒" },
  { id: "living", label: "生活費或工作有困難", words: "經濟 補助 就業 錢 房租 租金 津貼" },
  { id: "language", label: "新住民、需要其他語言", words: "外籍 翻譯 通譯" },
];

// 第三層：區域。名稱要和下面每筆資源 area 裡的寫法一樣
const districts = [
  "中西", "東區", "南區", "北區", "安平", "安南", "永康", "歸仁", "仁德", "關廟",
  "龍崎", "新化", "左鎮", "玉井", "楠西", "南化", "山上", "大內", "善化", "新市",
  "安定", "麻豆", "佳里", "西港", "七股", "將軍", "學甲", "北門", "新營", "後壁",
  "白河", "東山", "六甲", "下營", "柳營", "鹽水", "官田",
];

const MOHW = "https://www.mohw.gov.tw/cp-88-231-1.html";
const ZONES = "https://dvsa.tainan.gov.tw/cp.aspx?n=21839";
const NEWCOMER = "https://sab.tainan.gov.tw/News_Content.aspx?n=21363&s=4378270";

// 固定在最上方的兩支電話
const hotlines = [
  { phone: "110", label: "有危險，報警", source: MOHW, checkedOn: "2026-12-29" },
  { phone: "113", label: "24 小時保護專線", source: MOHW, checkedOn: "2026-12-29" },
];

const resources = [
  {
    name: "台南市家庭暴力暨性侵害防治中心",
    summary: "台南市處理家暴的主要單位，社工可以協助安排安全住處、法律、醫療、生活補助和心理諮商。",
    // 書褘決定：中心電話 06-2988995 的服務時段兩頁寫法不同，所以統一請民眾打 113
    phone: "113",
    hours: "24 小時",
    eligible: "住在台南市的家暴被害人",
    area: "台南市全區",
    who: ["self", "friend", "child"],
    needs: ["talk", "order", "law", "medical", "shelter", "mind", "living"],
    source: "https://dvsa.tainan.gov.tw/cp.aspx?n=21831",
    checkedOn: "2026-12-29",
    todo: "改放 113，請對照來源第四點「24小時諮詢通報專線」。",
  },
  {
    name: "家防中心 一區服務站",
    summary: "家防中心在你住的地區的服務窗口。打不通時，請改撥 113。",
    phone: "06-6355995",
    hours: "",
    eligible: "",
    area: "白河、東山、後壁、新營、鹽水、柳營、下營、麻豆、六甲、官田、大內、楠西、南化、玉井、善化、安定、新市、新化、左鎮、山上",
    who: ["self", "friend", "child"],
    needs: ["talk"],
    source: ZONES,
    checkedOn: "2026-12-29",
    todo: "來源頁上次更新是民國 110 年，電話和分區可能已改。",
  },
  {
    name: "家防中心 二區服務站",
    summary: "家防中心在你住的地區的服務窗口。打不通時，請改撥 113。",
    phone: "06-2930880",
    hours: "",
    eligible: "",
    area: "北門、學甲、將軍、七股、佳里、西港、安南、中西、安平、北區",
    who: ["self", "friend", "child"],
    needs: ["talk"],
    source: ZONES,
    checkedOn: "2026-12-29",
    todo: "來源頁上次更新是民國 110 年，電話和分區可能已改。",
  },
  {
    name: "家防中心 三區服務站",
    summary: "家防中心在你住的地區的服務窗口。打不通時，請改撥 113。",
    phone: "06-2091700",
    hours: "",
    eligible: "",
    area: "永康、仁德、歸仁、關廟、龍崎、南區、東區",
    who: ["self", "friend", "child"],
    needs: ["talk"],
    source: ZONES,
    checkedOn: "2026-12-29",
    todo: "來源頁上次更新是民國 110 年，電話和分區可能已改。",
  },
  {
    name: "台南地方法院 家庭暴力事件服務處",
    summary: "協助你聲請保護令、提供法律諮詢，也可以陪你出庭。打通後按分機 21085，或請總機轉「家暴服務處」。",
    phone: "06-2956566",
    ext: "21085",
    hours: "",
    eligible: "設籍台南市的家暴被害人。戶籍不在台南，也可以先打 113 詢問。",
    area: "台南市全區",
    who: ["self"],
    needs: ["order", "law"],
    source: "https://dvsa.tainan.gov.tw/News_Content.aspx?n=21848&s=5244775",
    checkedOn: "2026-12-29",
    todo: "服務內容是否與來源第七點一致。",
  },
  {
    name: "法律扶助基金會 台南分會",
    summary: "可以申請律師協助，要先打電話或上網預約。",
    phone: "06-2285550",
    hours: "週一至週五 09:00–12:00、13:30–17:00",
    eligible: "申請律師需要通過審查。不確定符不符合資格，可以先打電話問。",
    area: "",
    who: ["self"],
    needs: ["law"],
    source: "https://www.laf.org.tw/place-detail/15",
    checkedOn: "2026-12-29",
    todo: "電話、服務時間和預約方式是否與來源一致。",
  },
  {
    name: "驗傷和就醫",
    summary: "到公立醫院或大型私立醫院，跟醫院說要找社工幫忙。驗傷等費用可以由醫院向家防中心申請補助。",
    phone: "",
    hours: "",
    eligible: "遭受家暴或性侵害，需要驗傷或就醫的人",
    area: "",
    who: ["self", "friend", "child"],
    needs: ["medical"],
    source: "https://dvsa.tainan.gov.tw/News_Content.aspx?n=21835&s=5244612",
    checkedOn: "2026-12-29",
    todo: "來源頁是民國 107 年寫的，補助方式可能已改。",
  },
  {
    name: "台南市衛生局 心理諮商",
    summary: "和心理師面對面談，要先打電話或上網預約。每年 2 次免諮商費，部分地點收場地費 200 元。",
    phone: "06-3352982",
    hours: "預約電話：週一至週五 08:00–12:00、13:30–17:30",
    eligible: "住在台南市，可以和心理師談話的人",
    area: "台南市全區",
    // 來源沒寫年齡限制，確認前先不列給「孩子」（書褘決定）
    who: ["self", "friend"],
    needs: ["mind"],
    // 費用和服務對象寫在另一頁：https://health.tainan.gov.tw/page.asp?mainid=7A4CB114-D3E8-488D-A74C-B16A3732DD59
    source: "https://health.tainan.gov.tw/page.asp?mainid=62EF11E9-15AB-4E7F-B50D-B96EF2742503",
    checkedOn: "2026-12-29",
    todo: "來源沒寫年齡限制，孩子是否適用要確認。",
  },
  {
    name: "1925 安心專線",
    summary: "心情很難受、想找人說話時可以打。",
    phone: "1925",
    hours: "24 小時",
    eligible: "",
    area: "全國",
    who: ["self", "friend", "child"],
    needs: ["mind", "talk"],
    source: "https://health.tainan.gov.tw/page.asp?mainid=7A4CB114-D3E8-488D-A74C-B16A3732DD59",
    checkedOn: "2026-12-29",
    todo: "",
  },
  {
    name: "台南市第一新住民家庭服務中心",
    summary: "協助新住民和家人，有翻譯、心理諮商和福利申請等服務。",
    phone: "06-6330327",
    hours: "",
    eligible: "新住民和家人",
    area: "新營、鹽水、白河、柳營、後壁、東山、北門、學甲、將軍、佳里、西港、七股",
    who: ["self", "friend"],
    needs: ["language", "talk", "mind", "living"],
    source: NEWCOMER,
    checkedOn: "2026-12-29",
    todo: "",
  },
  {
    name: "台南市第二新住民家庭服務中心",
    summary: "協助新住民和家人，有翻譯、心理諮商和福利申請等服務。",
    phone: "06-2992562",
    hours: "",
    eligible: "新住民和家人",
    area: "東區、南區、中西、北區、安平、安南、永康",
    who: ["self", "friend"],
    needs: ["language", "talk", "mind", "living"],
    source: NEWCOMER,
    checkedOn: "2026-12-29",
    todo: "",
  },
  {
    name: "台南市第三新住民家庭服務中心",
    summary: "協助新住民和家人，有翻譯、心理諮商和福利申請等服務。",
    phone: "06-5950811",
    hours: "",
    eligible: "新住民和家人",
    area: "麻豆、下營、六甲、官田、安定、新市、善化、玉井、楠西、南化、左鎮、仁德、歸仁、關廟、龍崎、大內、新化、山上",
    who: ["self", "friend"],
    needs: ["language", "talk", "mind", "living"],
    source: NEWCOMER,
    checkedOn: "2026-12-29",
    todo: "其他市府網頁寫過不同的電話，以這一頁（民國 115 年更新）為準，建議打電話確認。",
  },
  {
    name: "1990 外來人士生活諮詢熱線",
    summary: "可以用其他語言詢問在台灣生活、法律和人身安全的問題。",
    phone: "1990",
    hours: "中文、英文、日文：24 小時。越南、印尼、泰國、柬埔寨語：週一至週五 09:00–17:00（假日休息）",
    eligible: "外國人和新住民",
    area: "全國",
    who: ["self", "friend"],
    needs: ["language"],
    source: "https://www.immigration.gov.tw/5385/5388/7181/100924/",
    checkedOn: "2026-12-29",
    todo: "各語言的服務時間是否與來源一致。",
  },
];

// 補助：依「臺南市家庭暴力被害人補助要點」（民國 114 年 2 月 18 日修正）改寫成白話。
// 規定修正時，要重新核對每一項。緊急庇護費用由安置機構申請，所以沒有列。
const subsidyInfo = {
  eligible: "戶籍在台南市的家暴被害人；或家暴發生在台南市，經評估受到緊急重大危害、需要補助的人。",
  source: "https://law01.tainan.gov.tw/glrsnewsout/LawContent.aspx?id=FL060702",
  checkedOn: "2026-12-29",
};

const subsidies = [
  {
    name: "醫療費補助",
    summary: "掛號費、自付額、驗傷診斷書等健保不給付的費用。",
    amount: "每次最高 3,000 元，一年最多 3 次。沒有健保身分的人，另依醫療機構收費標準計算。",
    deadline: "看診當天起 3 個月內",
    how: "自己申請，也可以由醫院申請。請留下收據正本。",
    who: ["self", "friend"],
    needs: ["medical"],
  },
  {
    name: "心理諮商補助",
    summary: "健保不給付的心理治療、諮商和輔導費用。",
    amount: "個別晤談每小時最高 1,400 元；團體、夫妻或家族晤談每小時最高 2,000 元。原則上每次最多 2 小時，一年最多 24 小時。在醫院或診所治療，另依醫療機構收費標準計算。",
    deadline: "由家防中心另外規定，請先詢問",
    how: "不用自己申請，由政府單位轉介的心理輔導人員或機構辦理。",
    who: ["self", "friend"],
    needs: ["mind"],
  },
  {
    name: "房租補助",
    summary: "緊急安置結束後，或經評估需要租屋但付不出房租時。",
    amount: "每月最高 5,000 元；同住親屬每人每月加 500 元，最多加 2 人。最長 3 個月，特殊情況可以再延長一次 3 個月。",
    deadline: "開始租屋當天起 3 個月內",
    how: "自己申請，要附租約影本。不能和加害人同住。",
    who: ["self", "friend"],
    needs: ["living", "shelter"],
  },
  {
    name: "獨立生活津貼",
    summary: "經評估生活有經濟困難時。",
    amount: "每月最高 5,000 元。最長 3 個月，特殊情況可以再延長一次 3 個月。",
    deadline: "受暴後 6 個月內",
    how: "自己申請。不能和加害人同住。",
    who: ["self", "friend"],
    needs: ["living"],
  },
];
