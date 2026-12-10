const slides = Array.from(document.querySelectorAll(".slide")),
  prev = document.querySelector("#prev"),
  next = document.querySelector("#next"),
  full = document.querySelector("#full");
let index = 0;
const chapters = slides.map((slide, i) => {
  const button = document.createElement("button");
  button.setAttribute("aria-label", i + 1 + " / " + slide.getAttribute("aria-label"));
  button.onclick = () => show(i);
  document.querySelector(".rail").append(button);
  return button;
});
function show(n) {
  document.querySelector(".stage").style.setProperty("--travel", n < index ? "-2.4cqw" : "2.4cqw");
  index = Math.max(0, Math.min(slides.length - 1, n));
  slides.forEach((s, i) => {
    s.classList.toggle("on", i === index);
    s.inert = i !== index;
    s.setAttribute("aria-hidden", String(i !== index));
  });
  document.querySelector("#count").textContent =
    String(index + 1).padStart(2, "0") + " / " + slides.length;
  chapters.forEach((b, i) => {
    b.classList.toggle("past", i < index);
    b.setAttribute("aria-current", String(i === index));
  });
  document.querySelector(".corner-codes").hidden = slides[index].matches(".welcome, .close");
  document.querySelector("#campus-note").hidden = !slides[index].dataset.note;
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  history.replaceState(null, "", "#" + (index + 1));
}
function fromHash() {
  let n = Number(location.hash.slice(1));
  show(Number.isInteger(n) && n > 0 ? n - 1 : 0);
}
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    full.title = "请使用浏览器菜单进入全屏";
  }
}
prev.onclick = () => show(index - 1);
next.onclick = () => show(index + 1);
full.onclick = fullscreen;
addEventListener("hashchange", fromHash);
addEventListener("keydown", (e) => {
  if (document.querySelector(".stage dialog[open]")) return;
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === " " && e.target instanceof HTMLButtonElement) return;
  let m = {
    ArrowRight: index + 1,
    PageDown: index + 1,
    " ": index + 1,
    ArrowLeft: index - 1,
    PageUp: index - 1,
    Home: 0,
    End: slides.length - 1,
  };
  if (e.key in m) {
    e.preventDefault();
    show(m[e.key]);
  } else if (e.key.toLowerCase() === "f") fullscreen();
});
let x = 0,
  y = 0;
addEventListener(
  "touchstart",
  (e) => {
    x = e.changedTouches[0].clientX;
    y = e.changedTouches[0].clientY;
  },
  { passive: true },
);
addEventListener(
  "touchend",
  (e) => {
    let dx = e.changedTouches[0].clientX - x,
      dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);
fromHash();

const stage = document.querySelector(".stage"),
  canvas = document.querySelector(".orbit-art"),
  pen = canvas.getContext("2d"),
  still = matchMedia("(prefers-reduced-motion: reduce)");
let raf = 0;
function drawOrbit(ms) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    ratio = Math.min(devicePixelRatio || 1, 2);
  if (!w || !h) return;
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  pen.clearRect(0, 0, w, h);
  pen.translate(w * 0.47, h * 0.52);
  let u = Math.min(w * 0.115, h * 0.28),
    t = still.matches ? 0.4 : ms * 0.0002;
  const proj = (x, y, z) => {
    let a = x * Math.cos(t) - z * Math.sin(t),
      b = x * Math.sin(t) + z * Math.cos(t);
    return [a * u, (y * 0.87 + b * 0.48) * u];
  };
  let pts = Array.from({ length: 8 }, (_, i) =>
    proj(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1),
  );
  pen.lineWidth = 1.1;
  for (let i = 0; i < 8; i++)
    for (let d of [1, 2, 4])
      if (!(i & d)) {
        pen.beginPath();
        pen.moveTo(...pts[i]);
        pen.lineTo(...pts[i | d]);
        pen.strokeStyle = d === 2 ? "#ffc69f" : "#a8b7d2";
        pen.stroke();
      }
  for (let k = 0; k < 3; k++) {
    pen.save();
    pen.rotate(-0.23 + k * 0.05);
    let rx = w * (0.35 + k * 0.025),
      ry = h * (0.16 + k * 0.045);
    pen.strokeStyle = "rgba(255,188,145," + (0.42 - k * 0.1) + ")";
    pen.beginPath();
    pen.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    pen.stroke();
    let a = t * (1 + k * 0.16) + k * 2.1;
    pen.fillStyle = "#ffcea8";
    pen.shadowColor = "#ffa269";
    pen.shadowBlur = 9;
    pen.beginPath();
    pen.arc(rx * Math.cos(a), ry * Math.sin(a), Math.max(1.6, w * 0.0055), 0, 7);
    pen.fill();
    pen.restore();
  }
  if (slides[index].contains(canvas) && !still.matches && !document.hidden)
    raf = requestAnimationFrame(drawOrbit);
}
function motion() {
  cancelAnimationFrame(raf);
  if (slides[index].contains(canvas)) drawOrbit(performance.now());
  stage.classList.remove("pulse");
  void stage.offsetWidth;
  stage.classList.add("pulse");
}
new MutationObserver(motion).observe(document.querySelector("#count"), { childList: true });
addEventListener("resize", () => {
  if (slides[index].contains(canvas)) motion();
});
document.addEventListener("visibilitychange", motion);
motion();
function flash(el) {
  el.classList.remove("reveal-value");
  void el.offsetWidth;
  el.classList.add("reveal-value");
}

const valueFrames = new WeakMap();
function rollNumber(node, target, suffix = "") {
  cancelAnimationFrame(valueFrames.get(node));
  const start = Number(node.textContent.replace(/[^0-9]/g, ""));
  const begin = performance.now();
  function paint(now) {
    const phase = still.matches ? 1 : Math.min(1, (now - begin) / 520);
    const value = Math.round(start + (target - start) * (1 - Math.pow(1 - phase, 3)));
    node.textContent = value.toLocaleString("en-US") + suffix;
    if (phase < 1) valueFrames.set(node, requestAnimationFrame(paint));
  }
  paint(begin);
}

const stageBtns = [...document.querySelectorAll(".stage-options [data-stage]")],
  totals = ["200", "700", "1,700"],
  stageNames = ["首轮报名审核通过", "晋级复赛", "决赛前十名"];
stageBtns.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      stageBtns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      const total = document.querySelector(".total");
      total.firstChild.textContent = stageNames[i] + "，每队累计最高 ";
      rollNumber(total.querySelector("b"), Number(totals[i].replace(",", "")), " 元");
    }),
);

const photoView = document.querySelector(".photo-view");
for (const button of document.querySelectorAll(".corner-codes button, .welcome-codes button, .closing-qr")) {
  const source = button.querySelector("img");
  button.onclick = () => {
    const img = photoView.querySelector("img");
    img.src = source.src;
    img.alt = source.alt;
    photoView.querySelector("p").textContent = button.dataset.caption;
    photoView.showModal();
  };
}
for (const img of document.querySelectorAll(".photos img")) {
  const caption = img.closest("figure").querySelector("figcaption").textContent;
  const open = document.createElement("button");
  open.className = "photo-open";
  open.setAttribute("aria-label", "放大照片：" + caption);
  img.before(open);
  open.append(img);
  open.addEventListener("click", () => {
    const large = photoView.querySelector("img");
    large.src = img.src;
    large.alt = img.alt;
    photoView.querySelector("p").textContent = caption;
    photoView.showModal();
  });
}
photoView.querySelector(".dismiss").onclick = () => photoView.close();
photoView.addEventListener("click", (event) => {
  if (event.target === photoView) photoView.close();
});

document.querySelector(".source-open").onclick = () => {
  const im = photoView.querySelector("img");
  im.src = document.querySelector("#pg-source").src;
  im.alt = "Paul Graham 关于 AI 与创业机会的三段原帖";
  photoView.querySelector("p").textContent = "Paul Graham（@paulg） · 4 月 24 日";
  photoView.classList.add("source-image");
  photoView.showModal();
};
photoView.addEventListener("close", () => photoView.classList.remove("source-image"));
document
  .querySelectorAll(".timeline>div,.partnerrows>div")
  .forEach((el, i) => el.style.setProperty("--beat", i * 0.75 + "s"));

const pixelCanvas = document.querySelector(".buddy-screen canvas"),
  pixelPen = pixelCanvas.getContext("2d");
const species = [
  {
    name: "丹顶鹤",
    sprite: [
      ".............rr...",
      "............wwwwwy",
      "............kw....",
      "............kw....",
      "............kw....",
      "....www....www....",
      "..wwwwwwwwwww.....",
      ".kkwwwwwwwww......",
      "kkk.wwwwwww.......",
      ".....w..w.........",
      ".....k..k.........",
      ".....k..k.........",
      "....kk..kk........",
    ],
  },
  {
    name: "麋鹿",
    sprite: [
      "........a...a.a...",
      ".......aa...aaa...",
      "........aa.aa.....",
      ".........aaa......",
      "........ttttt.....",
      "........ttktww....",
      "...tttttttttty....",
      "..tttttttttt......",
      ".tttttttttt.......",
      "..t.t...t.t.......",
      "..t.t...t.t.......",
      "..k.k...k.k.......",
    ],
  },
  {
    name: "招潮蟹",
    sprite: [
      ".ooo..............",
      "oo.oo.............",
      "oo..o.......o.o...",
      ".ooo...k.k...oo...",
      "..ooo.ttttt..o....",
      "....ottttttto.....",
      "..oottttttttoo....",
      ".oo.otttttto.oo...",
      "...oo......oo.....",
      "..oo........oo....",
    ],
  },
];
const colors = {
  r: "#ff745d",
  w: "#e4f4d9",
  k: "#6b8491",
  y: "#ffd38d",
  a: "#ffc59b",
  t: "#db936e",
  o: "#ff9577",
};
let buddy = 0,
  builds = 1,
  builtAt = -10000,
  buddyFrame = 0,
  lastPixel = 0;
function paintBuddy(ms) {
  const g = pixelPen,
    grid = pixelCanvas;
  g.fillStyle = "#112225";
  g.fillRect(0, 0, grid.width, grid.height);
  for (let x = 4; x < 168; x += 8)
    for (let y = 4; y < 80; y += 8) {
      g.fillStyle = "#284140";
      g.fillRect(x, y, 1, 1);
    }
  const progress = still.matches ? 1 : Math.min(1, Math.max(0, (ms - builtAt) / 620)),
    bob = still.matches ? 0 : Math.round(Math.sin(ms / 550) * 1.4);
  g.fillStyle = "#405b50";
  g.fillRect(40, 67, 86, 1);
  g.fillStyle = "#8ef3b6";
  g.fillRect(20, 12, 8, 1);
  g.fillRect(20, 12, 1, 7);
  g.fillRect(140, 61, 8, 1);
  g.fillRect(147, 55, 1, 7);
  species[buddy].sprite.forEach((line, y) => {
    [...line].forEach((ch, x) => {
      if (!colors[ch]) return;
      const d = 1 - progress,
        dx = Math.sin(x * 12 + y * 1.7) * 52 * d,
        dy = Math.cos(y * 8 + x) * 24 * d;
      g.fillStyle = colors[ch];
      g.fillRect(Math.round(57 + x * 3 + dx), Math.round(23 + y * 3 + bob + dy), 3, 3);
    });
  });
  if (progress < 1) {
    g.fillStyle = "#baffcf";
    g.fillRect(24, Math.floor(9 + progress * 56), 120, 1);
  }
}
function loopBuddy(ms) {
  if (!slides[index].contains(pixelCanvas) || document.hidden) return;
  if (ms - lastPixel > 32) {
    paintBuddy(ms);
    lastPixel = ms;
  }
  if (!still.matches) buddyFrame = requestAnimationFrame(loopBuddy);
}
function syncBuddy() {
  cancelAnimationFrame(buddyFrame);
  if (slides[index].contains(pixelCanvas)) {
    paintBuddy(performance.now());
    if (!still.matches) buddyFrame = requestAnimationFrame(loopBuddy);
  }
}
document.querySelector(".compile").onclick = () => {
  buddy = (buddy + 1) % species.length;
  builtAt = performance.now();
  document.querySelector(".pixel-readout strong").textContent = species[buddy].name;
  document.querySelector(".pixel-readout b").textContent = String(++builds).padStart(3, "0");
  syncBuddy();
};
new MutationObserver(syncBuddy).observe(document.querySelector("#count"), { childList: true });
document.addEventListener("visibilitychange", syncBuddy);
syncBuddy();

const mapButtons = [...document.querySelectorAll(".map-controls button")];
function highlightStop(i) {
  mapButtons.forEach((button, j) => button.setAttribute("aria-pressed", String(i === j)));
  document
    .querySelectorAll(".timeline>div,.map-pixels rect")
    .forEach((item, j) => item.classList.toggle("chosen", j % 5 === i));
}
mapButtons.forEach((button, i) => (button.onclick = () => highlightStop(i)));
highlightStop(0);
