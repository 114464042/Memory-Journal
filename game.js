"use strict";

const stories = [
  {
    id: "train", name: "深夜末班車", theme: "城市夜景", icon: "🚆",
    summary: "在從台北出發的末班車上，翻開三件隨身物品，慢慢拼回一路上遇到的善意。",
    opening: [
      "週五深夜，台北車站剛下過一場細雨。你提著背包走進末班區間車，鞋底還黏著月台上細細的水珠。門一關，便利商店的招呼聲、手扶梯的運轉聲，全留在玻璃外面。",
      "找座位的時候，你才發現雙手一直攥著背包的肩帶。你把背包放到膝上，一根手指一根手指地鬆開。對面乘客已經睡著了，手裡的雨傘還好好地夾在兩腳之間。",
      "列車駛出隧道。車窗照出你的臉，也照出遠處依著河岸排開的點點路燈。你把手機調成靜音，望著那片光慢慢退到身後，然後拉開背包的拉鍊。"
    ],
    memories: [
      {
        icon: "🎫", name: "皺摺的舊車票", clue: "筆記本裡的一張橘色硬票",
        text: [
          "你從筆記本抽出一張褪色的自強號車票。背面那句「下次換我請你吃海鮮」被雨水暈開了一點，依然認得出阿哲的字。他的「吃」總寫得比別的字大。",
          "那是你們大學畢業前去花蓮玩的時候。他記錯回程時間，你們就在車站坐了四十分鐘，分著喝一瓶汽水。那天什麼也沒趕上，回想起來卻覺得一整天都很夠用。",
          "手機亮了一下。阿哲問你今天是不是要回老家，他正好在車站附近出差，想找人分一盤炒飯。你把車票攤平，盯著訊息看了一會兒。"
        ],
        tiles: ["月台", "大海", "汽水", "車票", "字跡", "雨聲", "電話", "炒飯", "老友"],
        after: "你拍了張車票的照片傳過去。阿哲很快回了一句「你居然還留著」，接著補上「那我先點，你慢慢來」。你把車票放回原處，這次讓寫著字的那面朝上。",
        choices: ["回他「老地方見」", "傳一張車窗外的照片"]
      },
      {
        icon: "📷", name: "拍立得照片", clue: "去年秋天在陽明山拍的合照",
        text: [
          "相紙邊緣有點受潮。你伸手擦了擦，照片裡一高一矮的身影便從車廂的倒影裡顯出來。你們身後，芒草斜斜地倒向同一邊。",
          "剛搬來台北那陣子，你習慣把工作帶回租屋處。某次星期六，妹妹搭客運來，到了樓下才通知你。她說山上下午會起霧，叫你帶著外套就好。",
          "你們沿著山路走到天快黑。她買了一杯熱美式塞到你手裡，原本想說點什麼，最後只說「先幫我拿一下，有點燙」。後來你們輪流捧著杯子，直到它剛好能入口。"
        ],
        tiles: ["山霧", "芒草", "微光", "相機", "笑聲", "熱咖啡", "夕陽", "背影", "歸途"],
        after: "照片裡妹妹正要開口，嘴巴半張著。你想起拍完她揉著鼻子說風好大，下一秒卻把自己的圍巾推到你這一邊。你在相片背面補上了那天的日期。",
        choices: ["傳訊息說快到家了", "把合照夾回皮夾"]
      },
      {
        icon: "🍱", name: "微溫的便當盒", clue: "上車前順手買的鐵路便當",
        text: [
          "袋子裡除了排骨便當，還有一包湯和一顆滷蛋。便當上貼著黃色便利貼，寫著「這麼晚才下班辛苦了，趁熱吃喔」。你把便條貼到杯蓋上，省得它被湯水弄濕。",
          "鄰座的奶奶轉身找東西，保溫瓶從椅子邊滑下去。溫水在她的鞋尖旁攤開，你從背包抽出衛生紙，兩人各守一邊，順著地板淺淺的紋路把水吸乾。",
          "她重新擰好瓶蓋，摸出兩顆橘子放在你膝上。你說一顆就好，她說兩顆才好拿，袋子有個底。你試著把兩顆並在一起，發現其中一顆長得特別扁。"
        ],
        tiles: ["便條", "熱湯", "滷蛋", "座位", "水珠", "紙巾", "菜籃", "橘子", "道謝"],
        after: "橘子皮帶著果園泥土的清香。你把扁扁的那顆留在口袋，另一顆剝開，分一瓣給她。車窗外剛好掠過一座小橋，橋下的水把街燈拉成了細長的一條。",
        choices: ["收好橘子，向她道謝", "和她聊聊家附近的果園"]
      }
    ],
    endingTitle: "終點站的燈",
    ending: [
      "廣播響起。你把桌上的小東西一件件收好，跟著緩下來的列車往車門走。下車時迎面吹來一點青草味，你這才想起小鎮下過雨以後，聞起來一直是這個樣子。",
      "便利商店門口，阿哲拿著兩罐熱飲朝你揮手。馬路對面的舊轎車閃了兩下雙黃燈。爸爸把車窗搖下來，問你要不要先吃點東西再回家。",
      "你把手伸進口袋，摸到還沒剝的那顆橘子。你想了一下，請他再等兩分鐘。然後你掰開橘子，沿著人行道走回去，把第一瓣遞給阿哲。"
    ]
  },
  {
    id: "rain", name: "雨天的舊書店", theme: "雨天日常", icon: "📚",
    summary: "躲進巷口的舊書店，從借書卡、風鈴和一只茶杯裡，找回可以慢慢度過的午後。",
    opening: [
      "午後的雨把巷子洗得發亮。你原本只是想找一處屋簷等雨小一點，在還沒來得及收傘時，就被舊書店門前掀開一半的布簾吸引。裡面有人在削鉛筆，響聲隔著雨聽起來很輕。",
      "老闆請你把傘擱在門邊，擦擦手再翻書。你照做了。書架之間的走道很窄，地板有一塊總會吱呀作響，你第二次經過時，還故意踩了踩。",
      "窗邊一張方桌上擺著幾樣似曾相識的東西。你把提袋放到椅背，坐下來，決定等手指回暖一點再離開。"
    ],
    memories: [
      {
        icon: "🔖", name: "夾在書裡的借書卡", clue: "有人把歸還日期寫成一道小算式",
        text: [
          "借書卡從一本詩集滑下來。上頭的日期後面跟著一個加七的小算式，鉛筆線很淺，紙面卻留下深深的凹痕。",
          "小時候你總把圖書館的還書日記在房門旁邊，寫完隔天就忘。媽媽後來把卡片夾到你早餐要用的盤子底下，還在旁邊畫一個歪歪的時鐘。",
          "那時你最喜歡在還書前一晚把書讀完，因為客廳安靜，沒有別人知道你還醒著。你讀到最後一頁，才翻回扉頁確認作者的名字。"
        ],
        tiles: ["詩集", "卡片", "鉛筆", "早餐", "日期", "時鐘", "客廳", "末頁", "名字"],
        after: "你把卡片夾回扉頁，和老闆說這一本想帶回家。老闆替你找了張乾燥的紙包書，你順手把今天的日期寫在最上面。",
        choices: ["翻開最喜歡的一頁", "在紙上畫個時鐘"]
      },
      {
        icon: "🎐", name: "窗邊的玻璃風鈴", clue: "很細的聲音，雨停一下時才聽得見",
        text: [
          "一陣風沿著沒有關緊的窗縫進來，風鈴從裡面敲了一下。你得把手上的書闔起來，才聽清楚那一聲。",
          "外婆家也掛過一個風鈴。夏天你躺在地板上等午睡過去，先聽見巷口賣豆花的音樂，再聽見外婆把窗戶打開。",
          "有一次風鈴的紙尾被吹走，你們沿著牆找，在隔壁的盆栽裡摸到它。紙泡軟了，外婆拿一張掛曆裁成長條，讓你把風鈴重新繫上。"
        ],
        tiles: ["窗縫", "風鈴", "微風", "午睡", "豆花", "牆邊", "盆栽", "掛曆", "紙尾"],
        after: "老闆拿來一小張厚紙，說窗邊的紙尾也快鬆了。你在紙上一筆一畫寫了「晴天見」，替風鈴換上一條新的尾巴。",
        choices: ["把窗留一點縫", "坐在旁邊聽一會兒"]
      },
      {
        icon: "🍵", name: "有缺口的茶杯", clue: "杯沿的位置總是剛好避開缺口",
        text: [
          "老闆端來熱茶，手指扶著杯底。杯沿有一個小缺口，轉半圈就能找到平滑的地方。茶很淡，第一口喝起來幾乎只有熱水的味道。",
          "你想起以前住的公寓，室友聽到你開門，會把水壺從廚房拿出來，問你想喝茶還是溫水。有一陣子你連續幾天都說溫水，他就乾脆在玄關放一個保溫瓶。",
          "搬走的那天你說要買一套杯子還他，廣播已經在催搬家車。他略想了一下，拜託你把自己的杯子一起帶去新家。你記得在紙箱最底下墊了兩條乾毛巾。"
        ],
        tiles: ["茶杯", "杯沿", "熱茶", "水壺", "玄關", "溫水", "搬家", "紙箱", "毛巾"],
        after: "杯子放涼了一點，茶味也慢慢出來了。你喝完，把杯柄轉到老闆順手能拿的方向，然後問他這茶叫什麼名字。",
        choices: ["把茶名記進手機", "洗乾淨杯子再還他"]
      }
    ],
    endingTitle: "雨聲留下來了",
    ending: [
      "雨聲越來越稀疏。老闆走到門邊，把裝傘的水桶往裡挪了一點。你下意識抬起手腕看時間，卻先看見袖口已經乾了。",
      "路口有人騎車經過，輪胎壓過一小片亮晶晶的積水。你把包好的書放進提袋，向老闆借了鉛筆，在封面下面加寫一行：等下次下雨，再走同一條路過來。",
      "門闔上的時候，玻璃風鈴輕輕響了一下。你先站在屋簷下把那個聲音聽完，才把傘收進袋子裡，沿著巷子慢慢走回家。"
    ]
  }
];
const app = document.querySelector("#app");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);
const languageLink = document.querySelector("#language-link");
if (location.search) languageLink.search = location.search;
const activeStory = stories.find(story => story.id === query.get("story")) || stories[0];
const selectedNav = document.querySelector(`nav a[href="${page}.html"]`);
selectedNav?.setAttribute("aria-current", "page");

function sectionUrl(story) {
  return `sections.html?story=${story.id}`;
}

function playUrl(story, chapter = "") {
  return `story.html?story=${story.id}${chapter ? "&chapter=" + chapter : ""}`;
}

function storyCard(story) {
  return `<article class="card">
    <span class="symbol" aria-hidden="true">${story.icon}</span>
    <p class="eyebrow">${story.theme} · 約 5–10 分鐘</p>
    <h3>${story.name}</h3><p>${story.summary}</p>
    <div class="actions">
      <a class="button primary" href="${playUrl(story)}" aria-label="遊玩${story.name}">遊玩故事</a>
      <a class="button" href="${sectionUrl(story)}" aria-label="查看${story.name}的章節">查看章節</a>
    </div>
  </article>`;
}

function renderHome() {
  app.innerHTML = `<section class="hero">
    <p class="eyebrow">故事拼圖</p>
    <h1>拾光旅途</h1>
    <p class="intro">選一篇故事，看看旅途中留下了哪些小東西。點選記憶碎片，把散開的片段一塊塊拼回來。想停一下，隨時都可以。</p>
    <a class="button primary" href="filter.html">尋找一篇故事</a>
  </section>
  <section aria-labelledby="story-list"><h2 id="story-list">今晚想讀哪一篇？</h2>
    <div class="grid">${stories.map(storyCard).join("")}</div>
  </section>`;
}

function renderFilter() {
  app.innerHTML = `<h1>搜尋故事</h1>
    <div class="filters"><label>故事關鍵字<input id="keyword" type="search" placeholder="例如：台北、雨天、車票"></label>
      <label>主題<select id="theme"><option value="">全部主題</option>${stories.map(story => `<option>${story.theme}</option>`).join("")}</select></label>
      <button id="clear" type="button">清除篩選</button></div>
    <p id="results-count" class="muted" role="status"></p>
    <div id="results" class="grid"></div>`;
  const keyword = document.querySelector("#keyword");
  const theme = document.querySelector("#theme");
  function update() {
    const term = keyword.value.trim().normalize("NFKC").toLowerCase();
    const matches = stories.filter(story => {
      const searchable = [story.name, story.theme, story.summary, ...story.memories.map(memory => memory.name)].join(" ");
      return (!theme.value || story.theme === theme.value) && searchable.normalize("NFKC").toLowerCase().includes(term);
    });
    document.querySelector("#results-count").textContent = `找到 ${matches.length} 篇故事`;
    document.querySelector("#results").innerHTML = matches.length
      ? matches.map(storyCard).join("")
      : "<p>沒有相符的故事，試試其他關鍵字或主題。</p>";
  }
  keyword.addEventListener("input", update);
  theme.addEventListener("change", update);
  document.querySelector("#clear").addEventListener("click", () => {
    keyword.value = "";
    theme.value = "";
    update();
    keyword.focus();
  });
  update();
}

const storageKey = story => `shiguang-v1-${story.id}`;
const memoryKeys = story => story.memories.map((_, index) => `memory-${index + 1}`);
const isSolved = order => order.every((piece, index) => piece === index);
const validBoard = order => Array.isArray(order) && order.length === 6 &&
  order.every((piece, index) => piece === -1 || piece === index);

function loadProgress(story) {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey(story)));
    return {
      boards: Object.fromEntries(memoryKeys(story)
        .filter(key => validBoard(stored?.boards?.[key])).map(key => [key, stored.boards[key]])),
      last: typeof stored?.last === "string" ? stored.last : "opening"
    };
  } catch {
    return { boards: {}, last: "opening" };
  }
}

function solvedCount(progress) {
  return Object.values(progress.boards).filter(isSolved).length;
}

function renderSections(story) {
  const progress = loadProgress(story);
  const keys = memoryKeys(story);
  const chapters = [
    ["opening", "序章", "進入故事，找到三件藏著回憶的小物。"],
    ...story.memories.map((memory, index) => [
      keys[index], memory.name, progress.boards[keys[index]] && isSolved(progress.boards[keys[index]])
        ? "已完成，可重新閱讀這段記憶。" : memory.clue
    ]),
    ["ending", story.endingTitle, solvedCount(progress) === keys.length ? "已解鎖。" : "完成三塊記憶後解鎖。"]
  ];
  app.innerHTML = `<p class="eyebrow">故事章節</p><h1>${story.name}</h1>
    <div class="actions">${stories.map(item => `<a class="button ${item === story ? "primary" : ""}" href="${sectionUrl(item)}"${item === story ? ' aria-current="page"' : ""}>${item.name}</a>`).join("")}</div>
    <ol class="panel chapter-list">${chapters.map(([key, title, detail]) => `<li>
      ${key === "ending" && solvedCount(progress) !== keys.length ? `<strong>${title}</strong>` : `<a href="${playUrl(story, key)}">${title}</a>`}
      <span class="muted">${detail}</span></li>`).join("")}</ol>
    <a class="button primary" href="${playUrl(story)}">繼續故事</a>`;
}

function shuffledBoard() {
  const order = Array.from({ length: 6 }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  if (isSolved(order)) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

function memoryPicture(story, chapter) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 360;
  const context = canvas.getContext("2d");
  const palettes = [
    ["#182737", "#4d5870", "#f5cb81", "#d48356"],
    ["#252944", "#856076", "#f6c690", "#526879"],
    ["#25283d", "#535673", "#ffcf81", "#bc713e"],
    ["#25273c", "#5a5375", "#f8d3a0", "#ae6954"],
    ["#193443", "#4d7884", "#eddb9f", "#6aa397"],
    ["#282946", "#71647c", "#f6dbac", "#926d55"]
  ];
  const [dark, middle, light, accent] = palettes[chapter + (story === "train" ? 0 : 3)];
  function rect(color, x, y, width, height) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  }
  function oval(color, x, y, rx, ry) {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    context.fill();
  }
  function shape(color, points) {
    context.fillStyle = color;
    context.beginPath();
    points.forEach(([x, y], index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y));
    context.closePath();
    context.fill();
  }
  const sky = context.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, dark);
  sky.addColorStop(1, middle);
  rect(sky, 0, 0, 600, 360);
  for (let i = 0; i < 32; i++) {
    oval(i % 3 === 0 ? light : "#a99f9d", (i * 97 + 17) % 598, (i * 41 + 30) % 259, 1.4, 1.4);
  }
  oval(light, 448, 86, 34, 34);
  shape(middle, [[0, 190], [100, 118], [185, 198], [315, 124], [470, 208], [600, 142], [600, 360], [0, 360]]);
  shape(dark, [[0, 249], [138, 180], [250, 251], [375, 178], [527, 240], [600, 214], [600, 360], [0, 360]]);

  if (story === "train" && chapter === 0) {
    rect(middle, 48, 145, 480, 138);
    rect(accent, 48, 228, 480, 17);
    for (let i = 0; i < 5; i++) {
      rect(light, 75 + 89 * i, 165, 60, 43);
      rect("#8e715d", 101 + 89 * i, 165, 3, 43);
    }
    rect("#eabf84", 0, 302, 600, 4);
    rect("#817d8a", 0, 322, 600, 7);
    for (let i = 0; i < 6; i++) rect(middle, 28 + i * 105, 332, 78, 5);
    rect(dark, 554, 47, 7, 254);
    oval(light, 542, 52, 24, 9);
  } else if (story === "train" && chapter === 1) {
    for (let i = 0; i < 10; i++) {
      const x = i * 64 + 10;
      const y = 230 + (i * 13) % 70;
      shape(accent, [[x, 360], [x + 12, y], [x + 7, 360]]);
      oval(light, x + 12, y, 5, 13);
    }
    shape("#f3e3c9", [[169, 137], [361, 118], [379, 283], [188, 304]]);
    shape(middle, [[184, 150], [346, 134], [357, 242], [198, 260]]);
    shape(dark, [[198, 260], [245, 176], [277, 228], [324, 167], [357, 242]]);
    oval(light, 319, 172, 15, 15);
  } else if (story === "train" && chapter === 2) {
    rect(middle, 0, 245, 600, 115);
    oval(dark, 305, 267, 207, 73);
    oval(accent, 300, 232, 157, 87);
    oval(middle, 300, 231, 132, 65);
    for (const [x, y] of [[251, 207], [346, 247]]) {
      oval("#eb994d", x, y, 47, 41);
      oval(light, x - 11, y - 12, 11, 5);
      oval("#719478", x + 9, y - 35, 17, 7);
    }
    shape(light, [[407, 69], [539, 96], [522, 171], [390, 146]]);
  } else if (chapter === 0) {
    for (let i = 0; i < 6; i++) {
      rect(middle, 0, 116 + 40 * i, 600, 7);
      rect(i % 2 ? accent : dark, i * 83 + 35, 76 + 40 * i, 31, 40);
    }
    rect(dark, 105, 125, 376, 161);
    shape(light, [[119, 127], [291, 144], [453, 126], [450, 259], [289, 277], [119, 257]]);
    rect(accent, 289, 145, 3, 121);
    for (let i = 0; i < 5; i++) {
      rect("#9f7c68", 139, 170 + 13 * i, 123, 2);
      rect("#9f7c68", 316, 170 + 13 * i, 111, 2);
    }
    shape("#9abea0", [[331, 206], [454, 222], [445, 287], [322, 271]]);
  } else if (chapter === 1) {
    for (let i = 0; i < 35; i++) {
      const x = (i * 43 + 37) % 600;
      const y = (i * 53 + 17) % 327;
      shape("#87a6ad", [[x, y], [x + 2, y], [x - 8, y + 19]]);
    }
    rect(dark, 0, 25, 600, 14);
    rect(dark, 39, 20, 16, 340);
    rect(dark, 549, 20, 16, 340);
    rect(light, 290, 35, 2, 120);
    oval(accent, 291, 151, 83, 54);
    oval("#263f51", 291, 187, 79, 18);
    oval(light, 291, 196, 12, 7);
    rect(light, 290, 193, 2, 44);
    shape("#ead4a9", [[269, 231], [318, 242], [304, 316], [256, 302]]);
  } else {
    rect(accent, 0, 219, 600, 141);
    oval(dark, 299, 279, 196, 47);
    oval("#f0d1a2", 299, 263, 166, 35);
    oval("#d59168", 412, 196, 61, 39);
    oval(accent, 412, 196, 44, 26);
    shape(light, [[168, 155], [417, 155], [380, 245], [213, 245]]);
    oval(light, 292, 155, 125, 35);
    oval("#ae703f", 292, 155, 107, 22);
    shape("#efe3c5", [[251, 130], [264, 101], [251, 75], [265, 53], [264, 78], [277, 102]]);
    shape("#efe3c5", [[320, 124], [335, 93], [326, 65], [342, 48], [337, 68], [346, 95]]);
  }
  return canvas.toDataURL();
}

function renderGame(story) {
  const keys = memoryKeys(story);
  let progress = loadProgress(story);
  const eligible = ["opening", "memories", ...keys, "ending"];
  const paragraphs = lines => lines.map(line => `<p>${line}</p>`).join("");
  let saveFailed = false;

  function save() {
    try {
      localStorage.setItem(storageKey(story), JSON.stringify(progress));
      saveFailed = false;
    } catch {
      saveFailed = true;
    }
  }

  function show(requested, moveFocus = false) {
    let chapter = eligible.includes(requested) ? requested : "opening";
    if (chapter === "ending" && solvedCount(progress) < keys.length) chapter = "memories";
    progress.last = chapter;
    languageLink.search = new URLSearchParams({story: story.id, chapter}).toString();
    save();
    app.innerHTML = `<article class="panel game">
      <p class="eyebrow">${story.icon} ${story.name}</p>
      <h1 id="chapter-title" tabindex="-1"></h1>
      <p class="progress" id="progress" aria-live="polite">記憶拼圖 ${solvedCount(progress)}／${keys.length}</p>
      <div id="scene"></div>
      <p class="status" id="notice" role="status"></p>
      <a class="button" href="${sectionUrl(story)}">查看章節</a>
    </article>`;
    const title = document.querySelector("#chapter-title");
    const scene = document.querySelector("#scene");
    const notice = document.querySelector("#notice");
    const storageNotice = "這個瀏覽器目前無法儲存進度。";
    if (saveFailed) notice.textContent = storageNotice;

    function onClick(id, next) {
      document.getElementById(id).addEventListener("click", () => show(next, true));
    }

    if (chapter === "opening") {
      title.textContent = "序章";
      scene.innerHTML = `<div class="story-copy">${paragraphs(story.opening)}</div>
        <button type="button" class="primary" id="open-memories">看看記憶物品</button>`;
      onClick("open-memories", "memories");
    } else if (chapter === "memories") {
      title.textContent = "選擇記憶物品";
      scene.innerHTML = `<p class="intro">點選一件物品，讀完故事後拼起它的六塊碎片。</p>
        <div class="grid">${story.memories.map((memory, index) => {
          const key = keys[index];
          const done = progress.boards[key] && isSolved(progress.boards[key]);
          return `<button type="button" id="${key}"><span class="symbol" aria-hidden="true">${memory.icon}</span>
            ${memory.name}<br><span class="muted">${done ? "已完成" : memory.clue}</span></button>`;
        }).join("")}</div>
        ${solvedCount(progress) === keys.length ? '<p></p><button type="button" class="primary" id="open-ending">閱讀終章</button>' : ""}`;
      keys.forEach(key => onClick(key, key));
      if (solvedCount(progress) === keys.length) onClick("open-ending", "ending");
    } else if (chapter === "ending") {
      title.textContent = story.endingTitle;
      scene.innerHTML = `<div class="story-copy">${paragraphs(story.ending)}</div>
        <div class="actions"><a class="button primary" href="filter.html">選另一篇故事</a>
        <button type="button" id="restart">重新開始這篇</button></div>`;
      document.querySelector("#restart").addEventListener("click", () => {
        if (!window.confirm("要清除這篇故事的拼圖進度，重新開始嗎？")) return;
        progress = { boards: {}, last: "opening" };
        show("opening", true);
      });
    } else {
      const memory = story.memories[keys.indexOf(chapter)];
      title.textContent = memory.name;
      scene.innerHTML = `<div class="story-copy">${paragraphs(memory.text)}</div>
        <div id="memory-game"></div><p><button type="button" id="back-memories">回到記憶物品</button></p>`;
      onClick("back-memories", "memories");
      const area = document.querySelector("#memory-game");
      const image = memoryPicture(story.id, keys.indexOf(chapter));
      const order = progress.boards[chapter] ?? (progress.boards[chapter] = Array(6).fill(-1));
      save();
      if (saveFailed) notice.textContent = storageNotice;
      function reveal(focus = false) {
        area.innerHTML = `<section class="puzzle"><h2 id="solved-title" tabindex="-1">記憶拼好了</h2>
          <div class="finished-picture" role="img" aria-label="${memory.name}的完成圖" style="background-image:url(${image})"></div><p>${memory.after}</p>
          <div class="actions">${memory.choices.map(choice => `<button type="button">${choice}</button>`).join("")}</div>
          <p class="status" id="reaction" role="status"></p>
          ${solvedCount(progress) === keys.length ? '<button class="primary" type="button" id="read-ending">閱讀終章</button>' : ""}</section>`;
        area.querySelectorAll(".actions button").forEach(button => button.addEventListener("click", () => {
          document.querySelector("#reaction").textContent = `你選擇了「${button.textContent}」。`;
          area.querySelectorAll(".actions button").forEach(item => {
            item.setAttribute("aria-pressed", String(item === button));
          });
        }));
        if (solvedCount(progress) === keys.length) onClick("read-ending", "ending");
        if (focus) document.querySelector("#solved-title").focus();
      }

      if (isSolved(order)) {
        reveal();
      } else {
        area.innerHTML = `<section class="puzzle" aria-labelledby="puzzle-title">
          <h2 id="puzzle-title">拼回這段記憶</h2>
          <p id="puzzle-help">把六塊碎片拖進拼板，也可以先點碎片，再點想放的位置。</p>
          <div class="board" aria-label="拼板" role="group">
            ${order.map((_, index) => `<button class="tile slot" type="button" data-slot="${index}"></button>`).join("")}
          </div>
          <p class="status" id="piece-count" role="status"></p>
          <div class="tray" role="group" aria-label="待放置的碎片"></div>
          <div class="actions">
            <button id="hint" type="button" aria-pressed="false">顯示底圖</button>
            <button id="place-one" type="button">拼入一片</button>
            <button id="shuffle" type="button">重新打散</button>
          </div>
          <p id="puzzle-message" class="status" role="status"></p>
        </section>`;
        const board = area.querySelector(".board");
        const slots = [...area.querySelectorAll(".slot")];
        const tray = area.querySelector(".tray");
        const counter = area.querySelector("#piece-count");
        const message = area.querySelector("#puzzle-message");
        let trayOrder = shuffledBoard();
        let selected = null;

        function decorate(tile, piece) {
          tile.style.backgroundImage = `url(${image})`;
          tile.style.backgroundPosition = `${piece % 3 * 50}% ${Math.floor(piece / 3) * 100}%`;
        }

        function paint() {
          slots.forEach((tile, index) => {
            const filled = order[index] === index;
            tile.classList.toggle("filled", filled);
            tile.setAttribute("aria-label", `位置 ${index + 1}${filled ? "，已有碎片" : "，空白"}`);
            if (filled) decorate(tile, index);
          });
          counter.textContent = `碎片進度 ${order.filter(piece => piece !== -1).length}／6`;
          tray.replaceChildren();
          trayOrder.filter(piece => order[piece] === -1).forEach(piece => {
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "tile fragment";
            tile.draggable = true;
            tile.setAttribute("aria-label", `碎片 ${memory.tiles[piece]}`);
            tile.setAttribute("aria-pressed", String(selected === piece));
            decorate(tile, piece);
            tile.addEventListener("click", () => {
              selected = selected === piece ? null : piece;
              tray.querySelectorAll(".fragment").forEach(item => item.setAttribute("aria-pressed", String(item === tile && selected !== null)));
              message.textContent = selected === null ? "已取消選取。" : "請選擇拼板上的位置。";
            });
            tile.addEventListener("dragstart", event => {
              selected = piece;
              event.dataTransfer.setData("text/plain", String(piece));
              event.dataTransfer.effectAllowed = "move";
            });
            tray.append(tile);
          });
        }

        function place(piece, slot) {
          if (piece === null || order[piece] !== -1) {
            message.textContent = "請先選一塊碎片。";
            return;
          }
          if (piece !== slot) {
            message.textContent = "這塊碎片應該放在別的位置，再試一下。";
            return;
          }
          order[slot] = piece;
          selected = null;
          save();
          notice.textContent = saveFailed ? storageNotice : "";
          if (isSolved(order)) {
            document.querySelector("#progress").textContent = `記憶拼圖 ${solvedCount(progress)}／${keys.length}`;
            reveal(true);
            return;
          }
          paint();
          message.textContent = "放好了。";
        }

        board.style.setProperty("--picture", `url(${image})`);
        slots.forEach((slot, index) => {
          slot.addEventListener("click", () => place(selected, index));
          slot.addEventListener("dragover", event => {
            if (selected !== null) event.preventDefault();
          });
          slot.addEventListener("drop", event => {
            event.preventDefault();
            place(selected, index);
          });
        });
        const hint = area.querySelector("#hint");
        hint.addEventListener("click", () => {
          const visible = board.classList.toggle("show-hint");
          hint.textContent = visible ? "隱藏底圖" : "顯示底圖";
          hint.setAttribute("aria-pressed", String(visible));
        });
        area.querySelector("#place-one").addEventListener("click", () => {
          const piece = order.findIndex(value => value === -1);
          place(piece, piece);
        });
        area.querySelector("#shuffle").addEventListener("click", () => {
          trayOrder = shuffledBoard();
          selected = null;
          paint();
          message.textContent = "剩下的碎片已重新打散。";
        });
        paint();
      }
    }
    if (moveFocus) title.focus();
  }

  show(query.get("chapter") || progress.last);
}

const routes = {
  index: renderHome,
  filter: renderFilter,
  story: () => renderGame(activeStory),
  sections: () => renderSections(activeStory)
};
routes[page]?.();


