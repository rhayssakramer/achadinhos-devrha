const categoryIcons = {
  Monitores: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="18" rx="2"/><path d="M11 27h10M16 23v4"/></svg>',
  Teclados: '<svg viewBox="0 0 32 32"><rect x="2" y="7" width="28" height="18" rx="2"/><path d="M6 12h2m3 0h2m3 0h2m3 0h2m3 0h2M6 16h2m3 0h2m3 0h2m3 0h2m3 0h2M8 21h16"/></svg>',
  Mouses: '<svg viewBox="0 0 32 32"><rect x="9" y="3" width="14" height="24" rx="7"/><path d="M16 3v8m-7 3h14"/></svg>',
  Áudio: '<svg viewBox="0 0 32 32"><path d="M5 18v-2a11 11 0 0 1 22 0v2"/><rect x="3" y="16" width="6" height="10" rx="3"/><rect x="23" y="16" width="6" height="10" rx="3"/><path d="M20 25c-1 3-4 4-7 4"/></svg>',
  Suportes: '<svg viewBox="0 0 32 32"><path d="M4 25h24M8 25V13l8-5 8 5v12M12 25v-8h8v8"/><path d="M9 13h14"/></svg>',
  Iluminação: '<svg viewBox="0 0 32 32"><path d="M11 26h10M13 29h6M16 3a9 9 0 0 0-5 16v4h10v-4a9 9 0 0 0-5-16Z"/></svg>',
  Organização: '<svg viewBox="0 0 32 32"><path d="M16 29V10M8 16c0-4 3-7 8-7 5 0 8 3 8 7M6 21c0-3 2-5 5-5m10 0c3 0 5 2 5 5"/><path d="M16 10c-4-2-5-5-4-8 4 1 6 4 4 8Zm0 0c4-2 5-5 4-8-4 1-6 4-4 8Z"/></svg>',
  Gamer: '<svg viewBox="0 0 32 32"><path d="M8 10h16l4 12-5 4-4-5h-6l-4 5-5-4 4-12Z"/><path d="M10 15v6m-3-3h6m9-2h.01m3 3h.01"/></svg>',
  "Criação de conteúdo": '<svg viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="18" rx="3"/><circle cx="16" cy="17" r="5"/><path d="M22 8l2-4h4l-2 4"/></svg>',
  Mesas: '<svg viewBox="0 0 32 32"><path d="M3 9h26v5H3zm3 5v14m20-14v14M10 14h12"/></svg>',
  Energia: '<svg viewBox="0 0 32 32"><path d="m18 2-10 16h8l-2 12 10-17h-8z"/></svg>',
  Periféricos: '<svg viewBox="0 0 32 32"><rect x="3" y="6" width="26" height="17" rx="2"/><path d="M11 27h10M16 23v4M7 10h18"/></svg>',
  Adesivos: '<svg viewBox="0 0 32 32"><path d="m7 3 18 3 3 18-14 5L3 16Z"/><path d="m8 9 9 2 2 9-8 3-5-5Z"/></svg>',
  Canecas: '<svg viewBox="0 0 32 32"><path d="M6 8h16v15a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4Z"/><path d="M22 12h3a5 5 0 0 1 0 10h-3"/></svg>',
  Decoração: '<svg viewBox="0 0 32 32"><path d="M16 28V12M8 18c0-5 3-8 8-8s8 3 8 8M5 25h22"/><path d="M16 12c-4-2-5-5-4-8 4 1 6 4 4 8Z"/></svg>'
};

let products = [];
let activeCategory = "Todos";
let searchTerm = "";

const productGrid = document.querySelector("#productGrid");
const wishlistGrid = document.querySelector("#wishlistGrid");
const categoryGrid = document.querySelector("#categoryGrid");

function statusLabel(status) {
  if (status === "wishlist") return '<span class="status wishlist">♡ Wishlist</span>';
  if (status === "find") return '<span class="status find">★ Achadinho</span>';
  return '<span class="status">♥ Tenho e recomendo</span>';
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <button class="favorite" type="button" aria-label="Favoritar ${product.name}" data-id="${product.id}">♡</button>
        ${statusLabel(product.status)}
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-actions">
          ${product.amazon ? `<a class="store-button amazon" href="${product.amazon}" target="_blank" rel="noreferrer">Ver na Amazon</a>` : ""}
          ${product.shopee ? `<a class="store-button shopee ${product.amazon ? "secondary" : ""}" href="${product.shopee}" target="_blank" rel="noreferrer">Ver na Shopee</a>` : ""}
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const filtered = products.filter((product) => {
    const categoryMatch = activeCategory === "Todos" || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.category} ${product.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });
  productGrid.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : '<p class="empty-state">Nenhum produto encontrado nesta seleção.</p>';

  wishlistGrid.innerHTML = products
    .filter((product) => product.status === "wishlist")
    .map(productCard)
    .join("");
  bindFavorites();
}

function renderCategories(categories) {
  categoryGrid.innerHTML = [
    ["Todos", '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M10 16h12M16 10v12"/></svg>'],
    ...categories.map((category) => [category, categoryIcons[category]])
  ].map(([name, icon]) => `
    <button class="category-card ${name === "Todos" ? "active" : ""}" type="button" data-category="${name}">
      ${icon}<span>${name}</span>
    </button>
  `).join("");

  categoryGrid.querySelectorAll(".category-card").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      categoryGrid.querySelectorAll(".category-card").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProducts();
      document.querySelector("#achadinhos").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function bindFavorites() {
  document.querySelectorAll(".favorite").forEach((button) => {
    const id = button.dataset.id;
    const favorites = JSON.parse(localStorage.getItem("devrha-favorites") || "[]");
    if (favorites.includes(id)) {
      button.classList.add("active");
      button.textContent = "♥";
    }
    button.addEventListener("click", () => {
      const stored = JSON.parse(localStorage.getItem("devrha-favorites") || "[]");
      const exists = stored.includes(id);
      const next = exists ? stored.filter((item) => item !== id) : [...stored, id];
      localStorage.setItem("devrha-favorites", JSON.stringify(next));
      button.classList.toggle("active", !exists);
      button.textContent = exists ? "♡" : "♥";
    });
  });
}

async function init() {
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error("Não foi possível carregar os produtos.");
    const data = await response.json();
    products = data.products;
    renderCategories(data.categories);
    renderProducts();
  } catch (error) {
    productGrid.innerHTML = `<p>${error.message}</p>`;
  }
}

document.querySelector("#searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderProducts();
});

document.querySelector("#showAll").addEventListener("click", () => {
  activeCategory = "Todos";
  categoryGrid.querySelectorAll(".category-card").forEach((item) => {
    item.classList.toggle("active", item.dataset.category === "Todos");
  });
  const expanded = categoryGrid.classList.toggle("expanded");
  categoryGrid.closest(".category-carousel").classList.toggle("expanded", expanded);
  const showAllButton = document.querySelector("#showAll");
  showAllButton.childNodes[0].textContent = expanded ? "Mostrar menos " : "Ver todas as categorias ";
  showAllButton.classList.toggle("expanded", expanded);
  window.setTimeout(updateCategoryArrows, 0);
  renderProducts();
});

const categoryPrev = document.querySelector("#categoryPrev");
const categoryNext = document.querySelector("#categoryNext");

function updateCategoryArrows() {
  const atStart = categoryGrid.scrollLeft <= 2;
  const atEnd = categoryGrid.scrollLeft + categoryGrid.clientWidth >= categoryGrid.scrollWidth - 2;
  categoryPrev.hidden = atStart || categoryGrid.classList.contains("expanded");
  categoryNext.hidden = atEnd || categoryGrid.classList.contains("expanded");
}

function moveCategories(direction) {
  categoryGrid.scrollBy({ left: direction * 240, behavior: "smooth" });
  window.setTimeout(updateCategoryArrows, 350);
}

let categoryHoverTimer = null;

function startCategoryHover(direction) {
  if (categoryGrid.classList.contains("expanded")) return;
  moveCategories(direction);
  categoryHoverTimer = window.setInterval(() => moveCategories(direction), 450);
}

function stopCategoryHover() {
  if (categoryHoverTimer) {
    window.clearInterval(categoryHoverTimer);
    categoryHoverTimer = null;
  }
}

categoryPrev.addEventListener("click", () => moveCategories(-1));
categoryNext.addEventListener("click", () => moveCategories(1));
categoryPrev.addEventListener("mouseenter", () => startCategoryHover(-1));
categoryNext.addEventListener("mouseenter", () => startCategoryHover(1));
categoryPrev.addEventListener("mouseleave", stopCategoryHover);
categoryNext.addEventListener("mouseleave", stopCategoryHover);
categoryGrid.addEventListener("scroll", updateCategoryArrows);
window.addEventListener("resize", updateCategoryArrows);
updateCategoryArrows();

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const navLinks = [...document.querySelectorAll(".nav a")];

function setActiveNav(hash) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === hash);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setActiveNav(link.getAttribute("href")));
});

function updateActiveNav() {
  const scrollPosition = window.scrollY + 180;
  const sections = [
    ["#inicio", document.querySelector("#inicio")],
    ["#setup", document.querySelector("#setup")],
    ["#achadinhos", document.querySelector("#achadinhos")],
    ["#wishlist", document.querySelector("#wishlist")]
  ];

  let activeHash = "#inicio";
  sections.forEach(([hash, section]) => {
    if (section && section.offsetTop <= scrollPosition) activeHash = hash;
  });

  setActiveNav(activeHash);
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);
updateActiveNav();

init();
