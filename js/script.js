/* ============================================================
   Blush Aurora — 4th Monthsary script
   Personalize the CONFIG block below.
   ============================================================ */

const CONFIG = {
  /* ⭐ THE ARCHIVE — every frame from chapters one to three.
     "month" is used by the filter chips (1, 2 or 3).
     Each entry tries .jpg, then .png, then .jpeg if no extension. */
  photos: [
    /* ---------- Chapter 01 (Month one) ---------- */
    { file: "photo1.png", month: 1, caption: "Two halves, one whole heart 💗" },
    { file: "photo2.png", month: 1, caption: "“My Wifey” drawing ⭐" },
    { file: "photo3.png", month: 1, caption: "Our grumpy little cat 🐱" },
    { file: "photo4.jpg", month: 1, caption: "Love Ones — Koni ♥ Yana 🤝" },
    { file: "photo5.png", month: 1, caption: "Us in Roblox 🍓🎮" },
    { file: "photo6.png", month: 1, caption: "Half-heart over video call 🤍" },
    { file: "photo7.png", month: 1, caption: "Playtime — just the two of us 🏆" },
    { file: "photo8.png", month: 1, caption: "OOTD check, Roblox edition 🍓" },
    { file: "photo9.png", month: 1, caption: "My light in the dark 🏮" },
    { file: "photo10.png", month: 1, caption: "Close-up of your cute face 🍓" },
    { file: "photo11.png", month: 1, caption: "A walk through the mansion 🏰" },
    { file: "photo12.png", month: 1, caption: "My hero ⚔️" },
    { file: "photo13.png", month: 1, caption: "It was destiny ✨" },
    { file: "photo14.png", month: 1, caption: "Lava run, chain hands 🧗‍♀️🔥" },
    { file: "photo15.png", month: 1, caption: "In the dark, I won't let go 🖤" },
    { file: "photo16.png", month: 1, caption: "Chess at sunset ♟️🌇" },
    { file: "photo17.png", month: 1, caption: "Drawing together over video call 🎨" },

    /* ---------- Chapter 02 (Month two) ---------- */
    {
      file: "second1.png",
      month: 2,
      caption: "Kahit sa Roblox, yakap pa rin kita 🌋💗",
    },
    {
      file: "second2.png",
      month: 2,
      caption: "Strawberry hat and her little boy 🍓📱",
    },
    {
      file: "second3.png",
      month: 2,
      caption: "Strawberry girl na dala nya ang hubby nya 🍓",
    },
    {
      file: "second4.png",
      month: 2,
      caption: "Close-up ng aking strawberry girl 🍓☁️",
    },
    {
      file: "second5.png",
      month: 2,
      caption: "wala kang buhok, ikaw pa rin ang panalo ko 🎯",
    },
    {
      file: "second6.png",
      month: 2,
      caption: "Pareho tayong nagtatago sa phone📱💗",
    },
    { file: "second7.png", month: 2, caption: "Half-heart each, buo pa rin tayo 🤍" },
    {
      file: "second8.png",
      month: 2,
      caption: "359 hours sa call — hindi pa rin sapat ☎️",
    },
    {
      file: "second9.png",
      month: 2,
      caption: "Night drive sa Roblox, may Santa hat pa 🎄🚗",
    },
    { file: "second10.png", month: 2, caption: "Yung bini baby na kita 🫂💗" },
    {
      file: "second11.png",
      month: 2,
      caption: "Kotse nating may “LOVE” — literal 🚗💗",
    },
    {
      file: "second12.png",
      month: 2,
      caption: "Bike date, kahit sa Roblox lang 🚲💗",
    },
    {
      file: "second13.png",
      month: 2,
      caption: "Calls habang nagguguhit — favorite multitasking 🎨☎️",
    },
    {
      file: "second14.png",
      month: 2,
      caption: "Koni & Yana as cats, puso pa ang buntot 🐱💗",
    },
    {
      file: "second15.jpg",
      month: 2,
      caption: "Puzzle pieces: YOU & ME, laging magkakabit 🧩",
    },
    {
      file: "second16.jpg",
      month: 2,
      caption: "Jellyfish drawings natin, pareho pa rin ang vibe 🌸🎨",
    },
    { file: "second17.jpg", month: 2, caption: "Drawing spider sa call 🎨☎️" },
    {
      file: "second18.jpg",
      month: 2,
      caption: "Mga filter na kalokohan, tawa pa rin tayo 😭✨",
    },
    {
      file: "second19.jpg",
      month: 2,
      caption: "Screenshot sa call — my girl, always 🌸",
    },
    {
      file: "second20.jpg",
      month: 2,
      caption: "Kahit sa reflection ng screen, ikaw pa rin 🖥️💗",
    },

    /* ---------- Chapter 03 (Month three) ---------- */
    { file: "third1.png", month: 3, caption: "My favorite person in the world 💗" },
    {
      file: "third2.png",
      month: 3,
      caption: "Peace sign sabay sa call — kitang-kita ang ngiti natin ✌️💗",
    },
    {
      file: "third3.png",
      month: 3,
      caption: "Tricycle ride sa dilim, kasama pa rin kita 🛺🌙",
    },
    {
      file: "third4.png",
      month: 3,
      caption: "Kahit nakakatakot ang daan, ikaw ang kasama ko 🛺💗",
    },
    {
      file: "third5.png",
      month: 3,
      caption: "Yanna sa tricycle — ganda pa rin kahit madilim 🍓😄",
    },
    {
      file: "third6.png",
      month: 3,
      caption: "Answer the phone! Kahit sa Roblox, tinatawagan kita 📞🍓",
    },
    {
      file: "third7.png",
      month: 3,
      caption: "Nag-explore sa madilim na bahay, ikaw ang ilaw ko 🕯️🍓",
    },
    {
      file: "third8.png",
      month: 3,
      caption: "Holding hands with yanna — hawak kamay sa pink world ✨",
    },
    {
      file: "third9.png",
      month: 3,
      caption: "Blossom world with my love, ayaw ko pang mag-lobby 🌸🐼",
    },
    {
      file: "third10.png",
      month: 3,
      caption: "Start ng obby, pero ikaw pa rin ang finish line 🏁💗",
    },
    {
      file: "third11.png",
      month: 3,
      caption: "Beach Hangout date — kotse at ikaw, kumpleto na 🌸🚗",
    },
    {
      file: "third12.png",
      month: 3,
      caption: "Dalawang kotse, isang puso — road trip sa beach 🚙🌅",
    },
    {
      file: "third13.png",
      month: 3,
      caption: "Sa ilalim ng pulang payong, ikaw pa rin ang saya 🌂💗",
    },
    {
      file: "third14.png",
      month: 3,
      caption: "Sit muna tayo, sabay sa hanging dagat 🪑🌸",
    },
    {
      file: "third15.png",
      month: 3,
      caption: "Golden hour sa beach, golden ka pa rin sa'kin 🌇💛",
    },
    {
      file: "third16.png",
      month: 3,
      caption: "Star-gazing sa boardwalk, tayo lang dalawa 🌌💫",
    },
    {
      file: "third17.png",
      month: 3,
      caption: "Blue sky, blue sea, pero ikaw ang kulay ng araw ko 💗",
    },
    {
      file: "third18.png",
      month: 3,
      caption: "Likod mo lang, pero alam ko nang ikaw iyon 🌴💗",
    },
    {
      file: "third19.png",
      month: 3,
      caption: "Two halves, one heart — same pa rin tayo 🤍",
    },
    {
      file: "third20.png",
      month: 3,
      caption: "Whole call, puro ikaw ang nasa screen ko 🖥️💗",
    },
    {
      file: "third21.png",
      month: 3,
      caption: "Japanese dinner date sa Roblox, sakura ang backdrop 🍜🌸",
    },
    {
      file: "third22.png",
      month: 3,
      caption: "Fine dining with my fine girl — sakura date 🌸🥢",
    },
    {
      file: "third23.png",
      month: 3,
      caption: "Heart Arch — strike a pose! Puso pa rin ang pose natin 💗",
    },
    {
      file: "third24.png",
      month: 3,
      caption: "Swing sa ilalim ng sakura, tahimik pero masaya 🌸🌙",
    },
    {
      file: "third25.png",
      month: 3,
      caption: "Buwan at sakura, ikaw ang sentro ng gabi 🌕💗",
    },
    {
      file: "third26.png",
      month: 3,
      caption:
        "Gazebo na pinaligiran ng ilaw, para tayong nasa fairy tale ✨🏮",
    },
    {
      file: "third27.png",
      month: 3,
      caption: "Naka-frame na tayo — paborito kong litrato 📸💗",
    },
    {
      file: "third28.png",
      month: 3,
      caption: "Golden field, cherry blossoms, at ikaw — perfect scene 🌾🌸",
    },
    {
      file: "third29.png",
      month: 3,
      caption:
        "Nagliliwanag ang damo, pero ikaw pa rin ang pinakamaliwanag ✨",
    },
    {
      file: "third30.png",
      month: 3,
      caption: "Close-up sa ilalim ng sakura, ang ganda mo pa rin 🌸😍",
    },
    {
      file: "third31.png",
      month: 3,
      caption: "Stargaze tayo, pero sa'yo pa rin nakatingin ang mata ko 🌌💗",
    },
    {
      file: "third32.png",
      month: 3,
      caption: "Lotus pond swim, sabay lumulutang sa saya 🪷🌸",
    },
    {
      file: "third33.png",
      month: 3,
      caption: "Heart-shaped sakura tunnel — para sa'yo itong daan 🌸💗",
    },
    {
      file: "third34.png",
      month: 3,
      caption: "Pose naman diyan! Boardwalk date with my girl 🎉🌸",
    },
    {
      file: "third35.png",
      month: 3,
      caption: "Buwan sa harap, ikaw sa tabi — kumpleto ang gabi 🌕💗",
    },
    {
      file: "third36.png",
      month: 3,
      caption: "Kahit tahimik lang, ramdam ko ang yakap mo 🌙",
    },
    {
      file: "third37.png",
      month: 3,
      caption:
        "Follow the trail — kahit sa horror game, ikaw ang kasama ko 🔦🌲",
    },
    {
      file: "third38.png",
      month: 3,
      caption:
        "1000hours sa discord, pero ikaw pa rin ang pinaka-special sa'kin 💗",
    },
    {
      file: "third39.png",
      month: 3,
      caption:
        "Scooter ride sa roblox — kahit virtual, ramdam ko ang saya 🛴💗",
    },
  ],

  /* ⭐ MONTH FOUR TRAIL — the new month-four frames (fourth1–fourth24).
     To add or replace photos: save them in "assets" as fourth25.jpg,
     fourth26.jpg … then add an entry here with the file name and
     your caption. */
  fourthPhotos: [
    {
      file: "fourth1.png",
      caption: "Apat na buwan, at ikaw pa rin ang paborito ko 💗",
    },
    {
      file: "fourth2.png",
      caption: "Bagong frame, parehong kilig ✨",
    },
    {
      file: "fourth3.png",
      caption: "Month four with you — my favorite place 🌸",
    },
    {
      file: "fourth4.png",
      caption: "Another memory na kasama ka 💗",
    },
    {
      file: "fourth5.png",
      caption: "Simple lang, pero espesyal kapag ikaw ang kasama 🌷",
    },
    {
      file: "fourth6.png",
      caption: "Lagi mong napapangiti ang araw ko ☀️",
    },
    {
      file: "fourth7.png",
      caption: "Tayo pa rin, lagi 💗",
    },
    {
      file: "fourth8.jpg",
      caption: "Bagong alaala para sa chapter four 📸",
    },
    {
      file: "fourth9.jpg",
      caption: "With you, kahit saan ay home 🏡",
    },
    {
      file: "fourth10.png",
      caption: "Ikaw ang paborito kong kwento 📖💗",
    },
    {
      file: "fourth11.png",
      caption: "Four months of us, and still counting 🌙",
    },
    {
      file: "fourth12.png",
      caption: "Maliit na sandali, malaking saya ✨",
    },
    {
      file: "fourth13.png",
      caption: "Sa bawat frame, ikaw ang bida 🎀",
    },
    {
      file: "fourth14.png",
      caption: "Masaya ako kapag kasama ka 🥰",
    },
    {
      file: "fourth15.png",
      caption: "Month four, same heart 💞",
    },
    {
      file: "fourth16.png",
      caption: "Dito ko na naman nararamdaman na tama ka 💗",
    },
    {
      file: "fourth17.png",
      caption: "Isang ngiti mo lang, ayos na ang gabi ko 🌙",
    },
    {
      file: "fourth18.png",
      caption: "Salamat sa lahat ng alaala, mahal 🫶",
    },
    {
      file: "fourth19.png",
      caption: "Bagong buwan, parehong pagmamahal 🌷",
    },
    {
      file: "fourth20.png",
      caption: "Kasama ka — iyon ang paborito kong parte 💗",
    },
    {
      file: "fourth21.png",
      caption: "Every day with you feels like a gift 🎁",
    },
    {
      file: "fourth22.png",
      caption: "More months, more memories ✨",
    },
    {
      file: "fourth23.png",
      caption: "Gabi man o araw, ikaw ang liwanag ko 🌙",
    },
    {
      file: "fourth24.jpg",
      caption: "See you on our 5th, wifey ko 💗",
    },
  ],

  /* ⭐ YOUR SONG — drop your own file at "assets/music.mp3".
     Change the title/artist so the player shows the right name.
     Current track: "Shining Stars" by Rafael Krux (FreePD, CC0 / public domain). */
  music: {
    src: "assets/music.mp3",
    title: "Shining Stars",
    artist: "Rafael Krux",
  },
};

/* ---------------- helpers ---------------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
const BURST_CHARS = ["♥", "♡", "✦", "✧", "❀", "·"];
const BURST_COLORS = [
  "#e9478f",
  "#ff7fb6",
  "#ff9fca",
  "#ffb2d9",
  "#c99cf2",
  "#d59cf0",
];
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;
const params = new URLSearchParams(window.location.search);
const stillMode = params.has("still");

/* pointer state shared by the ambient layers */
const pointer = { x: 0, y: 0, has: false };

/* ============================================================
   1. INTRO — enter the blush aurora
   ============================================================ */
const intro = $("#intro");
const openBtn = $("#openBtn");
const introOrb = $("#introOrb");

/* open directly: index.html?skipintro */
if (intro && params.has("skipintro")) {
  intro.hidden = true;
} else {
  document.body.classList.add("is-locked", "is-intro");
}

let introOpening = false;
function openSurprise() {
  if (!intro || introOpening) return;
  introOpening = true;
  intro.classList.add("is-open");
  playMusic();
  const fadeAt = reduceMotion ? 60 : 700;
  const hideAt = reduceMotion ? 180 : 1700;
  setTimeout(() => {
    intro.classList.add("is-out");
    document.body.classList.remove("is-locked", "is-intro");
    /* stay at the very top while the intro fades away */
    if (!window.location.hash) window.scrollTo(0, 0);
  }, fadeAt);
  setTimeout(() => {
    intro.hidden = true;
    if (!window.location.hash) window.scrollTo(0, 0);
    openBtn?.blur();
    introOrb?.blur();
  }, hideAt);
}

if (openBtn) openBtn.addEventListener("click", openSurprise);
if (introOrb) {
  introOrb.addEventListener("click", openSurprise);
  introOrb.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSurprise();
    }
  });
}

/* ============================================================
   2. BLUSH SKY — twinkling sparkles + drifting petals & hearts
   ============================================================ */
const starCanvas = $("#starfield");
const snowCanvas = $("#snow");
const starCtx = starCanvas ? starCanvas.getContext("2d") : null;
const snowCtx = snowCanvas ? snowCanvas.getContext("2d") : null;
const dpr = Math.min(window.devicePixelRatio || 1, 2);
let W = 0;
let H = 0;
let stars = [];
let meteors = [];
let snowflakes = [];

function buildStars() {
  const count = Math.min(120, Math.round((W * H) / 15000));
  const tints = ["#e9478f", "#ff9fca", "#c99cf2", "#ffb2d9", "#ff7fb6"];
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.9 + Math.random() * 1.8,
    a: 0.2 + Math.random() * 0.42,
    phase: Math.random() * Math.PI * 2,
    speed: 0.25 + Math.random() * 0.9,
    spark: Math.random() < 0.42,
    tint: tints[Math.floor(Math.random() * tints.length)],
  }));
}

function buildSnow() {
  const count = Math.min(46, Math.round((W * H) / 36000));
  const petals = ["#ffc0de", "#ffd6eb", "#ff9fca", "#f7b6dc", "#e9c6f5"];
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 2.2 + Math.random() * 3.6,
    vy: 0.16 + Math.random() * 0.55,
    vx: -0.12 + Math.random() * 0.24,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.004 + Math.random() * 0.011,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.015,
    heart: Math.random() < 0.38,
    color: petals[Math.floor(Math.random() * petals.length)],
    a: 0.3 + Math.random() * 0.38,
    depth: 0.4 + Math.random() * 0.6,
  }));
}

function drawSpark(x, y, r) {
  starCtx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i;
    const rad = i % 2 === 0 ? r * 2.1 : r * 0.55;
    const px = x + Math.cos(angle) * rad;
    const py = y + Math.sin(angle) * rad;
    if (i === 0) starCtx.moveTo(px, py);
    else starCtx.lineTo(px, py);
  }
  starCtx.closePath();
  starCtx.fill();
}

function drawStars(t, still) {
  if (!starCtx) return;
  starCtx.clearRect(0, 0, W, H);
  stars.forEach((s) => {
    const twinkle = still
      ? 0.75
      : 0.55 + Math.sin(t * s.speed + s.phase) * 0.45;
    starCtx.globalAlpha = Math.max(0.04, s.a * twinkle);
    starCtx.fillStyle = s.tint;
    if (s.spark) drawSpark(s.x, s.y, s.r);
    else {
      starCtx.beginPath();
      starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }
  });
  if (still) {
    starCtx.globalAlpha = 1;
    return;
  }

  /* occasional rose-gold shooting star */
  if (Math.random() < 0.0018 && meteors.length < 2) {
    meteors.push({
      x: W * (0.28 + Math.random() * 0.6),
      y: H * (0.04 + Math.random() * 0.26),
      vx: -(1.9 + Math.random() * 1.5),
      vy: 0.9 + Math.random() * 1.1,
      life: 1,
    });
  }
  meteors = meteors.filter((m) => {
    m.x += m.vx * 3;
    m.y += m.vy * 3;
    m.life -= 0.012;
    const grad = starCtx.createLinearGradient(
      m.x,
      m.y,
      m.x - m.vx * 18,
      m.y - m.vy * 18,
    );
    grad.addColorStop(
      0,
      `rgba(233, 71, 143, ${Math.max(0, m.life) * 0.65})`,
    );
    grad.addColorStop(0.45, `rgba(201, 156, 242, ${Math.max(0, m.life) * 0.35})`);
    grad.addColorStop(1, "rgba(201, 156, 242, 0)");
    starCtx.globalAlpha = 1;
    starCtx.strokeStyle = grad;
    starCtx.lineWidth = 1.6;
    starCtx.beginPath();
    starCtx.moveTo(m.x, m.y);
    starCtx.lineTo(m.x - m.vx * 18, m.y - m.vy * 18);
    starCtx.stroke();
    return m.life > 0 && m.x > -40 && m.y < H + 40;
  });
  starCtx.globalAlpha = 1;
}

function drawPetal(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, r);
  ctx.bezierCurveTo(-r * 0.9, r * 0.35, -r * 0.95, -r * 0.65, -r * 0.3, -r * 0.95);
  ctx.lineTo(0, -r * 0.6);
  ctx.lineTo(r * 0.3, -r * 0.95);
  ctx.bezierCurveTo(r * 0.95, -r * 0.65, r * 0.9, r * 0.35, 0, r);
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.35);
  ctx.bezierCurveTo(-r * 0.1, r * 0.12, -r * 1.05, -r * 0.22, -r * 1.05, -r * 0.7);
  ctx.bezierCurveTo(-r * 1.05, -r * 1.18, -r * 0.3, -r * 1.32, 0, -r * 0.72);
  ctx.bezierCurveTo(r * 0.3, -r * 1.32, r * 1.05, -r * 1.18, r * 1.05, -r * 0.7);
  ctx.bezierCurveTo(r * 1.05, -r * 0.22, r * 0.1, r * 0.12, 0, r * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawSnow(t, still) {
  if (!snowCtx) return;
  snowCtx.clearRect(0, 0, W, H);
  snowflakes.forEach((f) => {
    if (!still) {
      f.y += f.vy * f.depth + 0.12;
      f.sway += f.swaySpeed;
      f.rot += f.vr;
      f.x += f.vx + Math.sin(f.sway) * 0.4;
      if (f.y > H + 16) {
        f.y = -16;
        f.x = Math.random() * W;
      }
      if (f.x < -18) f.x = W + 16;
      if (f.x > W + 18) f.x = -16;
    }
    snowCtx.globalAlpha = f.a;
    snowCtx.fillStyle = f.color;
    snowCtx.save();
    snowCtx.translate(f.x, f.y);
    snowCtx.rotate(f.rot);
    if (f.heart) {
      drawHeart(snowCtx, f.r);
    } else {
      drawPetal(snowCtx, f.r);
    }
    snowCtx.restore();
  });
  snowCtx.globalAlpha = 1;
}

function resizeCanvases() {
  W = window.innerWidth;
  H = window.innerHeight;
  [
    [starCanvas, starCtx],
    [snowCanvas, snowCtx],
  ].forEach(([cv, cx]) => {
    if (!cv || !cx) return;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  });
  buildStars();
  buildSnow();
  drawStars(0, true);
  drawSnow(0, true);
}

function tick(now) {
  const t = now / 1000;
  drawStars(t, false);
  drawSnow(t, false);
  requestAnimationFrame(tick);
}

if (starCanvas || snowCanvas) {
  resizeCanvases();
  window.addEventListener("resize", resizeCanvases);
  if (!reduceMotion && !stillMode) requestAnimationFrame(tick);
}

/* ============================================================
   3. STARLIGHT BURSTS
   ============================================================ */
function burst(x, y, count, chars, sizeMin, sizeMax) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst-particle";
    el.textContent = chars[Math.floor(Math.random() * chars.length)];
    el.style.color =
      BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 165;
    el.style.left = x - 10 + "px";
    el.style.top = y - 10 + "px";
    el.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
    el.style.setProperty(
      "--dy",
      (Math.sin(angle) * dist - 24).toFixed(1) + "px",
    );
    el.style.setProperty(
      "--rot",
      (Math.random() * 200 - 100).toFixed(0) + "deg",
    );
    el.style.fontSize =
      (sizeMin + Math.random() * (sizeMax - sizeMin)).toFixed(0) + "px";
    el.style.animationDuration = (1.1 + Math.random() * 1.0).toFixed(2) + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

const burstBtn = $("#heartBurstBtn");
if (burstBtn) {
  burstBtn.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 34, BURST_CHARS, 12, 30);
    const closing = $("#closing");
    if (closing) {
      closing.classList.remove("is-burst");
      void closing.offsetWidth;
      closing.classList.add("is-burst");
      setTimeout(() => closing.classList.remove("is-burst"), 1800);
    }
  });
}

document.addEventListener("click", (e) => {
  if (
    Math.random() < 0.22 &&
    !e.target.closest("button, a, .trail, .frame, .chip")
  ) {
    burst(e.clientX, e.clientY, 3, ["✦", "✧", "·"], 7, 14);
  }
});

/* ============================================================
   4. LIVE COUNTER — since 5 September 2026, 11:34 PM
   ============================================================ */
const START = new Date("2026-09-05T23:34:00+08:00").getTime();
const statEls = $$(".stat__num");
let counterStarted = false;

function elapsed() {
  const seconds = Math.max(0, (Date.now() - START) / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor(seconds / 60),
    seconds: Math.floor(seconds),
  };
}

function renderCounter(multiplier = 1) {
  const values = elapsed();
  statEls.forEach((el) => {
    const unit = el.dataset.unit;
    const value = Math.floor(values[unit] * multiplier);
    const text = value.toLocaleString("en-US");
    el.textContent = text;
    el.classList.toggle("is-long", text.length >= 8);
  });
}

function startCounter() {
  if (counterStarted || !statEls.length) return;
  counterStarted = true;

  if (reduceMotion || stillMode) {
    renderCounter();
    setInterval(() => renderCounter(), 1000);
    return;
  }

  const duration = 1400;
  const t0 = performance.now();

  function step(now) {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    renderCounter(eased);
    if (p < 1) requestAnimationFrame(step);
    else setInterval(() => renderCounter(), 1000);
  }

  requestAnimationFrame(step);
}

/* ============================================================
   5. GALLERIES
   ============================================================ */
const EXTENSIONS = ["jpg", "png", "jpeg", "webp"];
const HAS_EXT = /\.(jpe?g|png|webp|gif)$/i;
const galleryItems = [];

function fileLabel(base) {
  return HAS_EXT.test(base) ? `assets/${base}` : `assets/${base}.jpg`;
}

function withFallbacks(img, base, onFail) {
  const paths = HAS_EXT.test(base)
    ? [`assets/${base}`]
    : EXTENSIONS.map((e) => `assets/${base}.${e}`);
  let i = 0;

  img.addEventListener("error", () => {
    i++;
    if (i < paths.length) img.src = paths[i];
    else if (onFail) onFail();
  });

  img.addEventListener("load", () => {
    if (img.naturalWidth > 0) img.classList.add("is-loaded");
  });

  img.src = paths[0];
}

/* ---- Month four trail ---- */
const trailTrack = $("#trailTrack");
let dragMoved = 0;

(CONFIG.fourthPhotos || []).forEach((p, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "trail-card";
  btn.style.setProperty("--tilt", `${idx % 2 === 0 ? -0.9 : 0.8}deg`);
  btn.innerHTML = `
    <span class="trail-card__wrap">
      <img alt="${esc(p.caption)}" draggable="false">
      <span class="trail-card__num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="trail-card__ph">✦<small>${fileLabel(p.file)}</small></span>
    </span>
    <span class="trail-card__cap">${p.caption}</span>
  `;

  const img = btn.querySelector("img");
  withFallbacks(img, p.file, () => btn.classList.add("is-missing"));
  btn.addEventListener("click", () => {
    if (dragMoved > 8) return;
    openLightbox(img);
  });
  trailTrack?.appendChild(btn);
  galleryItems.push({ img, caption: p.caption, group: "fourth", month: 4 });
});

/* drag the trail sideways with a mouse (touch uses native swipe) */
let trailDown = false;
let trailStartX = 0;
let trailStartScroll = 0;

trailTrack?.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  trailDown = true;
  trailStartX = e.clientX;
  trailStartScroll = trailTrack.scrollLeft;
  dragMoved = 0;
  trailTrack.classList.add("is-dragging");
});

window.addEventListener("pointermove", (e) => {
  if (!trailDown) return;
  const dx = e.clientX - trailStartX;
  dragMoved = Math.max(dragMoved, Math.abs(dx));
  if (dragMoved > 6) trailTrack.scrollLeft = trailStartScroll - dx;
});

function endTrailDrag() {
  if (!trailDown) return;
  trailDown = false;
  trailTrack?.classList.remove("is-dragging");
  setTimeout(() => {
    dragMoved = 0;
  }, 0);
}
window.addEventListener("pointerup", endTrailDrag);
window.addEventListener("pointercancel", endTrailDrag);

function trailStep(dir) {
  if (!trailTrack) return;
  const card = trailTrack.querySelector(".trail-card");
  const step = card ? card.getBoundingClientRect().width + 26 : 340;
  trailTrack.scrollBy({
    left: dir * step * 1.5,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}
$("#trailPrev")?.addEventListener("click", () => trailStep(-1));
$("#trailNext")?.addEventListener("click", () => trailStep(1));

/* ---- Archive — every frame from chapters 1–3 ---- */
const archiveGrid = $("#archiveGrid");

CONFIG.photos.forEach((p, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "frame";
  btn.dataset.month = String(p.month);
  btn.innerHTML = `
    <span class="frame__wrap">
      <img alt="${esc(p.caption)}" loading="lazy">
      <span class="frame__num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="frame__cap">${p.caption}</span>
      <span class="frame__ph">✦<small>${fileLabel(p.file)}</small></span>
    </span>
  `;

  const img = btn.querySelector("img");
  withFallbacks(img, p.file, () => btn.classList.add("is-missing"));
  btn.addEventListener("click", () => openLightbox(img));
  archiveGrid?.appendChild(btn);

  const item = {
    img,
    caption: p.caption,
    group: "archive",
    month: Number(p.month),
  };
  galleryItems.push(item);
});

/* filter chips */
const chips = $$(".chip[data-filter]");
let currentFilter = "all";

chips.forEach((chip) => {
  const f = chip.dataset.filter;
  const n =
    f === "all"
      ? CONFIG.photos.length
      : CONFIG.photos.filter((p) => String(p.month) === f).length;
  const count = chip.querySelector("[data-count]");
  if (count) count.textContent = n;
});

function applyFilter(filter) {
  currentFilter = filter;
  chips.forEach((chip) => {
    const on = chip.dataset.filter === filter;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-selected", String(on));
  });
  $$(".frame", archiveGrid || document).forEach((frame) => {
    frame.hidden = !(filter === "all" || frame.dataset.month === filter);
  });
}

chips.forEach((chip) =>
  chip.addEventListener("click", () => applyFilter(chip.dataset.filter)),
);

/* ---- Story — the four LOVE photos (click to enlarge) ---- */
$$(".story-frame__tile").forEach((btn) => {
  const img = btn.querySelector("img");
  if (!img) return;
  if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
  img.addEventListener("load", () => img.classList.add("is-loaded"));
  galleryItems.push({
    img,
    caption: img.alt || "Our LOVE frame",
    group: "love",
  });
  btn.addEventListener("click", () => openLightbox(img));
});

/* ============================================================
   6. LIGHTBOX
   ============================================================ */
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
const lightboxCaption = $("#lightboxCaption");
const lightboxCount = $("#lightboxCount");
const lightboxPrev = $("#lightboxPrev");
const lightboxNext = $("#lightboxNext");
let lbList = [];
let lbIndex = 0;

function listForItem(item) {
  if (item.group === "love") {
    return galleryItems.filter(
      (i) => i.group === "love" && i.img.classList.contains("is-loaded"),
    );
  }
  if (item.group === "fourth") {
    return galleryItems.filter(
      (i) => i.group === "fourth" && i.img.classList.contains("is-loaded"),
    );
  }
  return galleryItems.filter(
    (i) =>
      i.group === "archive" &&
      i.img.classList.contains("is-loaded") &&
      (currentFilter === "all" || String(i.month) === String(currentFilter)),
  );
}

function showLightboxAt(index) {
  if (!lbList.length) return;
  lbIndex = (index + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  lightboxImg.src = item.img.currentSrc || item.img.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightboxCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
  const single = lbList.length < 2;
  lightboxPrev.style.visibility = single ? "hidden" : "visible";
  lightboxNext.style.visibility = single ? "hidden" : "visible";
}

function openLightbox(img) {
  if (!img || !img.classList.contains("is-loaded")) return;
  const item = galleryItems.find((i) => i.img === img);
  if (!item) return;
  lbList = listForItem(item);
  const index = lbList.findIndex((i) => i.img === img);
  if (index < 0) return;

  showLightboxAt(index);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("show"));
  document.body.classList.add("is-locked");
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.classList.remove("show");
  document.body.classList.remove("is-locked");
  setTimeout(() => {
    lightbox.hidden = true;
  }, 350);
}

$("#lightboxClose")?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => showLightboxAt(lbIndex - 1));
lightboxNext?.addEventListener("click", () => showLightboxAt(lbIndex + 1));

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLightboxAt(lbIndex - 1);
  if (e.key === "ArrowRight") showLightboxAt(lbIndex + 1);
});

/* ============================================================
   7. DEEPER LETTER
   ============================================================ */
const deepBtn = $("#deepLetterBtn");
const deepLetter = $("#deepLetter");
const deepLabel = $(".letter__more-label");

if (deepBtn && deepLetter) {
  deepBtn.addEventListener("click", () => {
    const isOpen = !deepLetter.hidden;
    deepLetter.hidden = isOpen;
    deepBtn.classList.toggle("is-open", !isOpen);
    deepBtn.setAttribute("aria-expanded", String(!isOpen));
    if (deepLabel)
      deepLabel.textContent = isOpen
        ? "Read the deeper one"
        : "Hide it for now";

    if (!isOpen) {
      setTimeout(() => {
        deepBtn.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 100);
    }
  });
}

/* ============================================================
   8. MUSIC — our song on the blush radio
   ============================================================ */
const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const musicTitle = $("#musicTitle");
const musicArtist = $("#musicArtist");
const song = CONFIG.music || {};
let musicOn = false;
const idleArtist = song.artist || "Rafael Krux";

if (musicTitle) musicTitle.textContent = song.title || "Shining Stars";
if (musicArtist) musicArtist.textContent = idleArtist;
if (music && song.src) music.src = song.src;
if (musicBtn)
  musicBtn.setAttribute("aria-label", `Play ${song.title || "our song"}`);

function setPlaying(on) {
  musicOn = on;
  musicBtn?.classList.toggle("playing", on);
  document.body.classList.toggle("is-playing", on);
  musicBtn?.setAttribute("aria-pressed", String(on));
  musicBtn?.setAttribute(
    "aria-label",
    `${on ? "Pause" : "Play"} ${song.title || "our song"}`,
  );
}

function playMusic() {
  if (!music || !song.src) return;
  music.volume = 0.55;
  music
    .play()
    .then(() => setPlaying(true))
    .catch(() => {});
}

musicBtn?.addEventListener("click", () => {
  if (!music) return;
  if (musicOn) {
    music.pause();
    setPlaying(false);
  } else {
    playMusic();
  }
});

music?.addEventListener("play", () => setPlaying(true));
music?.addEventListener("pause", () => setPlaying(false));
music?.addEventListener("error", () => {
  if (musicArtist) musicArtist.textContent = "Add music.mp3";
  if (musicBtn) {
    musicBtn.style.opacity = "0.6";
    musicBtn.title = "Add your song at assets/music.mp3";
  }
});

/* ============================================================
   9. SCENE — scroll progress, chapter rail, mobile dock
   ============================================================ */
const dock = $("#dock");
const navLinks = $$(".rail__link, .dock__link");
const progressBar = $("#progressBar");
const heroRidge = $(".ridge--hero");
const navSections = ["top", "story", "numbers", "fourth", "archive", "reasons", "letter", "closing"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

/* pointer glow + aurora hover light */
window.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.has = true;

    const glow = $("#cursorGlow");
    if (glow) {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      glow.classList.add("is-on");
    }
    updateScene();
  },
  { passive: true },
);

document.addEventListener("pointerleave", () => {
  pointer.has = false;
  $("#cursorGlow")?.classList.remove("is-on");
});

let activeNavId = "";
function setActiveSection() {
  if (!navLinks.length || !navSections.length) return;
  const line = window.scrollY + window.innerHeight * 0.42;
  let current = navSections[0];
  navSections.forEach((section) => {
    if (section.offsetTop <= line) current = section;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.section === current.id);
  });

  /* keep the active item visible inside the scrollable mobile dock */
  if (dock && current.id !== activeNavId) {
    activeNavId = current.id;
    const activeDock = dock.querySelector(".dock__link.is-active");
    if (activeDock && dock.scrollWidth > dock.clientWidth + 1) {
      const target =
        activeDock.offsetLeft - (dock.clientWidth - activeDock.offsetWidth) / 2;
      dock.scrollTo({
        left: Math.max(0, target),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }
}

let lastScrollY = window.scrollY;
let ticking = false;

function updateScene() {
  const y = window.scrollY;
  const vh = window.innerHeight || 1;

  /* the ridge drifts down gently as you leave the hero */
  if (!reduceMotion && !stillMode && heroRidge) {
    const p = Math.min(1, y / vh);
    heroRidge.style.transform = `translateY(${(p * 22).toFixed(1)}px)`;
  }

  if (progressBar) {
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progressBar.style.transform = `scaleX(${p})`;
  }
}

function onScroll() {
  const y = window.scrollY;
  const delta = y - lastScrollY;
  if (dock) {
    if (y > 420 && delta > 4) dock.classList.add("is-hidden");
    else if (delta < -4 || y <= 420) dock.classList.remove("is-hidden");
  }
  lastScrollY = y;

  setActiveSection();
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => {
      updateScene();
      ticking = false;
    });
  }
}

updateScene();
setActiveSection();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateScene);

/* ============================================================
   10. SCROLL REVEAL
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

function observeReveals() {
  const revealAll = stillMode;
  if (revealAll) {
    document.body.classList.add("no-motion");
    document.documentElement.style.scrollBehavior = "auto";
    const target = params.get("at");
    if (target) {
      requestAnimationFrame(() => {
        const el = document.getElementById(target);
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 90;
        document.body.style.marginTop = `-${y}px`;
      });
    }
  }
  $$(".reveal").forEach((el) => {
    if (revealAll) el.classList.add("visible");
    else revealObserver.observe(el);
  });
}

observeReveals();

/* ============================================================
   11. COUNTER TRIGGER
   ============================================================ */
const numbersSection = $("#numbers");
if (numbersSection) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounter();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 },
  );
  counterObserver.observe(numbersSection);
}

/* ============================================================
   12. BLUSH GLARE ON PHOTOS
   ============================================================ */
$$(".trail-card, .frame, .story-frame").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    card.style.setProperty(
      "--mx",
      `${((e.clientX - r.left) / r.width) * 100}%`,
    );
    card.style.setProperty(
      "--my",
      `${((e.clientY - r.top) / r.height) * 100}%`,
    );
  });
});

if (finePointer && !reduceMotion) {
  $$(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}
