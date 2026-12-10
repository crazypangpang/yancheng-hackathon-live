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
photoView.querySelector(".dismiss").onclick = () => photoView.close();
photoView.addEventListener("click", (event) => {
  if (event.target === photoView) photoView.close();
});
