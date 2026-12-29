const BODY =
  '<rect x="60" y="110" width="240" height="220" rx="70" fill="#6B2447"/><rect x="85" y="92" width="190" height="42" rx="21" fill="#E8607F"/><path fill="#E8607F" d="M180 72C140 10 80 20 92 66C100 100 150 92 180 72ZM180 72C220 10 280 20 268 66C260 100 210 92 180 72Z"/><circle cx="180" cy="74" r="22" fill="#C83E65"/>';
const FACE =
  '<g fill="#FFE3E8"><circle cx="135" cy="215" r="13"/><circle cx="225" cy="215" r="13"/></g><path d="M148 250Q180 282 212 250" fill="none" stroke="#FFE3E8" stroke-width="12" stroke-linecap="round"/>';
const SHOP_URL = "https://shopee.co.id/tokocan.cocowsan";
const DEPTH = 14;

// Link toko
document.querySelectorAll("[data-shop]").forEach((link) => {
  Object.assign(link, { href: SHOP_URL, target: "_blank", rel: "noopener" });
});

// Maskot 3D: lapisan logo ditumpuk agar tampak tebal
const mascot = document.getElementById("mascot");
for (let i = 0; i < DEPTH; i++) {
  const front = i === DEPTH - 1;
  mascot.insertAdjacentHTML(
    "beforeend",
    `<svg viewBox="40 20 280 320" style="transform:translateZ(${(i - DEPTH / 2) * 3}px);filter:brightness(${front ? 1 : 0.75})">${BODY}${front ? FACE : ""}</svg>`,
  );
}

// Miring mengikuti kursor atau sentuhan
function addTilt(area, target, strength) {
  area.addEventListener("pointermove", (event) => {
    const box = area.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    if (target.id === "scene") {
      target.style.setProperty("--rx", `${-y * strength}deg`);
      target.style.setProperty("--ry", `${x * strength}deg`);
    } else {
      target.style.transform = `perspective(700px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg)`;
    }
  });
  area.addEventListener("pointerleave", () => target.removeAttribute("style"));
}
addTilt(document.getElementById("stage"), document.getElementById("scene"), 40);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => addTilt(card, card, 18));
}

// Navigasi mobile
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menuButton");
function setMenu(open) {
  menu.classList.toggle("hidden", !open);
  menu.classList.toggle("flex", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "✕" : "☰";
}
menuButton.addEventListener("click", () =>
  setMenu(menu.classList.contains("hidden")),
);
menu.addEventListener(
  "click",
  (event) => event.target.closest("a") && setMenu(false),
);

document.getElementById("year").textContent = new Date().getFullYear();

// Menu samping dan tombol ke atas, muncul setelah navbar terlewat
const side = document.getElementById("side");
const sideButton = document.getElementById("sideButton");
function setSide(open) {
  side.classList.toggle("open", open);
  sideButton.setAttribute("aria-expanded", open);
  sideButton.textContent = open ? "✕" : "☰";
}
sideButton.addEventListener("click", () =>
  setSide(!side.classList.contains("open")),
);
side.addEventListener(
  "click",
  (event) => event.target.closest("a") && setSide(false),
);
function onScroll() {
  const scrolled = window.scrollY > 200;
  document.body.classList.toggle("scrolled", scrolled);
  if (!scrolled) setSide(false);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
