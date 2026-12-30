// ============ VOUCHER: EDIT DI SINI ============
// Isi code dengan kode ASLI dari Shopee Seller Centre, lalu unggah ulang.
// Selama kosong, situs online menampilkan Tiket Emas "voucher segera hadir".
// Di localhost, tampilan voucher bisa dipratinjau dengan kode uji.
const VOUCHERS = [
  { min: 30, label: "Diskon 10%", code: "" }, // contoh isi: code: 'KODEKAMU10'
  { min: 20, label: "Diskon 5%", code: "" },
];
// Kalau label diganti, tambahkan terjemahannya di bagian EN.
// ===============================================
const IS_LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);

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

// ===== Banner promo: ubah di sini =====
const PROMO = {
  active: true,
  text: "Koleksi gemas Tokocan sudah hadir!",
  button: "Intip di Shopee",
};

function store(key, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    return null; // penyimpanan diblokir: fitur tetap jalan tanpa disimpan
  }
  return value;
}

if (PROMO.active) {
  const banner = element("div", "promo");
  const link = element("a", "underline", PROMO.button);
  Object.assign(link, { href: SHOP_URL, target: "_blank", rel: "noopener" });
  const close = element("button", "promo-close", "✕");
  close.type = "button";
  close.setAttribute("aria-label", "Tutup banner");
  close.addEventListener("click", () => banner.remove());
  banner.append(element("span", "", PROMO.text), link, close);
  document.body.prepend(banner);
}

// ===== Favorit =====
const saved = store("tokocan-favorit");
const favorites = new Set(Array.isArray(saved) ? saved : []);
const emptyNote = document.getElementById("emptyFavorite");
const favoriteChip = element("button", "chip", "Favorit (0)");
favoriteChip.type = "button";
filters.append(favoriteChip);

function refreshFavorites() {
  const onlyFavorites = favoriteChip.classList.contains("active");
  if (onlyFavorites) {
    [...grid.children].forEach((item) => {
      item.hidden = !favorites.has(item.dataset.name);
    });
  }
  favoriteChip.textContent = `Favorit (${favorites.size})`;
  emptyNote.hidden = !(onlyFavorites && favorites.size === 0);
}

[...grid.children].forEach((card, index) => {
  const { name } = PRODUCTS[index];
  const item = element("div", "product");
  item.dataset.name = name;
  item.dataset.category = card.dataset.category;
  const heart = element("button", "heart");
  heart.type = "button";
  heart.setAttribute("aria-label", `Favoritkan ${name}`);
  heart.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3 15 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 15 12 20 12 20z"/></svg>';
  heart.setAttribute("aria-pressed", favorites.has(name));
  heart.addEventListener("click", () => {
    if (!favorites.delete(name)) favorites.add(name);
    heart.setAttribute("aria-pressed", favorites.has(name));
    store("tokocan-favorit", [...favorites]);
    refreshFavorites();
  });
  card.replaceWith(item);
  item.append(card, heart);
});

filters.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  filters
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.toggle("active", c === chip));
  refreshFavorites();
});
refreshFavorites();

// ===== Pemilih kado =====
const PEOPLE = {
  Sahabat: ["Scrunchie", "Mini pouch", "Cute bag set", "Tumbler cantik"],
  "Rekan kerja": ["Gelas cantik", "Tumbler cantik", "Tempat tisu"],
  "Diri sendiri": ["Jepit rambut", "Cermin mini", "Scrunchie"],
};
const HOBBIES = {
  Dandan: "Aksesori",
  Jalan: "Tas",
  Ngeteh: "Minum",
  Beberes: "Rumah",
};
const answers = {};

function showGifts() {
  if (!answers.person || !answers.hobby) return;
  const score = (p) =>
    (p.category === HOBBIES[answers.hobby] ? 2 : 0) +
    (PEOPLE[answers.person].includes(p.name) ? 1 : 0);
  const picks = [...PRODUCTS].sort((a, b) => score(b) - score(a)).slice(0, 2);
  document.getElementById("giftResult").replaceChildren(
    ...picks.map((product) => {
      const card = element("article", "card");
      const image = element("img", "photo");
      image.src = product.image;
      image.alt = product.name;
      card.append(
        image,
        element("h3", "", product.name),
        element("p", "", product.info),
      );
      return card;
    }),
  );
}

function addChoices(containerId, key, choices) {
  const container = document.getElementById(containerId);
  choices.forEach((choice) => {
    const button = element("button", "chip", choice);
    button.type = "button";
    button.addEventListener("click", () => {
      answers[key] = choice;
      [...container.children].forEach((b) =>
        b.classList.toggle("active", b === button),
      );
      showGifts();
    });
    container.append(button);
  });
}
addChoices("giftPerson", "person", Object.keys(PEOPLE));
addChoices("giftHobby", "hobby", Object.keys(HOBBIES));

// ===== Urutkan katalog =====
const sortSelect = document.getElementById("sort");
const initialOrder = [...grid.children];
sortSelect.addEventListener("change", () => {
  const label = (item) => item.querySelector("b").textContent;
  const items = [...initialOrder];
  if (sortSelect.value !== "default") {
    items.sort(
      (a, b) =>
        label(a).localeCompare(label(b)) * (sortSelect.value === "az" ? 1 : -1),
    );
  }
  grid.append(...items);
});

// ===== Bahasa Indonesia / Inggris (teks Indonesia: teks Inggris) =====
const EN = {
  Katalog: "Catalog",
  Keunggulan: "Why us",
  "Cara order": "How to order",
  Kado: "Gifts",
  Testimoni: "Reviews",
  Solusi: "Solutions",
  "Ke Shopee": "Go to Shopee",
  "Pernak-pernik cantik, gemasnya sampai 3D":
    "Pretty little things, cute in 3D",
  "Scrunchie, jepit rambut, cermin mini, pouch, tumbler, dan tempat tisu cantik dalam satu toko.":
    "Scrunchies, hair clips, mini mirrors, pouches, tumblers and pretty tissue holders in one shop.",
  "Belanja di Shopee": "Shop on Shopee",
  "Lihat cara order": "See how to order",
  "Kocok toples": "Shake the jar",
  "Pernah begini?": "Sound familiar?",
  "Ikat rambut hilang terus": "Hair ties keep vanishing",
  "Stok scrunchie dan jepit, satu di tas, satu di meja.":
    "Keep scrunchies and clips in your bag and on your desk.",
  "Isi tas berantakan": "Messy bag",
  "Mini pouch dan tempat tisu bikin semuanya rapi.":
    "Mini pouches and tissue holders keep it tidy.",
  "Bingung cari kado": "Stuck on gift ideas",
  "Cute bag set dan gelas cantik siap jadi hadiah.":
    "Cute bag sets and pretty mugs make lovely gifts.",
  "Katalog gemas": "Cute catalog",
  "Lihat harga di Shopee": "See prices on Shopee",
  "Belum ada favorit. Ketuk ikon hati dulu, ya.":
    "No favorites yet. Tap a heart first.",
  "Kenapa Tokocan": "Why Tokocan",
  "Lucu dan kekinian": "Cute and trendy",
  "Koleksi untuk gaya sehari-hari.": "Picks for everyday style.",
  "Serba ada": "All in one",
  "Dari aksesori sampai tumbler.": "From accessories to tumblers.",
  "Bisa tanya dulu": "Ask first",
  "Cek stok dan warna lewat chat.": "Check stock and colors by chat.",
  "Pilih produk dan varian": "Pick a product and variant",
  "Checkout di Shopee": "Check out on Shopee",
  "Sambut paket gemasmu, buka pelan-pelan ya":
    "Greet your cute parcel and open it gently",
  "Nikmati, lalu beri ulasan": "Enjoy it, then leave a review",
  "Pemilih kado": "Gift finder",
  "Untuk siapa?": "Who is it for?",
  "Sukanya apa?": "What do they enjoy?",
  Sahabat: "Best friend",
  "Rekan kerja": "Coworker",
  "Diri sendiri": "Myself",
  Dandan: "Dressing up",
  Jalan: "Going out",
  Ngeteh: "Tea time",
  Beberes: "Tidying",
  "“Scrunchie-nya lembut dan warnanya manis.”":
    "“The scrunchie is soft and the color is sweet.”",
  "“Tumbler-nya lucu, enak dibawa kerja.”":
    "“Cute tumbler, easy to take to work.”",
  "“Pouch-nya mungil, muat banyak barang.”": "“Tiny pouch that fits a lot.”",
  "“Jepit rambutnya gemas, cocok dipakai harian.”":
    "“Adorable clip, great for every day.”",
  "“Gelasnya cantik, pas buat kado.”": "“Pretty mug, perfect as a gift.”",
  "contoh ulasan": "sample review",
  "Bayar lewat Shopee": "Pay via Shopee",
  "Klaim dengan video unboxing": "Claims need an unboxing video",
  "Chat 09.00–20.00": "Chat 09:00–20:00",
  "Sering ditanyakan": "FAQ",
  "Kapan pesanan dikirim?": "When do you ship?",
  "Order sebelum 14.00 dikirim hari itu (Senin–Sabtu).":
    "Orders before 14:00 ship the same day (Mon–Sat).",
  "Bagaimana cara klaim?": "How do I make a claim?",
  "Chat maksimal 1x24 jam setelah paket diterima, sertakan video unboxing utuh.":
    "Chat us within 24 hours of delivery with a full unboxing video.",
  "Bisa pilih warna?": "Can I choose a color?",
  "Bisa, pilih di kolom varian. Warna bisa sedikit beda karena pencahayaan.":
    "Yes, pick it in the variant options. Colors may differ slightly due to lighting.",
  "Sudah nemu yang gemas?": "Found something cute?",
  "Belanja sekarang": "Shop now",
  Semua: "All",
  Aksesori: "Accessories",
  Tas: "Bags",
  Minum: "Drinkware",
  Rumah: "Home",
  "Ketuk untuk lihat": "Tap to flip",
  Scrunchie: "Scrunchie",
  "Jepit rambut": "Hair clip",
  "Cermin mini": "Mini mirror",
  "Mini pouch": "Mini pouch",
  "Cute bag set": "Cute bag set",
  "Tumbler cantik": "Pretty tumbler",
  "Gelas cantik": "Pretty mug",
  "Tempat tisu": "Tissue holder",
  "Lembut untuk ikat rambut harian.": "Soft for everyday hair ties.",
  "Pemanis gaya yang praktis.": "An easy style accent.",
  "Muat di saku atau pouch.": "Fits in a pocket or pouch.",
  "Rumah untuk barang kecilmu.": "A home for your little things.",
  "Satu set yang kompak.": "A matching set.",
  "Teman minum ke mana saja.": "A drink buddy anywhere.",
  "Manis di meja kerja.": "Sweet on your desk.",
  "Bikin meja lebih rapi.": "Keeps your desk neat.",
  "Toples memilih untukmu": "The jar picked for you",
  "Kocok lagi": "Shake again",
  "Lihat di Shopee": "View on Shopee",
  Tutup: "Close",
  "Koleksi gemas Tokocan sudah hadir!": "Tokocan’s cute collection is here!",
  "Intip di Shopee": "Peek on Shopee",
  "Urutan unggulan": "Featured",
  "Nama A–Z": "Name A–Z",
  "Nama Z–A": "Name Z–A",
};
let language = store("tokocan-bahasa") === "en" ? "en" : "id";

function translate() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    node.original ??= node.nodeValue;
    const text = node.original.trim();
    let english = EN[text] ?? text.replace(/^Favorit \(/, "Favorites (");
    node.nodeValue =
      language === "en" ? node.original.replace(text, english) : node.original;
  }
  document.documentElement.lang = language;
  document.querySelectorAll(".lang-toggle").forEach((button) => {
    button.textContent = language === "id" ? "EN" : "ID";
    button.setAttribute(
      "aria-label",
      language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia",
    );
  });
}

const observer = new MutationObserver(() => {
  observer.disconnect();
  translate();
  observer.observe(document.body, { childList: true, subtree: true });
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".lang-toggle")) return;
  language = language === "id" ? "en" : "id";
  store("tokocan-bahasa", language);
  translate();
});
translate();
observer.observe(document.body, { childList: true, subtree: true });

// ===== Mini game: Tangkap Gemas =====
const arena = document.getElementById("arena");
const player = document.getElementById("player");
const startButton = document.getElementById("startGame");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const bestText = document.getElementById("best");
// Level naik tiap 10 detik: kecepatan jatuh dan jeda antar barang
const LEVELS = [
  { speed: 35, gap: 0.75 },
  { speed: 55, gap: 0.6 },
  { speed: 80, gap: 0.45 },
];
const JAR_SPEED = 95; // batas gerak toples (% lebar arena per detik)
const levelText = document.getElementById("level");
const voucherBox = document.getElementById("voucher");
const game = {
  running: false,
  x: 50,
  target: 50,
  items: [],
  score: 0,
  time: 30,
  last: 0,
  wait: 0,
};

for (let i = 0; i < 10; i++) {
  const front = i === 9;
  player.insertAdjacentHTML(
    "beforeend",
    `<svg viewBox="40 20 280 320" aria-hidden="true" style="transform:translateZ(${i * 3}px);filter:brightness(${front ? 1 : 0.75})">${BODY}${front ? FACE : ""}</svg>`,
  );
}
bestText.textContent = store("tokocan-skor") || 0;

function movePlayer(x) {
  game.target = Math.min(90, Math.max(10, x));
  if (!game.running) stepPlayer(Infinity);
}

function stepPlayer(limit) {
  const move = Math.max(-limit, Math.min(limit, game.target - game.x));
  player.style.setProperty(
    "--turn",
    `${Math.max(-35, Math.min(35, move * 14))}deg`,
  );
  game.x += move;
  player.style.left = `${game.x}%`;
}

function spawn() {
  const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  const node = element("img", "drop");
  node.src = product.image;
  node.alt = "";
  const item = {
    node,
    x: 8 + Math.random() * 84,
    y: -15,
    speed: LEVELS[game.level].speed + Math.random() * 20,
  };
  node.style.left = `${item.x}%`;
  node.style.top = `${item.y}%`;
  arena.append(node);
  game.items.push(item);
}

function pop(x) {
  const label = element("b", "plus", "+1");
  label.style.left = `${x}%`;
  label.addEventListener("animationend", () => label.remove());
  arena.append(label);
}

function loop(now) {
  if (!game.running) return;
  const step = Math.min((now - game.last) / 1000, 0.05);
  game.last = now;
  game.time -= step;
  game.wait -= step;
  game.level = Math.max(0, Math.min(2, Math.floor((30 - game.time) / 10)));
  levelText.textContent = game.level + 1;
  stepPlayer(JAR_SPEED * step);
  if (game.wait <= 0) {
    spawn();
    game.wait = LEVELS[game.level].gap;
  }
  game.items = game.items.filter((item) => {
    item.y += item.speed * step;
    item.node.style.top = `${item.y}%`;
    const caught = item.y > 62 && item.y < 85 && Math.abs(item.x - game.x) < 13;
    if (caught) {
      game.score++;
      pop(item.x);
    }
    if (caught || item.y > 105) item.node.remove();
    return !caught && item.y <= 105;
  });
  scoreText.textContent = game.score;
  timeText.textContent = Math.max(0, Math.ceil(game.time));
  if (game.time > 0) requestAnimationFrame(loop);
  else endGame();
}

function endGame() {
  game.running = false;
  game.items.forEach((item) => item.node.remove());
  game.items = [];
  const best = Math.max(game.score, Number(bestText.textContent));
  store("tokocan-skor", best);
  bestText.textContent = best;
  showVoucher(game.score);
  startButton.textContent = "Main lagi";
  startButton.hidden = false;
}

function celebrate() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#E8607F", "#f4b6c4", "#e3b56b", "#c9a7eb", "#8fd3c8"];
  for (let i = 0; i < 90; i++) {
    const dot = element("i", "confetti");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.background = colors[i % colors.length];
    dot.style.animationDelay = `${Math.random() * 0.8}s`;
    dot.addEventListener("animationend", () => dot.remove());
    document.body.append(dot);
  }
}

function resetGame() {
  voucherBox.replaceChildren();
  Object.assign(game, { score: 0, time: 30, level: 0 });
  scoreText.textContent = 0;
  timeText.textContent = 30;
  levelText.textContent = 1;
  movePlayer(50);
  startButton.textContent = "Mulai main";
  startButton.hidden = false;
}

function ticket(voucher) {
  const code = voucher.code || "TOKOCAN-TIK";
  const card = element("div", "voucher");
  const claim = element("a", "btn bg-berry text-white", "Klaim voucher");
  Object.assign(claim, { href: SHOP_URL, target: "_blank", rel: "noopener" });
  claim.addEventListener("click", () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setTimeout(resetGame, 300); // beri waktu tab Shopee terbuka dulu
  });
  card.append(
    element("p", "", "Selamat, kamu dapat"),
    element("h3", "text-3xl font-semibold", voucher.label),
    element("p", "code", code),
    claim,
    element(
      "small",
      "block mt-4",
      "Kode disalin saat diklaim. Syarat mengikuti voucher di Shopee.",
    ),
  );
  return card;
}

// Selama belum ada kode asli: Tiket Emas sebagai ajakan follow toko
function goldenTicket() {
  const card = element("div", "voucher golden");
  const follow = element(
    "a",
    "btn bg-berry text-white",
    "Follow toko di Shopee",
  );
  Object.assign(follow, { href: SHOP_URL, target: "_blank", rel: "noopener" });
  follow.addEventListener("click", () => setTimeout(resetGame, 300));
  card.append(
    element("p", "font-semibold", "Kamu juara tangkap gemas!"),
    element("h3", "my-2 text-3xl font-semibold", "Tiket Emas Tokocan"),
    element("p", "code", "SEGERA HADIR"),
    element(
      "p",
      "mb-4",
      "Voucher sedang disiapkan. Follow toko supaya tidak ketinggalan.",
    ),
    follow,
  );
  return card;
}

function showVoucher(score) {
  if (score < 20) {
    voucherBox.replaceChildren(
      element("p", "", "Kumpulkan minimal 20 skor untuk membuka hadiah, yuk!"),
    );
    return;
  }
  // Voucher hanya tampil bila kodenya asli
  const voucher = VOUCHERS.find((v) => score >= v.min && (v.code || IS_LOCAL));
  const gift = element("button", "gift");
  gift.type = "button";
  gift.innerHTML = '<span class="lid"></span><span class="box"></span>';
  const hint = element("p", "mt-4 font-semibold", "Ketuk hadiah untuk membuka");
  gift.addEventListener("click", () => {
    gift.disabled = true;
    gift.classList.add("open");
    setTimeout(() => {
      if (!gift.isConnected) return; // pemain sudah mulai game baru
      voucherBox.replaceChildren(voucher ? ticket(voucher) : goldenTicket());
      celebrate();
    }, 900);
  });
  voucherBox.replaceChildren(gift, hint);
  voucherBox.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
}

startButton.addEventListener("click", () => {
  Object.assign(game, {
    running: true,
    score: 0,
    time: 30,
    wait: 0,
    level: 0,
    last: performance.now(),
  });
  startButton.hidden = true;
  voucherBox.replaceChildren();
  arena.focus({ preventScroll: true });
  requestAnimationFrame(loop);
});
["pointermove", "pointerdown"].forEach((type) =>
  arena.addEventListener(type, (event) => {
    const box = arena.getBoundingClientRect();
    movePlayer(((event.clientX - box.left) / box.width) * 100);
  }),
);
arena.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: -8, ArrowRight: 8 }[event.key];
  if (!step) return;
  event.preventDefault();
  movePlayer(game.target + step);
});

Object.assign(EN, {
  Game: "Game",
  "Tangkap Gemas": "Catch the Cuties",
  "Geser toples untuk menangkap barang lucu. Waktumu 30 detik!":
    "Slide the jar to catch cute things. You have 30 seconds!",
  Skor: "Score",
  Waktu: "Time",
  Terbaik: "Best",
  "Mulai main": "Start",
  "Main lagi": "Play again",
  Level: "Level",
  "Skor 20: diskon 5%. Skor 30: gratis ongkir.":
    "Score 20: 5% off. Score 30: free shipping.",
  "Belum dapat voucher. Kumpulkan minimal 20 skor, yuk!":
    "No voucher yet. Score at least 20!",
  "Selamat, kamu dapat": "Congrats, you got",
  "Diskon 5%": "5% off",
  "Gratis ongkir": "Free shipping",
  "Salin kode": "Copy code",
  Tersalin: "Copied",
  "Salin manual, ya": "Please copy it manually",
  "Syarat dan masa berlaku mengikuti voucher di Shopee.":
    "Terms and validity follow the Shopee voucher.",
  "Klaim voucher": "Claim voucher",
  "Diskon 10%": "10% off",
  "Follow toko di Shopee": "Follow our Shopee shop",
  "Tiket Emas Tokocan": "Tokocan Golden Ticket",
  "SEGERA HADIR": "COMING SOON",
  "Voucher sedang disiapkan. Follow toko supaya tidak ketinggalan.":
    "Vouchers are on the way. Follow the shop so you don’t miss out.",
  "Skor 20: buka hadiah kejutan!": "Score 20 to open a surprise gift!",
  "Kumpulkan minimal 20 skor untuk membuka hadiah, yuk!":
    "Score at least 20 to open the gift!",
  "Kamu juara tangkap gemas!": "You are a cutie-catching champ!",
  "Pilihan gemas untukmu": "A cute pick for you",
  "Ketuk hadiah untuk membuka": "Tap the gift to open it",
  "Voucher belum tersedia. Nantikan, ya!":
    "Vouchers are not available yet. Stay tuned!",
  "Kode disalin saat diklaim. Syarat mengikuti voucher di Shopee.":
    "The code is copied when claimed. Shopee voucher terms apply.",
});
translate();
