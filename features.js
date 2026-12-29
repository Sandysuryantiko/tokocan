// Gambar ilustrasi ditanam di sini. Untuk foto asli, ganti mis. image: 'img/scrunchie.jpg'
const ART = {
  scrunchie:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><circle cx="100" cy="70" r="36" fill="none" stroke="#f4b6c4" stroke-width="26"/><circle cx="100" cy="70" r="36" fill="none" stroke="#E8607F" stroke-width="26" stroke-dasharray="10 12"/></svg>',
  jepit:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><g stroke-linecap="round" stroke-width="18"><path d="M55 95L135 35" stroke="#E8607F"/><path d="M75 112L155 52" stroke="#f4b6c4"/></g><circle cx="135" cy="35" r="12" fill="#6B2447"/></svg>',
  cermin:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><rect x="92" y="90" width="16" height="42" rx="8" fill="#E8607F"/><circle cx="100" cy="58" r="46" fill="#E8607F"/><circle cx="100" cy="58" r="34" fill="#dff1fb"/><path d="M80 52q6-16 22-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>',
  pouch:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><rect x="42" y="45" width="116" height="78" rx="28" fill="#f4b6c4"/><path d="M50 58h100" stroke="#6B2447" stroke-width="6" stroke-dasharray="8 5"/><circle cx="150" cy="66" r="9" fill="#E8607F"/><g fill="#6B2447"><circle cx="90" cy="92" r="4"/><circle cx="112" cy="92" r="4"/></g><path d="M93 101q8 8 16 0" fill="none" stroke="#6B2447" stroke-width="3" stroke-linecap="round"/></svg>',
  bagset:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><path d="M62 60V45a22 22 0 0 1 44 0v15" fill="none" stroke="#6B2447" stroke-width="7"/><rect x="45" y="55" width="80" height="70" rx="16" fill="#E8607F"/><rect x="115" y="85" width="48" height="40" rx="14" fill="#f4b6c4"/></svg>',
  tumbler:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><path d="M108 30l14-24" stroke="#6B2447" stroke-width="7" stroke-linecap="round"/><path d="M68 40h64l-10 92H78z" fill="#f4b6c4"/><rect x="62" y="28" width="76" height="16" rx="8" fill="#E8607F"/><circle cx="100" cy="86" r="15" fill="#fff"/></svg>',
  gelas:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><path d="M132 62c32 0 32 42-4 42" fill="none" stroke="#E8607F" stroke-width="10"/><path d="M55 48h80v54q0 28-40 28t-40-28z" fill="#E8607F"/><path d="M80 34q-10-10 0-22M108 34q-10-10 0-22" fill="none" stroke="#f4b6c4" stroke-width="6" stroke-linecap="round"/></svg>',
  tisu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" xmlns:c2pa="http://c2pa.org/manifest"><rect width="200" height="140" fill="#fff5f7"/><path d="M75 65l8-45 22 18 22-14-4 41z" fill="#fff" stroke="#f4b6c4" stroke-width="3"/><rect x="40" y="62" width="120" height="66" rx="18" fill="#E8607F"/><rect x="66" y="62" width="68" height="10" rx="5" fill="#6B2447"/><g fill="#6B2447"><circle cx="90" cy="92" r="4"/><circle cx="112" cy="92" r="4"/></g><path d="M93 101q8 8 16 0" fill="none" stroke="#6B2447" stroke-width="3" stroke-linecap="round"/></svg>',
};
const toImage = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const PRODUCTS = [
  {
    name: "Scrunchie",
    category: "Aksesori",
    info: "Lembut untuk ikat rambut harian.",
    image: toImage(ART.scrunchie),
  },
  {
    name: "Jepit rambut",
    category: "Aksesori",
    info: "Pemanis gaya yang praktis.",
    image: toImage(ART.jepit),
  },
  {
    name: "Cermin mini",
    category: "Aksesori",
    info: "Muat di saku atau pouch.",
    image: toImage(ART.cermin),
  },
  {
    name: "Mini pouch",
    category: "Tas",
    info: "Rumah untuk barang kecilmu.",
    image: toImage(ART.pouch),
  },
  {
    name: "Cute bag set",
    category: "Tas",
    info: "Satu set yang kompak.",
    image: toImage(ART.bagset),
  },
  {
    name: "Tumbler cantik",
    category: "Minum",
    info: "Teman minum ke mana saja.",
    image: toImage(ART.tumbler),
  },
  {
    name: "Gelas cantik",
    category: "Minum",
    info: "Manis di meja kerja.",
    image: toImage(ART.gelas),
  },
  {
    name: "Tempat tisu",
    category: "Rumah",
    info: "Bikin meja lebih rapi.",
    image: toImage(ART.tisu),
  },
];

const grid = document.getElementById("products");
const filters = document.getElementById("filters");

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function productCard(product) {
  const card = element("button", "flip");
  card.type = "button";
  card.dataset.category = product.category;
  const inner = element("span", "flip-inner");
  const front = element("span", "face");
  if (product.image) {
    const image = element("img", "photo");
    image.src = product.image;
    image.alt = product.name;
    front.append(image);
  } else {
    front.append(element("span", "photo", "Foto menyusul"));
  }
  front.append(
    element("b", "", product.name),
    element("small", "", "Ketuk untuk lihat"),
  );
  const back = element("span", "face back");
  back.append(
    element("b", "", product.name),
    element("span", "", product.info),
  );
  inner.append(front, back);
  card.append(inner);
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  return card;
}
grid.append(...PRODUCTS.map(productCard));

["Semua", ...new Set(PRODUCTS.map((p) => p.category))].forEach(
  (category, index) => {
    const chip = element("button", index ? "chip" : "chip active", category);
    chip.type = "button";
    chip.addEventListener("click", () => {
      filters
        .querySelectorAll(".chip")
        .forEach((c) => c.classList.toggle("active", c === chip));
      [...grid.children].forEach((card) => {
        card.hidden =
          category !== "Semua" && card.dataset.category !== category;
      });
    });
    filters.append(chip);
  },
);

// Kocok toples
const dialog = document.getElementById("prize");
const stage = document.getElementById("stage");
const shakeButtons = document.querySelectorAll(".shake-button");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastPick;

function confetti() {
  const colors = ["#E8607F", "#f4b6c4", "#e3b56b", "#c9a7eb"];
  for (let i = 0; i < 40; i++) {
    const dot = element("i", "confetti");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.background = colors[i % colors.length];
    dot.style.animationDelay = `${Math.random() * 0.4}s`;
    dot.addEventListener("animationend", () => dot.remove());
    dialog.append(dot);
  }
}

function showPrize() {
  const others = PRODUCTS.filter((p) => p !== lastPick);
  lastPick = others[Math.floor(Math.random() * others.length)];
  document.getElementById("prizeImage").src = lastPick.image;
  document.getElementById("prizeImage").alt = lastPick.name;
  document.getElementById("prizeName").textContent = lastPick.name;
  document.getElementById("prizeInfo").textContent = lastPick.info;
  stage.classList.remove("shaking");
  shakeButtons.forEach((button) => {
    button.disabled = false;
  });
  dialog.showModal();
  if (!calm) confetti();
}

shakeButtons.forEach((button) =>
  button.addEventListener("click", () => {
    if (dialog.open) dialog.close();
    shakeButtons.forEach((b) => {
      b.disabled = true;
    });
    stage.scrollIntoView({
      behavior: calm ? "auto" : "smooth",
      block: "center",
    });
    stage.classList.add("shaking");
    setTimeout(showPrize, calm ? 0 : 1300);
  }),
);
document
  .getElementById("closePrize")
  .addEventListener("click", () => dialog.close());
