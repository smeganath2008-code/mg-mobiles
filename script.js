
"use strict";

/* ==================================
   MG MOBILES - PREMIUM JAVASCRIPT
   Frontend demo using localStorage
================================== */

const $ = (id) => document.getElementById(id);

const defaultProducts = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 129900,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    camera: 9,
    gaming: 9,
    battery: 8
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    price: 109999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
    camera: 10,
    gaming: 9,
    battery: 9
  },
  {
    id: 3,
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 69999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    camera: 8,
    gaming: 10,
    battery: 9
  },
  {
    id: 4,
    name: "Google Pixel 9",
    brand: "Google",
    price: 79999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    camera: 10,
    gaming: 8,
    battery: 8
  },
  {
    id: 5,
    name: "Redmi Note 14 Pro",
    brand: "Redmi",
    price: 24999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    camera: 8,
    gaming: 7,
    battery: 9
  },
  {
    id: 6,
    name: "Vivo V40",
    brand: "Vivo",
    price: 34999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    camera: 9,
    gaming: 7,
    battery: 8
  },
  {
    id: 7,
    name: "Oppo Reno 13",
    brand: "Oppo",
    price: 37999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    camera: 9,
    gaming: 8,
    battery: 8
  },
  {
    id: 8,
    name: "Realme GT 7",
    brand: "Realme",
    price: 44999,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    camera: 8,
    gaming: 10,
    battery: 9
  }
];

/* SAFE STORAGE */

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Storage error:", error);
    showToast("Unable to save data in this browser.");
  }
}

let products = readStorage("mg_products", defaultProducts);
let cart = readStorage("mg_cart", []);
let wishlist = readStorage("mg_wishlist", []);
let compareList = readStorage("mg_compare", []);
let orders = readStorage("mg_orders", []);
let reviews = readStorage("mg_reviews", []);
let recent = readStorage("mg_recent", []);
let appliedCoupon = "";

/* VALIDATE STORED DATA */

if (!Array.isArray(products) || !products.length) products = defaultProducts;
if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(wishlist)) wishlist = [];
if (!Array.isArray(compareList)) compareList = [];
if (!Array.isArray(orders)) orders = [];
if (!Array.isArray(reviews)) reviews = [];
if (!Array.isArray(recent)) recent = [];

function money(value) {
  return "₹" + Number(value || 0).toLocaleString("en-IN");
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getProduct(id) {
  return products.find((product) => Number(product.id) === Number(id));
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* STORAGE SAVE */

function saveAll() {
  saveStorage("mg_products", products);
  saveStorage("mg_cart", cart);
  saveStorage("mg_wishlist", wishlist);
  saveStorage("mg_compare", compareList);
  saveStorage("mg_orders", orders);
  saveStorage("mg_reviews", reviews);
  saveStorage("mg_recent", recent);
}

/* PRODUCTS */

function productCard(product) {
  if (!product) return "";

  const wished = wishlist.includes(product.id);
  const compared = compareList.includes(product.id);

  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${safeText(product.image || "")}"
             alt="${safeText(product.name)}"
             loading="lazy"
             onerror="this.style.display='none'">
      </div>

      <p>${safeText(product.brand)}</p>
      <h3>${safeText(product.name)}</h3>
      <p class="price">${money(product.price)}</p>

      <div class="product-actions">
        <button data-action="cart" data-id="${product.id}">🛒 Add</button>
        <button data-action="wish" data-id="${product.id}">
          ${wished ? "❤️ Saved" : "♡ Wishlist"}
        </button>
        <button data-action="compare" data-id="${product.id}">
          ${compared ? "✓ Compared" : "⚖️ Compare"}
        </button>
        <button data-action="details" data-id="${product.id}">Details</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const search = ($("searchInput")?.value || "").trim().toLowerCase();
  const brand = $("brandFilter")?.value || "";
  const price = $("priceFilter")?.value || "";
  const sort = $("sortFilter")?.value || "";

  let list = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search);

    const matchesBrand = !brand || product.brand === brand;

    let matchesPrice = true;
    if (price === "low") matchesPrice = product.price < 20000;
    if (price === "medium") matchesPrice = product.price >= 20000 && product.price <= 50000;
    if (price === "high") matchesPrice = product.price > 50000;

    return matchesSearch && matchesBrand && matchesPrice;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">No mobiles found. Try another search.</p>`;

  if ($("resultCount")) {
    $("resultCount").textContent = `${list.length} mobiles found`;
  }
}

/* CART */

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find((item) => Number(item.id) === Number(id));

  if (existing) existing.quantity = Number(existing.quantity || 1) + 1;
  else cart.push({ id: product.id, quantity: 1 });

  saveAll();
  renderAll();
  showToast(`${product.name} added to cart!`);
}

function changeQuantity(id, amount) {
  const item = cart.find((entry) => Number(entry.id) === Number(id));
  if (!item) return;

  item.quantity = Number(item.quantity || 1) + amount;

  if (item.quantity <= 0) {
    cart = cart.filter((entry) => Number(entry.id) !== Number(id));
  }

  saveAll();
  renderAll();
}

function removeFromCart(id) {
  cart = cart.filter((item) => Number(item.id) !== Number(id));
  saveAll();
  renderAll();
  showToast("Product removed from cart.");
}

function cartSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product ? product.price * Number(item.quantity || 1) : 0);
  }, 0);
}

function couponDiscount(subtotal) {
  if (appliedCoupon === "WELCOME") return subtotal * 0.05;
  if (appliedCoupon === "MG10") return subtotal * 0.10;
  if (appliedCoupon === "SAVE500") return Math.min(500, subtotal);
  return 0;
}

function renderCart() {
  const container = $("cartItems");
  if (!container) return;

  cart = cart.filter((item) => getProduct(item.id));

  if (!cart.length) {
    container.innerHTML = `<p class="empty">Your cart is empty. Explore mobiles to add products.</p>`;
  } else {
    container.innerHTML = cart.map((item) => {
      const product = getProduct(item.id);
      const quantity = Math.max(1, Number(item.quantity) || 1);

      return `
        <div class="cart-item">
          <div>
            <h3>${safeText(product.name)}</h3>
            <p>${money(product.price)} × ${quantity}</p>
            <strong>${money(product.price * quantity)}</strong>
          </div>

          <div class="cart-controls">
            <button data-action="minus" data-id="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${quantity}</span>
            <button data-action="plus" data-id="${product.id}" aria-label="Increase quantity">+</button>
            <button class="remove-btn" data-action="remove" data-id="${product.id}">Remove</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);
  const total = Math.max(0, subtotal - discount);

  if ($("cartTotal")) {
    $("cartTotal").textContent = `Total: ${money(total)}`;
  }

  if ($("cartCount")) {
    $("cartCount").textContent = cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  }
}

/* WISHLIST */

function toggleWishlist(id) {
  if (!getProduct(id)) return;

  if (wishlist.includes(Number(id))) {
    wishlist = wishlist.filter((item) => Number(item) !== Number(id));
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(Number(id));
    showToast("Added to wishlist!");
  }

  saveAll();
  renderAll();
}

function renderWishlist() {
  const grid = $("wishlistGrid");
  if (!grid) return;

  const list = wishlist.map(getProduct).filter(Boolean);

  grid.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">Your wishlist is empty.</p>`;

  if ($("wishCount")) $("wishCount").textContent = wishlist.length;
}

/* COMPARE */

function toggleCompare(id) {
  id = Number(id);

  if (!getProduct(id)) return;

  if (compareList.includes(id)) {
    compareList = compareList.filter((item) => item !== id);
  } else {
    if (compareList.length >= 3) {
      showToast("You can compare up to 3 mobiles.");
      return;
    }
    compareList.push(id);
  }

  saveAll();
  renderAll();
}

function renderCompare() {
  const area = $("compareArea");
  if (!area) return;

  const list = compareList.map(getProduct).filter(Boolean);

  if (!list.length) {
    area.innerHTML = `<p class="empty">Select mobiles to compare.</p>`;
    if ($("compareCount")) $("compareCount").textContent = "0";
    return;
  }

  const rows = [
    ["Brand", "brand"],
    ["Price", "price"],
    ["Camera Rating", "camera"],
    ["Gaming Rating", "gaming"],
    ["Battery Rating", "battery"]
  ];

  area.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Specification</th>
          ${list.map((p) => `<th>${safeText(p.name)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows.map(([label, key]) => `
          <tr>
            <th>${label}</th>
            ${list.map((p) => `<td>${key === "price" ? money(p[key]) : safeText(p[key] ?? "N/A")}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;

  if ($("compareCount")) $("compareCount").textContent = list.length;
}

/* RECENTLY VIEWED */

function addRecent(id) {
  id = Number(id);
  if (!getProduct(id)) return;

  recent = [id, ...recent.filter((item) => Number(item) !== id)].slice(0, 5);
  saveAll();
  renderRecent();
}

function renderRecent() {
  const grid = $("recentGrid");
  if (!grid) return;

  const list = recent.map(getProduct).filter(Boolean);

  grid.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">Recently viewed products will appear here.</p>`;
}

/* DETAILS */

function showProductDetails(id) {
  const product = getProduct(id);
  if (!product) return;

  addRecent(id);

  showToast(`${product.name} — ${money(product.price)}`);
}

/* AI FINDER */

function findMobile() {
  const budget = Number($("aiBudget")?.value);
  const usage = $("aiUsage")?.value || "all";
  const result = $("aiResult");

  if (!result) return;

  if (!budget || budget <= 0) {
    result.textContent = "Please enter a valid budget.";
    return;
  }

  const suitable = products.filter((p) => p.price <= budget);

  if (!suitable.length) {
    result.innerHTML = `<p class="empty">No mobiles found within this budget.</p>`;
    return;
  }

  const ratingKey = usage === "all" ? "camera" : usage;

  suitable.sort((a, b) =>
    Number(b[ratingKey] || 0) - Number(a[ratingKey] || 0) ||
    b.price - a.price
  );

  const best = suitable[0];

  result.innerHTML = `
    <div class="recommendation">
      <span class="tag">YOUR RECOMMENDATION</span>
      <h3>${safeText(best.name)}</h3>
      <p>${safeText(best.brand)}</p>
      <h2>${money(best.price)}</h2>
      <p>Based on your budget and selected usage.</p>
      <button class="btn" data-action="cart" data-id="${best.id}">Add to Cart</button>
    </div>
  `;
}

/* CHAT ASSISTANT */

function addChatMessage(message, type = "bot") {
  const box = $("chatMessages");
  if (!box) return;

  const item = document.createElement("div");
  item.className = type === "user" ? "user-message" : "bot-message";
  item.textContent = message;

  box.appendChild(item);
  box.scrollTop = box.scrollHeight;
}

function chatReply(message) {
  const text = message.toLowerCase();

  if (text.includes("price") || text.includes("cost")) {
    return "You can see the latest demo prices in the Mobiles section.";
  }

  if (text.includes("camera")) {
    return "For camera-focused options, check Apple, Samsung and Google models in our collection.";
  }

  if (text.includes("gaming")) {
    return "For gaming, compare the performance ratings in the Compare section.";
  }

  if (text.includes("cart") || text.includes("order")) {
    return "Add your favourite mobile to the cart and use the demo checkout section.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! Welcome to MG MOBILES. How can I help you?";
  }

  return "I can help with mobile prices, camera, gaming, battery, cart and shopping. Ask me anything!";
}

/* COUPONS */

function applyCoupon() {
  const input = $("couponInput");
  const message = $("couponMessage");

  if (!input || !message) return;

  const code = input.value.trim().toUpperCase();
  const valid = ["WELCOME", "MG10", "SAVE500"];

  if (!valid.includes(code)) {
    appliedCoupon = "";
    message.textContent = "Invalid coupon code.";
  } else if (cartSubtotal() <= 0) {
    appliedCoupon = "";
    message.textContent = "Add a product before applying a coupon.";
  } else {
    appliedCoupon = code;
    message.textContent = `${code} applied successfully!`;
  }

  renderCart();
}

/* CHECKOUT */

function placeOrder(event) {
  event.preventDefault();

  if (!cart.length) {
    showToast("Your cart is empty.");
    return;
  }

  const name = $("customerName")?.value.trim();
  const phone = $("customerPhone")?.value.trim();
  const address = $("customerAddress")?.value.trim();
  const payment = $("paymentMethod")?.value;

  if (!name || !/^[6-9][0-9]{9}$/.test(phone) || !address || !payment) {
    showToast("Please check your checkout details.");
    return;
  }

  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);

  const order = {
    id: "MG" + Date.now().toString().slice(-8),
    date: new Date().toLocaleDateString("en-IN"),
    customer: name,
    phone,
    address,
    payment,
    items: cart.map((item) => {
      const product = getProduct(item.id);
      return {
        id: item.id,
        name: product.name,
        price: product.price,
        quantity: Number(item.quantity || 1)
      };
    }),
    total: Math.max(0, subtotal - discount),
    status: "Processing"
  };

  orders.unshift(order);
  cart = [];
  appliedCoupon = "";

  saveAll();
  $("checkoutForm").reset();

  if ($("couponInput")) $("couponInput").value = "";
  if ($("couponMessage")) $("couponMessage").textContent = "";

  renderAll();
  showToast("Demo order placed successfully!");

  $("orders")?.scrollIntoView({ behavior: "smooth" });
}

/* ORDERS - FIXED DATA HANDLING */

function renderOrders() {
  const container = $("orderHistory");
  if (!container) return;

  // Always verify the stored orders value before using map().
  if (!Array.isArray(orders)) orders = [];

  const validOrders = orders.filter((order) =>
    order &&
    typeof order === "object" &&
    !Array.isArray(order)
  );

  if (!validOrders.length) {
    container.innerHTML = `<p class="empty">No orders yet. Your orders will appear here.</p>`;
    return;
  }

  container.innerHTML = validOrders.map((order) => {
    const items = Array.isArray(order.items) ? order.items : [];

    const itemText = items.length
      ? items.map((item) => {
          if (!item || typeof item !== "object") return "";
          return `${safeText(item.name || "Mobile")} × ${Math.max(1, Number(item.quantity) || 1)}`;
        }).filter(Boolean).join(", ")
      : "Order items unavailable";

    return `
      <div class="order-card">
        <h3>Order ID: ${safeText(order.id || "N/A")}</h3>
        <p>Date: ${safeText(order.date || "N/A")}</p>
        <p>Customer: ${safeText(order.customer || "N/A")}</p>
        <p>Products: ${itemText}</p>
        <p>Total: ${money(order.total)}</p>
        <p>Payment: ${safeText(order.payment || "N/A")}</p>
        <p>Status: <strong>${safeText(order.status || "Processing")}</strong></p>
      </div>
    `;
  }).join("");
}

/* REVIEWS */

function renderReviews() {
  const list = $("reviewList");
  if (!list) return;

  if (!Array.isArray(reviews)) reviews = [];

  list.innerHTML = reviews.length
    ? reviews.map((review) => `
      <div class="review-card">
        <h3>${safeText(review.name || "Customer")}</h3>
        <p>${"⭐".repeat(Math.min(5, Math.max(1, Number(review.rating) || 5)))}</p>
        <p>${safeText(review.text || "")}</p>
      </div>
    `).join("")
    : `<p class="empty">No reviews yet. Be the first to share feedback!</p>`;
}

function submitReview(event) {
  event.preventDefault();

  const name = $("reviewName")?.value.trim();
  const rating = Number($("reviewRating")?.value);
  const text = $("reviewText")?.value.trim();

  if (!name || !text || rating < 1 || rating > 5) {
    showToast("Please complete your review.");
    return;
  }

  reviews.unshift({
    name,
    rating,
    text,
    date: new Date().toLocaleDateString("en-IN")
  });

  saveAll();
  $("reviewForm").reset();
  renderAll();
  showToast("Review submitted!");
}

/* ADMIN */

function renderAdmin() {
  if ($("adminProducts")) $("adminProducts").textContent = products.length;
  if ($("adminOrders")) $("adminOrders").textContent = orders.length;
  if ($("adminReviews")) $("adminReviews").textContent = reviews.length;

  const list = $("adminProductList");
  if (!list) return;

  list.innerHTML = products.length
    ? products.map((product) => `
      <div class="admin-product">
        <div>
          <strong>${safeText(product.name)}</strong>
          <p>${safeText(product.brand)} · ${money(product.price)}</p>
        </div>
        <button data-action="delete-product" data-id="${product.id}">Delete</button>
      </div>
    `).join("")
    : `<p class="empty">No products available.</p>`;
}

function addAdminProduct(event) {
  event.preventDefault();

  const name = $("newName")?.value.trim();
  const brand = $("newBrand")?.value.trim();
  const price = Number($("newPrice")?.value);
  const image = $("newImage")?.value.trim();

  if (!name || !brand || !Number.isFinite(price) || price <= 0) {
    showToast("Enter valid product details.");
    return;
  }

  products.push({
    id: Date.now(),
    name,
    brand,
    price,
    image: image || "https://placehold.co/500x500?text=MG+MOBILES",
    camera: 7,
    gaming: 7,
    battery: 7
  });

  saveAll();
  $("addProductForm").reset();
  renderAll();
  showToast("New mobile added!");
}

function deleteAdminProduct(id) {
  products = products.filter((product) => Number(product.id) !== Number(id));
  cart = cart.filter((item) => Number(item.id) !== Number(id));
  wishlist = wishlist.filter((item) => Number(item) !== Number(id));
  compareList = compareList.filter((item) => Number(item) !== Number(id));
  recent = recent.filter((item) => Number(item) !== Number(id));

  saveAll();
  renderAll();
  showToast("Product deleted.");
}

/* RENDER ALL */

function renderAll() {
  renderProducts();
  renderCart();
  renderWishlist();
  renderCompare();
  renderRecent();
  renderOrders();
  renderReviews();
  renderAdmin();
}

/* NAVIGATION */

function setupNavigation() {
  const menu = $("menuBtn");
  const nav = $("navLinks");

  menu?.addEventListener("click", () => {
    nav?.classList.toggle("open");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

/* THEME */

function setupTheme() {
  const savedTheme = readStorage("mg_theme", "dark");

  if (savedTheme === "light") {
    document.body.classList.add("light");
  }

  updateThemeButton();

  $("themeBtn")?.addEventListener("click", () => {
    document.body.classList.toggle("light");

    saveStorage(
      "mg_theme",
      document.body.classList.contains("light") ? "light" : "dark"
    );

    updateThemeButton();
  });
}

function updateThemeButton() {
  const button = $("themeBtn");
  if (!button) return;

  button.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
}

/* ANIMATIONS */

function setupAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

/* CURSOR */

function setupCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow || !window.matchMedia("(pointer:fine)").matches) return;

  document.addEventListener("mousemove", (event) => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });
}

/* EVENT HANDLERS */

function setupEvents() {
  $("searchInput")?.addEventListener("input", renderProducts);
  $("brandFilter")?.addEventListener("change", renderProducts);
  $("priceFilter")?.addEventListener("change", renderProducts);
  $("sortFilter")?.addEventListener("change", renderProducts);

  $("aiFindBtn")?.addEventListener("click", findMobile);
  $("applyCoupon")?.addEventListener("click", applyCoupon);

  $("checkoutForm")?.addEventListener("submit", placeOrder);
  $("reviewForm")?.addEventListener("submit", submitReview);
  $("addProductForm")?.addEventListener("submit", addAdminProduct);

  $("clearCompare")?.addEventListener("click", () => {
    compareList = [];
    saveAll();
    renderAll();
    showToast("Comparison cleared.");
  });

  $("chatForm")?.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = $("chatInput");
    const message = input?.value.trim();

    if (!message) return;

    addChatMessage(message, "user");
    addChatMessage(chatReply(message), "bot");
    input.value = "";
  });

  document.querySelectorAll(".copyCoupon").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = button.dataset.code || "";

      try {
        await navigator.clipboard.writeText(code);
        showToast(`${code} copied!`);
      } catch {
        if ($("couponInput")) $("couponInput").value = code;
        showToast(`Coupon: ${code}`);
      }
    });
  });

  // Event delegation for product, cart and admin buttons.
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (!Number.isFinite(id)) return;

    if (action === "cart") addToCart(id);
    if (action === "wish") toggleWishlist(id);
    if (action === "compare") toggleCompare(id);
    if (action === "details") showProductDetails(id);
    if (action === "plus") changeQuantity(id, 1);
    if (action === "minus") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);
    if (action === "delete-product") deleteAdminProduct(id);
  });

  // Voice search where browser support exists.
  $("voiceBtn")?.addEventListener("click", () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      $("searchInput").value = event.results[0][0].transcript;
      renderProducts();
    };

    recognition.onerror = () => showToast("Voice search could not start.");
    recognition.start();
  });
}

/* INITIALIZE */

function initWebsite() {
  const loader = $("pageLoader");

  try {
    setupNavigation();
    setupTheme();
    setupAnimations();
    setupCursorGlow();
    setupEvents();

    renderAll();

    if ($("year")) {
      $("year").textContent = new Date().getFullYear();
    }

    if ($("chatMessages") && !$("chatMessages").children.length) {
      addChatMessage(
        "Hello! Welcome to MG MOBILES. How can I help you?",
        "bot"
      );
    }

    console.log("MG MOBILES loaded successfully!");

  } catch (error) {
    console.error("MG MOBILES initialization error:", error);
    showToast("Some content could not load. Please check the browser console.");
  } finally {
    if (loader) {
      setTimeout(() => loader.classList.add("hide"), 500);
    }
  }
}

document.addEventListener("DOMContentLoaded", initWebsite);
