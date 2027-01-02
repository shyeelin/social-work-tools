// 現在選了什麼（只放在這一頁的記憶裡，不會儲存或傳送）
const state = { who: "", need: "", district: "", keyword: "" };

// 有沒有按「列出所有資源」
let showAll = false;

// 區域選單的「不確定」
const UNSURE = "unsure";

const $ = (id) => document.getElementById(id);

// 建立一個元素；文字一律用 textContent，避免把內容當成網頁程式執行
function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function phoneLink(phone, className, text) {
  const a = make("a", className, text || phone);
  a.href = "tel:" + phone.replace(/[^0-9]/g, "");
  return a;
}

// 「臺」和「台」當成同一個字，大小寫也不分
function normalize(text) {
  return text.toLowerCase().replaceAll("臺", "台").trim();
}

// 有沒有選了某一區？還沒選、選「不確定」都不算
function pickedDistrict() {
  return state.district !== "" && state.district !== UNSURE;
}

// 三個選單都選好、輸入了關鍵字，或按了「列出所有資源」，才開始列出
function ready() {
  return showAll || Boolean(state.who && state.need && state.district) || normalize(state.keyword) !== "";
}

// 清掉所有選擇
function clearChoices() {
  for (const id of ["who", "need", "district", "keyword"]) {
    state[id] = "";
    $(id).value = "";
  }
}

// 把選項放進下拉選單；第一個是「請選擇」，代表還沒選
function fillSelect(id, options) {
  const select = $(id);
  select.append(new Option("請選擇", ""));
  for (const option of options) select.append(new Option(option.label, option.id));
  select.addEventListener("change", () => {
    state[id] = select.value;
    showAll = false;
    draw();
  });
}

// 顯示用的區名：「永康」變「永康區」，「東區」維持原樣
function districtLabel(name) {
  return name.endsWith("區") ? name : name + "區";
}

// 這筆資源只服務哪些區？空的代表不限區域
function limitedTo(item) {
  return item.area.split("、").filter((name) => districts.includes(name));
}

// 身分、需要、關鍵字都符合；關鍵字用空格分開時，每個詞都要找得到
function matches(item) {
  if (state.who && !item.who.includes(state.who)) return false;
  if (state.need && !item.needs.includes(state.need)) return false;
  const needWords = needOptions.filter((n) => item.needs.includes(n.id)).map((n) => n.label + " " + n.words);
  const text = normalize([item.name, item.summary, item.phone, item.phone.replaceAll("-", ""), item.ext || "",
    item.eligible, item.area, ...limitedTo(item).map(districtLabel), ...needWords].join(" "));
  return normalize(state.keyword).split(/\s+/).every((word) => text.includes(word));
}

// 選了區域：只留服務那一區的。不確定：各區服務站先收起來，除非按了「列出所有資源」或正在用關鍵字找
function areaFits(item) {
  const areas = limitedTo(item);
  if (areas.length === 0) return true;
  if (pickedDistrict()) return areas.includes(state.district);
  return showAll || normalize(state.keyword) !== "";
}

// 把「標題、內容」排成一列一列；沒有內容的就不顯示
function makeList(rows) {
  const list = make("dl");
  for (const [label, value] of rows) {
    if (value) list.append(make("dt", "", label), make("dd", "", value));
  }
  return list;
}

function subsidyMatches(item) {
  if (state.who && !item.who.includes(state.who)) return false;
  if (state.need && !item.needs.includes(state.need)) return false;
  const text = normalize([item.name, item.summary, "補助 津貼 經濟 錢"].join(" "));
  return normalize(state.keyword).split(/\s+/).every((word) => text.includes(word));
}

// 可以展開的補助說明；已經選了需要，就直接展開
function drawSubsidies() {
  const found = subsidies.filter(subsidyMatches);
  $("subsidy-section").hidden = found.length === 0;
  $("subsidies").replaceChildren(...found.map((item) => {
    const box = make("details", "item");
    box.open = state.need !== "";
    box.append(
      make("summary", "", item.name),
      make("p", "", item.summary),
      makeList([["金額", item.amount], ["申請期限", item.deadline], ["怎麼申請", item.how]]),
    );
    return box;
  }));
}

function drawCard(item) {
  const card = make("article", "item");
  card.append(make("h3", "", item.name), make("p", "", item.summary));

  if (item.phone) card.append(phoneLink(item.phone, "call", "撥打 " + item.phone + (item.ext ? " 轉 " + item.ext : "")));

  card.append(makeList([["服務時間", item.hours], ["誰可以用", item.eligible], ["服務地區", item.area]]));

  const foot = make("p", "foot");
  const link = make("a", "", "資料來源");
  link.href = item.source;
  foot.append(link, " ・ 查證日期：" + (item.checkedOn || "尚未核對"));
  card.append(foot);

  if (!item.checkedOn && item.todo) card.append(make("p", "todo", "核對重點：" + item.todo));
  return card;
}

function draw() {
  $("reset").hidden = !(state.who || state.need || state.district || state.keyword || showAll);

  // 還沒選完：只顯示提示，不列資源和補助
  if (!ready()) {
    $("count").textContent = "請先於上方列表選擇選項";
    $("area-hint").hidden = true;
    $("subsidy-section").hidden = true;
    $("results").replaceChildren();
    return;
  }

  const candidates = resources.filter(matches);
  const found = candidates.filter(areaFits);
  const waiting = pickedDistrict() ? 0 : candidates.length - found.length;

  $("count").textContent = `找到 ${found.length} 筆資源`;
  $("area-hint").textContent = waiting > 0 ? "選了區域，會再列出你那一區的服務站。" : "";
  $("area-hint").hidden = waiting === 0;
  drawSubsidies();

  if (found.length > 0) {
    $("results").replaceChildren(...found.map(drawCard));
  } else {
    const empty = make("div", "empty");
    empty.append(
      make("p", "", "沒有完全符合的資源。可以換個選項或關鍵字。"),
      phoneLink("113", "call", "也可以直接打 113 問社工"),
    );
    $("results").replaceChildren(empty);
  }
}

fillSelect("who", whoOptions);
fillSelect("need", needOptions);
fillSelect("district", [
  { id: UNSURE, label: "不確定" },
  ...districts.map((name) => ({ id: name, label: districtLabel(name) })),
]);

// 最上方的固定電話
for (const line of hotlines) {
  const a = phoneLink(line.phone, "hotline", line.phone);
  a.append(make("span", "", line.label));
  $("hotlines").append(a);
}

// 補助的共同說明和來源
$("subsidy-eligible").textContent = "誰可以申請：" + subsidyInfo.eligible;
const lawLink = make("a", "", "資料來源：臺南市家庭暴力被害人補助要點");
lawLink.href = subsidyInfo.source;
$("subsidy-source").append(lawLink, " ・ 查證日期：" + (subsidyInfo.checkedOn || "尚未核對"));

// 頁尾寫出這些電話的來源和查證日期
for (const line of hotlines) {
  const link = make("a", "", line.phone + " 資料來源");
  link.href = line.source;
  $("hotline-source").append(link, " ・ 查證日期：" + (line.checkedOn || "尚未核對") + "　");
}

$("keyword").addEventListener("input", (event) => {
  state.keyword = event.target.value;
  showAll = false;
  draw();
});

$("reset").addEventListener("click", () => {
  clearChoices();
  showAll = false;
  draw();
});

// 列出所有資源：先清掉選擇，免得選單和結果對不起來
$("show-all").addEventListener("click", () => {
  clearChoices();
  showAll = true;
  draw();
});

// 用 replace：按「上一頁」時不會直接回到這裡
$("leave").addEventListener("click", () => {
  location.replace("https://www.cwa.gov.tw/");
});

draw();
