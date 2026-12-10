"use strict";

const stories = [
  {
    id: "train", name: "Last Train from Taipei", theme: "City Nights", icon: "🚆",
    summary: "Three things in your bag carry small acts of kindness. Unpack them on the last train home from Taipei.",
    opening: [
      "Friday night at Taipei Main Station. Rain still clings to the soles of your shoes as you board the last local train. The doors close on the whir of the escalator and the greeting from the convenience store.",
      "Only when you find a seat do you notice how tightly you have been gripping your backpack straps. You settle the bag on your knees and uncurl your fingers one by one. Across the aisle, someone has fallen asleep with an umbrella tucked neatly between their shoes.",
      "The train leaves the tunnel. In the glass you can see both your face and the streetlights along the river. You silence your phone, watch the lights slide behind you, and unzip your bag."
    ],
    memories: [
      {
        icon: "🎫", name: "A Creased Train Ticket", clue: "An orange ticket tucked inside a notebook",
        text: [
          "You slide a faded Tze-Chiang Express ticket from your notebook. Rain has blurred the promise on the back: “Seafood’s on me next time.” You would know Zhe’s handwriting anywhere. The character for “eat” is a whole size bigger than the rest.",
          "You went to Hualien together just before graduation. He misread the return time, so you spent forty minutes at the station sharing a soda. You missed nearly everything on your list that day. Somehow, looking back, there was plenty of time.",
          "Your phone lights up. Zhe is near your hometown station on business. Are you coming home today? He could use some help with a plate of fried rice. You flatten the ticket against your knee and read the message again."
        ],
        tiles: ["Platform", "Sea", "Soda", "Ticket", "Handwriting", "Rain", "Phone", "Fried rice", "Old friend"],
        after: "You take a picture of the ticket and send it. “You kept that?” he writes. A moment later: “I’ll order. Take your time.” You slip the ticket back into the notebook, this time with his handwriting facing up.",
        choices: ["Reply, “See you at our usual place.”", "Send a photo from the train window"]
      },
      {
        icon: "📷", name: "An Instant Photograph", clue: "A picture from last autumn on Yangmingshan",
        text: [
          "The edges of the print are damp. You wipe the glossy surface and two figures, one tall and one short, emerge from the reflection of the carriage. Behind you both, the silvergrass is bent in the same direction.",
          "When you first moved to Taipei, work followed you home most evenings. One Saturday your little sister took the coach up and called only once she was downstairs. “It’ll get misty on the mountain,” she said. “Just bring a jacket.”",
          "You walked until the path started to dim. She bought a hot Americano and pressed it into your hands. She seemed about to say something. “Hold this a second,” she said at last. “It’s hot.” You took turns warming your hands until the coffee was cool enough to drink."
        ],
        tiles: ["Mountain mist", "Silvergrass", "First light", "Camera", "Laughter", "Hot coffee", "Sunset", "Figures", "Homeward"],
        after: "In the photo your sister’s mouth is half open. A second later, you remember, she rubbed her nose, complained about the wind, and pushed her scarf over to your side. You pencil the date on the back.",
        choices: ["Text your sister that you’re nearly home", "Slip the photo back into your wallet"]
      },
      {
        icon: "🍱", name: "A Warm Bento Box", clue: "A railway lunchbox you picked up before boarding",
        text: [
          "Alongside your pork chop bento are a bag of soup and a braised egg. A yellow note on the lid reads, “Long shift? Have this while it’s hot.” You move the note to your cup lid so the soup won’t splash it.",
          "The older woman next to you reaches for something. Her flask slips off the seat. Warm water pools around her shoes. You pull tissues from your bag, and together you blot it up, following the shallow grooves in the floor.",
          "She tightens the cap and sets two tangerines on your lap. One will do, you tell her. Two sit better in a bag, she insists. You nestle them side by side. One is unusually flat."
        ],
        tiles: ["Note", "Soup", "Braised egg", "Seat", "Droplet", "Tissue", "Basket", "Tangerine", "Thanks"],
        after: "The peel smells faintly of orchard soil. You pocket the flat tangerine, peel the other and offer her a segment. Outside, the train crosses a little bridge. A streetlight stretches into a long thin line on the water.",
        choices: ["Thank her and pocket the fruit", "Ask about the orchards near home"]
      }
    ],
    endingTitle: "Lights at the Last Stop",
    ending: [
      "The announcement comes on. You put your things away one by one and head for the doors as the train slows. A breath of wet grass meets you on the platform. You had forgotten your hometown always smelled like this after rain.",
      "Outside the convenience store, Zhe waves with two cans of something warm. An old car across the road flashes its hazards twice. Dad rolls down the window and asks if you want a bite to eat before heading home.",
      "Your fingers find the last tangerine in your pocket. “Give me two minutes?” you ask. You split the peel as you walk back along the pavement and offer the first segment to Zhe."
    ]
  },
  {
    id: "rain", name: "The Rainy-Day Bookshop", theme: "Rainy Afternoons", icon: "📚",
    summary: "Duck into a secondhand bookshop. A library card, a wind chime and a teacup bring back an afternoon you can take your time with.",
    opening: [
      "The rain has polished the alley to a shine. You are looking for an awning when you notice the half-raised curtain of a secondhand bookshop. Someone inside is sharpening a pencil. Through the rain the sound is barely audible.",
      "The bookseller asks you to leave your umbrella by the door and dry your hands before browsing. The aisles are narrow. One floorboard squeaks. On your second trip past, you step on it on purpose.",
      "A few familiar-looking objects sit on a square table by the window. You hang your bag over the chair, take a seat, and decide to stay until your fingers warm up."
    ],
    memories: [
      {
        icon: "🔖", name: "A Library Card", clue: "Someone worked out the due date in pencil",
        text: [
          "A library card slips out of a book of poems. Beside the date, someone has pencilled a little sum that adds seven. The marks are faint, but the grooves are deep enough to feel.",
          "As a child you wrote due dates beside your bedroom door and forgot them the next day. Eventually Mum slipped the card under your breakfast plate, with a lopsided drawing of a clock.",
          "You liked finishing a book the night before it was due. The living room was quiet and nobody knew you were still awake. Only after the last page did you turn back to the front to check the author’s name."
        ],
        tiles: ["Poems", "Card", "Pencil", "Breakfast", "Date", "Clock", "Living room", "Last page", "Name"],
        after: "You tuck the card inside the cover and tell the bookseller you’d like to take this one home. They find a dry sheet of paper to wrap it in. Across the top, you write today’s date.",
        choices: ["Turn to your favourite page", "Draw a clock on the wrapping"]
      },
      {
        icon: "🎐", name: "A Glass Wind Chime", clue: "A tiny sound you hear when the rain lets up",
        text: [
          "A draught finds the window that won’t quite shut. The chime rings once. You close your book to catch the last of the sound.",
          "Grandma had a chime too. On summer afternoons you lay on the floor waiting for nap time to end. First came the jingle of the tofu pudding cart at the end of the lane, then the sound of Grandma opening the window.",
          "Once the paper tail blew away. You searched along the wall until you found it in a neighbour’s plant pot, soggy beyond repair. Grandma cut a strip from an old calendar and let you tie it on."
        ],
        tiles: ["Window", "Chime", "Breeze", "Nap", "Tofu pudding", "Wall", "Flowerpot", "Calendar", "Paper tail"],
        after: "The bookseller brings a scrap of thick paper. The chime’s tail is coming loose. In your neatest handwriting you write “See you when the sun comes out” and tie the new tail in place.",
        choices: ["Leave the window a little open", "Sit and listen a little longer"]
      },
      {
        icon: "🍵", name: "A Chipped Teacup", clue: "Half a turn finds a smooth place on the rim",
        text: [
          "The bookseller brings you tea, fingers cupped under the base. There is a chip in the rim. You turn it halfway round to find a smooth place to drink. At first the tea tastes almost like hot water.",
          "In your old flat, your housemate would hear you open the door and appear with the kettle. Tea or warm water? One week you kept asking for water, so he left a flask in the hall.",
          "On moving day you offered to buy him a set of cups. The moving van was already calling for you. He thought for a moment, then asked you to take your own cup to the new place. You remember lining the bottom of the box with two dry towels."
        ],
        tiles: ["Cup", "Rim", "Tea", "Kettle", "Hallway", "Warm water", "Moving day", "Box", "Towels"],
        after: "As the cup cools, the flavour comes through. You finish the tea and turn the handle towards the bookseller so it’s easy to pick up. “What’s this tea called?” you ask.",
        choices: ["Save the tea’s name on your phone", "Wash the cup before returning it"]
      }
    ],
    endingTitle: "The Sound That Stays",
    ending: [
      "The raindrops grow further apart. The bookseller nudges the umbrella bucket back inside. You raise your wrist to check the time and notice your cuff has dried.",
      "A bicycle rolls through a bright patch of water at the corner. You put the wrapped book in your bag, borrow the pencil and add a line beneath the title: Next time it rains, come back this way.",
      "The glass chime rings as the door closes. You wait under the awning until the sound fades. Then you slip your umbrella into your bag and walk slowly home."
    ]
  }
];
const app = document.querySelector("#app");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);
const languageLink = document.querySelector("#language-link");
if (location.search) languageLink.search = location.search;
const activeStory = stories.find(story => story.id === query.get("story")) || stories[0];
const selectedNav = document.querySelector(`nav a[href="${page}-en.html"]`);
selectedNav?.setAttribute("aria-current", "page");

function sectionUrl(story) {
  return `sections-en.html?story=${story.id}`;
}

function playUrl(story, chapter = "") {
  return `story-en.html?story=${story.id}${chapter ? "&chapter=" + chapter : ""}`;
}

function storyCard(story) {
  return `<article class="card">
    <span class="symbol" aria-hidden="true">${story.icon}</span>
    <p class="eyebrow">${story.theme} · About 5–10 minutes</p>
    <h3>${story.name}</h3><p>${story.summary}</p>
    <div class="actions">
      <a class="button primary" href="${playUrl(story)}" aria-label="Play ${story.name}">Play story</a>
      <a class="button" href="${sectionUrl(story)}" aria-label="View chapters for ${story.name}">View chapters</a>
    </div>
  </article>`;
}

function renderHome() {
  app.innerHTML = `<section class="hero">
    <p class="eyebrow">Story puzzles</p>
    <h1>Journeys in Pieces</h1>
    <p class="intro">Choose a story and discover the little things left along the way. Pick up a memory and piece its picture together. Pause whenever you like.</p>
    <a class="button primary" href="filter-en.html">Find a story</a>
  </section>
  <section aria-labelledby="story-list"><h2 id="story-list">Which story will you open tonight?</h2>
    <div class="grid">${stories.map(storyCard).join("")}</div>
  </section>`;
}

function renderFilter() {
  app.innerHTML = `<h1>Find stories</h1>
    <div class="filters"><label>Search by keyword<input id="keyword" type="search" placeholder="Try Taipei, rain or ticket"></label>
      <label>Theme<select id="theme"><option value="">All themes</option>${stories.map(story => `<option>${story.theme}</option>`).join("")}</select></label>
      <button id="clear" type="button">Clear filters</button></div>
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
    document.querySelector("#results-count").textContent = `Stories found: ${matches.length}`;
    document.querySelector("#results").innerHTML = matches.length
      ? matches.map(storyCard).join("")
      : "<p>No stories matched. Try another keyword or theme.</p>";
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
    ["opening", "Prologue", "Enter the story and discover three keepsakes."],
    ...story.memories.map((memory, index) => [
      keys[index], memory.name, progress.boards[keys[index]] && isSolved(progress.boards[keys[index]])
        ? "Completed. Revisit this memory whenever you like." : memory.clue
    ]),
    ["ending", story.endingTitle, solvedCount(progress) === keys.length ? "Unlocked." : "Complete all three memories to unlock."]
  ];
  app.innerHTML = `<p class="eyebrow">Chapters</p><h1>${story.name}</h1>
    <div class="actions">${stories.map(item => `<a class="button ${item === story ? "primary" : ""}" href="${sectionUrl(item)}"${item === story ? ' aria-current="page"' : ""}>${item.name}</a>`).join("")}</div>
    <ol class="panel chapter-list">${chapters.map(([key, title, detail]) => `<li>
      ${key === "ending" && solvedCount(progress) !== keys.length ? `<strong>${title}</strong>` : `<a href="${playUrl(story, key)}">${title}</a>`}
      <span class="muted">${detail}</span></li>`).join("")}</ol>
    <a class="button primary" href="${playUrl(story)}">Continue story</a>`;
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
      <p class="progress" id="progress" aria-live="polite">Memories completed ${solvedCount(progress)}/${keys.length}</p>
      <div id="scene"></div>
      <p class="status" id="notice" role="status"></p>
      <a class="button" href="${sectionUrl(story)}">View chapters</a>
    </article>`;
    const title = document.querySelector("#chapter-title");
    const scene = document.querySelector("#scene");
    const notice = document.querySelector("#notice");
    const storageNotice = "Your browser could not save your progress.";
    if (saveFailed) notice.textContent = storageNotice;

    function onClick(id, next) {
      document.getElementById(id).addEventListener("click", () => show(next, true));
    }

    if (chapter === "opening") {
      title.textContent = "Prologue";
      scene.innerHTML = `<div class="story-copy">${paragraphs(story.opening)}</div>
        <button type="button" class="primary" id="open-memories">Explore the keepsakes</button>`;
      onClick("open-memories", "memories");
    } else if (chapter === "memories") {
      title.textContent = "Choose a keepsake";
      scene.innerHTML = `<p class="intro">Choose an object, read its story and fit its six pieces together.</p>
        <div class="grid">${story.memories.map((memory, index) => {
          const key = keys[index];
          const done = progress.boards[key] && isSolved(progress.boards[key]);
          return `<button type="button" id="${key}"><span class="symbol" aria-hidden="true">${memory.icon}</span>
            ${memory.name}<br><span class="muted">${done ? "Completed" : memory.clue}</span></button>`;
        }).join("")}</div>
        ${solvedCount(progress) === keys.length ? '<p></p><button type="button" class="primary" id="open-ending">Read the ending</button>' : ""}`;
      keys.forEach(key => onClick(key, key));
      if (solvedCount(progress) === keys.length) onClick("open-ending", "ending");
    } else if (chapter === "ending") {
      title.textContent = story.endingTitle;
      scene.innerHTML = `<div class="story-copy">${paragraphs(story.ending)}</div>
        <div class="actions"><a class="button primary" href="filter-en.html">Choose another story</a>
        <button type="button" id="restart">Restart this story</button></div>`;
      document.querySelector("#restart").addEventListener("click", () => {
        if (!window.confirm("Clear your progress for this story and start again?")) return;
        progress = { boards: {}, last: "opening" };
        show("opening", true);
      });
    } else {
      const memory = story.memories[keys.indexOf(chapter)];
      title.textContent = memory.name;
      scene.innerHTML = `<div class="story-copy">${paragraphs(memory.text)}</div>
        <div id="memory-game"></div><p><button type="button" id="back-memories">Back to the keepsakes</button></p>`;
      onClick("back-memories", "memories");
      const area = document.querySelector("#memory-game");
      const image = memoryPicture(story.id, keys.indexOf(chapter));
      const order = progress.boards[chapter] ?? (progress.boards[chapter] = Array(6).fill(-1));
      save();
      if (saveFailed) notice.textContent = storageNotice;
      function reveal(focus = false) {
        area.innerHTML = `<section class="puzzle"><h2 id="solved-title" tabindex="-1">Memory complete</h2>
          <div class="finished-picture" role="img" aria-label="Completed picture: ${memory.name}" style="background-image:url(${image})"></div><p>${memory.after}</p>
          <div class="actions">${memory.choices.map(choice => `<button type="button">${choice}</button>`).join("")}</div>
          <p class="status" id="reaction" role="status"></p>
          ${solvedCount(progress) === keys.length ? '<button class="primary" type="button" id="read-ending">Read the ending</button>' : ""}</section>`;
        area.querySelectorAll(".actions button").forEach(button => button.addEventListener("click", () => {
          document.querySelector("#reaction").textContent = `You chose: ${button.textContent}`;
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
          <h2 id="puzzle-title">Piece together this memory</h2>
          <p id="puzzle-help">Drag the six pieces onto the board, or tap a piece and then its space.</p>
          <div class="board" aria-label="Puzzle board" role="group">
            ${order.map((_, index) => `<button class="tile slot" type="button" data-slot="${index}"></button>`).join("")}
          </div>
          <p class="status" id="piece-count" role="status"></p>
          <div class="tray" role="group" aria-label="Available pieces"></div>
          <div class="actions">
            <button id="hint" type="button" aria-pressed="false">Show picture guide</button>
            <button id="place-one" type="button">Place one piece</button>
            <button id="shuffle" type="button">Shuffle pieces</button>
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
            tile.setAttribute("aria-label", `Space ${index + 1}${filled ? ", filled" : ", empty"}`);
            if (filled) decorate(tile, index);
          });
          counter.textContent = `Pieces placed ${order.filter(piece => piece !== -1).length}/6`;
          tray.replaceChildren();
          trayOrder.filter(piece => order[piece] === -1).forEach(piece => {
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "tile fragment";
            tile.draggable = true;
            tile.setAttribute("aria-label", `Piece: ${memory.tiles[piece]}`);
            tile.setAttribute("aria-pressed", String(selected === piece));
            decorate(tile, piece);
            tile.addEventListener("click", () => {
              selected = selected === piece ? null : piece;
              tray.querySelectorAll(".fragment").forEach(item => item.setAttribute("aria-pressed", String(item === tile && selected !== null)));
              message.textContent = selected === null ? "Selection cleared." : "Choose a space on the board.";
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
            message.textContent = "Choose a piece first.";
            return;
          }
          if (piece !== slot) {
            message.textContent = "That piece fits somewhere else. Try another space.";
            return;
          }
          order[slot] = piece;
          selected = null;
          save();
          notice.textContent = saveFailed ? storageNotice : "";
          if (isSolved(order)) {
            document.querySelector("#progress").textContent = `Memories completed ${solvedCount(progress)}/${keys.length}`;
            reveal(true);
            return;
          }
          paint();
          message.textContent = "Piece in place.";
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
          hint.textContent = visible ? "Hide picture guide" : "Show picture guide";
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
          message.textContent = "The remaining pieces have been shuffled.";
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



