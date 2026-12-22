const categoryIcons = {
  Monitores: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="18" rx="2"/><path d="M11 27h10M16 23v4"/></svg>',
  Teclados: '<svg viewBox="0 0 32 32"><rect x="2" y="7" width="28" height="18" rx="2"/><path d="M6 12h2m3 0h2m3 0h2m3 0h2m3 0h2M6 16h2m3 0h2m3 0h2m3 0h2m3 0h2M8 21h16"/></svg>',
  Mouses: '<svg viewBox="0 0 32 32"><rect x="9" y="3" width="14" height="24" rx="7"/><path d="M16 3v8m-7 3h14"/></svg>',
  Áudio: '<svg viewBox="0 0 32 32"><path d="M5 18v-2a11 11 0 0 1 22 0v2"/><rect x="3" y="16" width="6" height="10" rx="3"/><rect x="23" y="16" width="6" height="10" rx="3"/><path d="M20 25c-1 3-4 4-7 4"/></svg>',
  Suportes: '<svg viewBox="0 0 32 32"><path d="M5 8.5h10a2 2 0 0 1 2 2v6.5H7v-6.5a2 2 0 0 1-2-2ZM5 8.5a3 3 0 1 1 3-3h4a3 3 0 1 1 3 3M5 17a3 3 0 1 0 3 3h4a3 3 0 1 0 3-3M17 12h8a3 3 0 0 1 0 6h-8M23 18v8M23 26h7M23 26h-7"/></svg>',
  Iluminação: '<svg viewBox="0 0 32 32"><path d="M11 26h10M13 29h6M16 3a9 9 0 0 0-5 16v4h10v-4a9 9 0 0 0-5-16Z"/></svg>',
  Organização: '<svg viewBox="0 0 32 32" stroke-width="1.6"><rect x="3" y="4" width="26" height="8" rx="1"/><path d="M7 12v16h18V12M12 16h8v4h-8Z"/></svg>',
  Gamer: '<svg viewBox="0 0 32 32" stroke-width="1.6"><path d="M8.5 5.5c-3 0-5 3-5.8 7.5L2 21c-.5 3 1.2 5.5 4 5.5 2.5 0 4-2 5.5-4.5h9C22 25 23.5 26.5 26 26.5c2.8 0 4.5-2.5 4-5.5l-.7-8c-.8-4.5-2.8-7.5-5.8-7.5-2.5 0-4 1-5.5 2.5h-4c-1.5-1.5-3-2.5-5.5-2.5Z"/><path d="M9 11v6M6 14h6"/><circle cx="21" cy="13" r="1"/><circle cx="25" cy="13" r="1"/><circle cx="23" cy="10" r="1"/><circle cx="23" cy="16" r="1"/><circle cx="12" cy="19" r="2.5"/><circle cx="21" cy="19" r="2.5"/></svg>',
  "Criação de conteúdo": '<svg viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="18" rx="3"/><circle cx="16" cy="17" r="5"/><path d="M22 8l2-4h4l-2 4"/></svg>',
  Mesas: '<svg viewBox="0 0 32 32"><path d="M3 9h26v5H3zm3 5v14m20-14v14M10 14h12"/></svg>',
  Energia: '<svg viewBox="0 0 32 32"><path d="m18 2-10 16h8l-2 12 10-17h-8z"/></svg>',
  Periféricos: '<svg viewBox="0 0 32 32" stroke-width="1"><rect x="3" y="3" width="12" height="19" rx="1"/><rect x="7" y="7" width="4" height="3"/><rect x="7" y="13" width="4" height="3"/><rect x="7" y="18" width="4" height="2"/><rect x="7" y="22" width="4" height="4" rx="1"/><rect x="22" y="6" width="5" height="7" rx="1"/><rect x="23" y="3" width="3" height="4"/><path d="M24.5 13v11a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5v-2"/></svg>',
  Adesivos: '<svg viewBox="0 0 32 32"><path d="M8 3h16a5 5 0 0 1 5 5v12c0 2-1 4-3 6l-4 3H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z"/><path d="M17 29v-3c0-5 4-9 9-9h3"/></svg>',
  Canecas: '<svg viewBox="0 0 32 32"><path d="M6 8h16v15a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4Z"/><path d="M22 12h3a5 5 0 0 1 0 10h-3"/></svg>',
  Decoração: '<svg viewBox="0 0 32 32"><path d="M16 23V17M16 17c-1-5-5-8-9-8 0 5 3 8 9 8Zm0 0c1-6 5-10 11-10 0 6-4 11-11 11ZM16 23c-2-4-5-7-9-8m9 8c3-5 7-8 11-10"/><rect x="7" y="21" width="18" height="5" rx="1"/><path d="M9 26h14l-2 6H11Z"/></svg>',
  Cadeiras: '<svg viewBox="0 0 32 34"><path d="M11 3h10l1.8 17H9.2Z"/><rect x="8" y="20" width="16" height="4" rx="2"/><path d="M7 21.5H3.5M25 21.5h3.5M5.5 21.5v3.5a4 4 0 0 0 4 4h13a4 4 0 0 0 4-4v-3.5M16 26.5v4M16 30.5l-7 2M16 30.5l7 2"/><circle cx="9" cy="32.5" r="1.8"/><circle cx="16" cy="32.5" r="1.8"/><circle cx="23" cy="32.5" r="1.8"/></svg>'
};

let products = [];
let activeCategory = "Todos";
let searchTerm = "";

const productGrid = document.querySelector("#productGrid");
const wishlistGrid = document.querySelector("#wishlistGrid");
const recommendationsGrid = document.querySelector("#recommendationsGrid");
const categoryGrid = document.querySelector("#categoryGrid");

function statusLabel(status) {
  if (status === "wishlist") return '<span class="status wishlist">♡ Wishlist</span>';
  if (status === "find") return '<span class="status find">★ Achadinho</span>';
  if (status === "alternative") return '<span class="status alternative">✦ Também indico</span>';
  return '<span class="status">♥ Tenho e recomendo</span>';
}

function productCard(product) {
  return `
    <article class="product-card" tabindex="0" role="button" data-product-id="${product.id}" aria-label="Ver mais informações sobre ${product.name}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <button class="favorite" type="button" aria-label="Favoritar ${product.name}" data-id="${product.id}">♡</button>
        ${statusLabel(product.status)}
      </div>
      <div class="product-body">
        <div class="product-meta-row">
          <span class="product-category">${product.category}</span>
          <button class="details-link" type="button" data-product-id="${product.id}">Mais informações</button>
        </div>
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
    if (product.status === "alternative") return false;
    const categoryMatch = activeCategory === "Todos" || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.category} ${product.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });
  productGrid.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : '<p class="empty-state">Nenhum produto encontrado nesta seleção.</p>';

  const wishlistProducts = products.filter((product) => product.status === "wishlist");
  wishlistGrid.innerHTML = wishlistProducts.length
    ? wishlistProducts.map(productCard).join("")
    : '<p class="empty-state">Nenhum item na wishlist por enquanto.</p>';

  const alternativeProducts = products.filter((product) => product.status === "alternative");
  recommendationsGrid.innerHTML = alternativeProducts.length
    ? alternativeProducts.map(productCard).join("")
    : '<p class="empty-state">Novas alternativas serão adicionadas em breve.</p>';
  bindFavorites();
}

function renderCategories(categories) {
  categoryGrid.innerHTML = [
    ["Todos", '<svg viewBox="0 0 32 32"><path d="M16 4v24M4 16h24"/></svg>'],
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
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const stored = JSON.parse(localStorage.getItem("devrha-favorites") || "[]");
      const exists = stored.includes(id);
      const next = exists ? stored.filter((item) => item !== id) : [...stored, id];
      localStorage.setItem("devrha-favorites", JSON.stringify(next));
      button.classList.toggle("active", !exists);
      button.textContent = exists ? "♡" : "♥";
    });
  });

  document.querySelectorAll(".product-card, .details-link").forEach((element) => {
    const open = (event) => {
      if (event.target.closest("a, .favorite")) return;
      if (event.currentTarget.classList.contains("details-link")) event.stopPropagation();
      if (event.type === "keydown" && !["Enter", " "].includes(event.key)) return;
      if (event.type === "keydown") event.preventDefault();
      openProductModal(element.dataset.productId);
    };
    element.addEventListener("click", open);
    element.addEventListener("keydown", open);
  });
}

const productModal = document.querySelector("#productModal");
const productModalContent = document.querySelector("#productModalContent");

function storeButtons(product) {
  return (product.stores || [
    product.amazon && { name: "Amazon", url: product.amazon, type: "amazon" },
    product.shopee && { name: "Shopee", url: product.shopee, type: "shopee" }
  ].filter(Boolean)).map((store) => `
    <a class="store-button ${store.type || ""}" href="${store.url}" target="_blank" rel="noreferrer">
      Ver na ${store.name}
    </a>
  `).join("");
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const features = product.features || [product.description];
  productModalContent.innerHTML = `
    <div class="product-modal-layout">
      <div class="product-modal-visual">
        <img src="${product.image}" alt="${product.name}" />
        ${statusLabel(product.status)}
      </div>
      <div class="product-modal-copy">
        <span class="product-category">${product.category}</span>
        <h2 id="productModalTitle">${product.name}</h2>
        <p class="product-modal-description">${product.description}</p>
        <h3>Características</h3>
        <ul class="product-features">
          ${features.map((feature) => `<li>${feature}</li>`).join("")}
        </ul>
        ${product.note ? `<div class="product-note"><strong>Minha opinião</strong><p>${product.note}</p></div>` : ""}
        <div class="product-modal-stores">${storeButtons(product)}</div>
      </div>
    </div>`;
  productModal.showModal();
  document.body.classList.add("modal-open");
}

document.querySelector(".product-modal-close").addEventListener("click", () => productModal.close());
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) productModal.close();
});
productModal.addEventListener("close", () => document.body.classList.remove("modal-open"));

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
