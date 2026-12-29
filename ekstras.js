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
