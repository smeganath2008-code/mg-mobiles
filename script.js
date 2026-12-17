
/* =====================================
   MG MOBILES - ULTIMATE AI PRO
   COMPLETE JAVASCRIPT
===================================== */

"use strict";

/* PRODUCT DATABASE */

const defaultProducts = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 129900,
    oldPrice: 144900,
    rating: 4.9,
    display: "6.9-inch OLED",
    processor: "A18 Pro",
    camera: "48MP",
    battery: "4685mAh",
    storage: "256GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=iPhone+16+Pro+Max"
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    price: 89999,
    oldPrice: 99999,
    rating: 4.8,
    display: "6.2-inch AMOLED",
    processor: "Snapdragon 8 Elite",
    camera: "50MP",
    battery: "4000mAh",
    storage: "256GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=Samsung+S25"
  },
  {
    id: 3,
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 69999,
    oldPrice: 79999,
    rating: 4.7,
    display: "6.82-inch AMOLED",
    processor: "Snapdragon 8 Elite",
    camera: "50MP",
    battery: "6000mAh",
    storage: "256GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=OnePlus+13"
  },
  {
    id: 4,
    name: "Google Pixel 9 Pro",
    brand: "Google",
    price: 99999,
    oldPrice: 109999,
    rating: 4.8,
    display: "6.3-inch OLED",
    processor: "Tensor G4",
    camera: "50MP",
    battery: "4700mAh",
    storage: "256GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=Pixel+9+Pro"
  },
  {
    id: 5,
    name: "iPhone 15",
    brand: "Apple",
    price: 59900,
    oldPrice: 69900,
    rating: 4.6,
    display: "6.1-inch OLED",
    processor: "A16 Bionic",
    camera: "48MP",
    battery: "3349mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=iPhone+15"
  },
  {
    id: 6,
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    price: 27999,
    oldPrice: 32999,
    rating: 4.5,
    display: "6.6-inch AMOLED",
    processor: "Exynos 1480",
    camera: "50MP",
    battery: "5000mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=Galaxy+A55"
  },
  {
    id: 7,
    name: "Redmi Note 14",
    brand: "Redmi",
    price: 17999,
    oldPrice: 21999,
    rating: 4.4,
    display: "6.67-inch AMOLED",
    processor: "Dimensity 7025",
    camera: "50MP",
    battery: "5110mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=Redmi+Note+14"
  },
  {
    id: 8,
    name: "Vivo T3x",
    brand: "Vivo",
    price: 13999,
    oldPrice: 16999,
    rating: 4.3,
    display: "6.72-inch LCD",
    processor: "Snapdragon 6 Gen 1",
    camera: "50MP",
    battery: "6000mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/111a30/00e5ff?text=Vivo+T3x"
  }
];

/* STORAGE */

function loadData(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let products = loadData("mgProducts", defaultProducts);
let cart = loadData("mgCart", []);
let wishlist = loadData("mgWishlist", []);
let compareList = loadData("mgCompare", []);
let orders = loadData("mgOrders", []);
let reviews = loadData("mgReviews", []);
let recentlyViewed = loadData("mgRecentlyViewed", []);

let activeCoupon = "";
let discountAmount = 0;

const $ = id => document.getElementById(id);

const money = value =>
  "₹" + Number(value || 0).toLocaleString("en-IN");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getProduct(id) {
  return products.find(p => Number(p.id) === Number(id));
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

/* PRODUCT DISPLAY */

function productCard(product) {
  const wished = wishlist.includes(product.id);
  const compared = compareList.includes(product.id);

  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.src='https://placehold.co/500x500/111a30/00e5ff?text=MG+MOBILES'">
      </div>

      <p>${escapeHTML(product.brand)} | ⭐ ${product.rating}</p>
      <h3>${escapeHTML(product.name)}</h3>
      <p class="price">${money(product.price)}</p>
      <p><del>${money(product.oldPrice)}</del></p>

      <div class="product-actions">
        <button data-action="add" data-id="${product.id}">🛒 Add</button>
        <button data-action="wish" data-id="${product.id}">
          ${wished ? "❤️ Saved" : "🤍 Wishlist"}
        </button>
        <button data-action="compare" data-id="${product.id}">
          ${compared ? "✓ Compared" : "⚖️ Compare"}
        </button>
        <button data-action="details" data-id="${product.id}">👁 Details</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const search = ($("searchInput")?.value || "").toLowerCase().trim();
  const brand = $("brandFilter")?.value || "";
  const price = $("priceFilter")?.value || "";
  const sort = $("sortFilter")?.value || "";

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search);

    const matchesBrand =
      !brand || product.brand.toLowerCase() === brand.toLowerCase();

    let matchesPrice = true;

    if (price === "low") matchesPrice = product.price < 20000;
    if (price === "medium") {
      matchesPrice = product.price >= 20000 && product.price <= 50000;
    }
    if (price === "high") matchesPrice = product.price > 50000;

    return matchesSearch && matchesBrand && matchesPrice;
  });

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<p class="empty">No mobiles found. Try another search.</p>`;

  $("resultCount").textContent = `${filtered.length} mobiles found`;
}

/* CART */

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) existing.quantity++;
  else cart.push({ id: product.id, quantity: 1 });

  saveData("mgCart", cart);
  updateCart();
  showToast("Added to cart!");
}

function getSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === Number(id));
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== Number(id));
  }

  saveData("mgCart", cart);
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== Number(id));
  saveData("mgCart", cart);
  updateCart();
  showToast("Removed from cart.");
}

function updateCart() {
  const area = $("cartItems");

  if (area) {
    area.innerHTML = cart.length
      ? cart.map(item => {
          const p = getProduct(item.id);
          if (!p) return "";

          return `
            <div class="cart-item">
              <div>
                <h3>${escapeHTML(p.name)}</h3>
                <p>${money(p.price)} each</p>
                <p>Subtotal: ${money(p.price * item.quantity)}</p>
              </div>
              <div class="cart-controls">
                <button data-action="quantity" data-id="${p.id}" data-amount="-1">−</button>
                <strong>${item.quantity}</strong>
                <button data-action="quantity" data-id="${p.id}" data-amount="1">+</button>
                <button class="remove-btn" data-action="remove-cart" data-id="${p.id}">Remove</button>
              </div>
            </div>
          `;
        }).join("")
      : `<p class="empty">Your cart is empty.</p>`;
  }

  const count = cart.reduce((total, item) => total + item.quantity, 0);
  $("cartCount").textContent = count;

  if (!activeCoupon) discountAmount = 0;

  $("cartTotal").textContent =
    "Total: " + money(Math.max(0, getSubtotal() - discountAmount));

  $("checkoutBtn").style.opacity = cart.length ? "1" : ".5";
}

/* COUPONS */

const coupons = {
  MG10: { type: "percent", value: 10 },
  SAVE500: { type: "flat", value: 500 },
  WELCOME: { type: "percent", value: 5 }
};

function applyCoupon() {
  const code = $("couponInput").value.trim().toUpperCase();
  const coupon = coupons[code];
  const subtotal = getSubtotal();

  if (!subtotal) {
    $("couponMessage").textContent = "Your cart is empty.";
    return;
  }

  if (!coupon) {
    activeCoupon = "";
    discountAmount = 0;
    $("couponMessage").textContent = "Invalid coupon code.";
    updateCart();
    return;
  }

  activeCoupon = code;

  discountAmount = coupon.type === "percent"
    ? Math.round(subtotal * coupon.value / 100)
    : Math.min(coupon.value, subtotal);

  $("couponMessage").textContent =
    `${code} applied! You saved ${money(discountAmount)}.`;

  updateCart();
}

/* WISHLIST */

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist!");
  }

  saveData("mgWishlist", wishlist);
  renderWishlist();
  renderProducts();
}

function renderWishlist() {
  const area = $("wishlistGrid");
  if (!area) return;

  const items = wishlist.map(getProduct).filter(Boolean);

  area.innerHTML = items.length
    ? items.map(productCard).join("")
    : `<p class="empty">Your wishlist is empty.</p>`;

  $("wishCount").textContent = wishlist.length;
}

/* COMPARE */

function toggleCompare(id) {
  id = Number(id);

  if (compareList.includes(id)) {
    compareList = compareList.filter(item => item !== id);
  } else {
    if (compareList.length >= 3) {
      showToast("Maximum 3 mobiles can be compared.");
      return;
    }
    compareList.push(id);
  }

  saveData("mgCompare", compareList);
  renderCompare();
  renderProducts();
}

function renderCompare() {
  const area = $("compareArea");
  if (!area) return;

  const items = compareList.map(getProduct).filter(Boolean);
  $("compareCount").textContent = items.length;

  if (!items.length) {
    area.innerHTML = `<p class="empty">No mobiles selected for comparison.</p>`;
    return;
  }

  const fields = [
    ["Brand", "brand"],
    ["Price", "price"],
    ["Rating", "rating"],
    ["Display", "display"],
    ["Processor", "processor"],
    ["Camera", "camera"],
    ["Battery", "battery"],
    ["Storage", "storage"]
  ];

  area.innerHTML = `
    <table class="compare-table">
      <tr>
        <th>Feature</th>
        ${items.map(p => `<th>${escapeHTML(p.name)}</th>`).join("")}
      </tr>
      ${fields.map(([label, key]) => `
        <tr>
          <th>${label}</th>
          ${items.map(p => `
            <td>${key === "price" ? money(p[key]) : escapeHTML(p[key])}</td>
          `).join("")}
        </tr>
      `).join("")}
      <tr>
        <th>Action</th>
        ${items.map(p => `
          <td><button class="remove-btn" data-action="remove-compare" data-id="${p.id}">Remove</button></td>
        `).join("")}
      </tr>
    </table>
  `;
}

/* PRODUCT DETAILS & RECENTLY VIEWED */

function openDetails(id) {
  const p = getProduct(id);
  if (!p) return;

  recentlyViewed = [
    p.id,
    ...recentlyViewed.filter(item => item !== p.id)
  ].slice(0, 6);

  saveData("mgRecentlyViewed", recentlyViewed);
  renderRecentlyViewed();

  alert(
    `${p.name}\n\nBrand: ${p.brand}\nPrice: ${money(p.price)}` +
    `\nRating: ${p.rating}/5\nDisplay: ${p.display}` +
    `\nProcessor: ${p.processor}\nCamera: ${p.camera}` +
    `\nBattery: ${p.battery}\nStorage: ${p.storage}`
  );
}

function renderRecentlyViewed() {
  const area = $("recentGrid");
  if (!area) return;

  const items = recentlyViewed.map(getProduct).filter(Boolean);

  area.innerHTML = items.length
    ? items.map(productCard).join("")
    : `<p class="empty">No recently viewed mobiles.</p>`;
}

/* SMART MOBILE FINDER */

function findBestMobile() {
  const budget = Number($("aiBudget").value);
  const usage = $("aiUsage").value;
  const result = $("aiResult");

  if (!budget || budget <= 0) {
    result.innerHTML = `<p class="empty">Please enter a valid budget.</p>`;
    return;
  }

  const matches = products.filter(p => p.price <= budget);

  if (!matches.length) {
    result.innerHTML = `<p class="empty">No mobiles found within this budget.</p>`;
    return;
  }

  let best;

  if (usage === "camera") {
    best = [...matches].sort((a, b) => b.rating - a.rating)[0];
  } else if (usage === "gaming") {
    best = [...matches].sort((a, b) =>
      Number(b.battery.replace(/\D/g, "")) -
      Number(a.battery.replace(/\D/g, ""))
    )[0];
  } else {
    best = [...matches].sort((a, b) => b.rating - a.rating)[0];
  }

  result.innerHTML = `
    <div class="recommendation">
      <h3>✨ Recommended Mobile</h3>
      <img src="${escapeHTML(best.image)}"
        alt="${escapeHTML(best.name)}"
        style="width:150px;height:150px;object-fit:contain">
      <h3>${escapeHTML(best.name)}</h3>
      <p>Price: ${money(best.price)}</p>
      <p>Rating: ⭐ ${best.rating}</p>
      <button class="btn" data-action="add" data-id="${best.id}">Add to Cart</button>
    </div>
  `;
}

/* CHAT ASSISTANT */

function addChatMessage(message, type) {
  const area = $("chatMessages");
  const div = document.createElement("div");

  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = message;

  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function getBotReply(message) {
  const text = message.toLowerCase();

  if (text.includes("price") || text.includes("cost")) {
    return "Check the Mobiles section to see all mobile prices.";
  }

  if (text.includes("camera")) {
    return "You can explore the iPhone and Google Pixel models for camera features.";
  }

  if (text.includes("gaming")) {
    return "Compare processor and battery details before choosing a gaming mobile.";
  }

  if (text.includes("cart")) {
    return "Click Add on any mobile to put it in your shopping cart.";
  }

  if (text.includes("order")) {
    return "Your orders will appear in the Order History section.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! Welcome to MG MOBILES. How can I help you?";
  }

  return "I can help with mobile prices, camera, battery, shopping and orders.";
}

/* CHECKOUT */

function placeOrder(event) {
  event.preventDefault();

  if (!cart.length) {
    showToast("Your cart is empty!");
    return;
  }

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const address = $("customerAddress").value.trim();
  const payment = $("paymentMethod").value;

  if (!name || !phone || !address || !payment) {
    showToast("Please fill all details.");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast("Enter a valid 10-digit mobile number.");
    return;
  }

  const total = Math.max(0, getSubtotal() - discountAmount);

  const order = {
    id: "MG" + Date.now(),
    date: new Date().toLocaleString("en-IN"),
    customer: name,
    phone,
    address,
    payment,
    total,
    status: "Order Placed",
    products: cart.map(item => {
      const p = getProduct(item.id);
      return {
        name: p.name,
        price: p.price,
        quantity: item.quantity
      };
    })
  };

  orders.unshift(order);
  cart = [];
  activeCoupon = "";
  discountAmount = 0;

  saveAll();
  $("checkoutForm").reset();
  $("couponInput").value = "";
  $("couponMessage").textContent = "";

  updateCart();
  renderOrders();
  renderAdmin();

  showToast("Order placed! ID: " + order.id);
  $("orders").scrollIntoView({ behavior: "smooth" });
}

function renderOrders() {
  const area = $("orderHistory");
  if (!area) return;

  area.innerHTML = orders.length
    ? orders.map(order => `
      <div class="order-card">
        <h3>Order ID: ${escapeHTML(order.id)}</h3>
        <p>Date: ${escapeHTML(order.date)}</p>
        <p>Customer: ${escapeHTML(order.customer)}</p>
        <p>Payment: ${escapeHTML(order.payment)}</p>
        <p>Status: <strong>${escapeHTML(order.status)}</strong></p>
        <p>Total: ${money(order.total)}</p>
        ${order.products.map(p => `
          <p>${escapeHTML(p.name)} × ${p.quantity}</p>
        `).join("")}
      </div>
    `).join("")
    : `<p class="empty">No orders yet.</p>`;
}

/* REVIEWS */

function submitReview(event) {
  event.preventDefault();

  const name = $("reviewName").value.trim();
  const rating = Number($("reviewRating").value);
  const text = $("reviewText").value.trim();

  if (!name || !text) {
    showToast("Please enter your name and review.");
    return;
  }

  reviews.unshift({
    name,
    rating,
    text,
    date: new Date().toLocaleDateString("en-IN")
  });

  saveData("mgReviews", reviews);
  $("reviewForm").reset();
  renderReviews();
  renderAdmin();

  showToast("Review submitted successfully!");
}

function renderReviews() {
  const area = $("reviewList");
  if (!area) return;

  area.innerHTML = reviews.length
    ? reviews.map(review => `
      <div class="review-card">
        <h3>${escapeHTML(review.name)}</h3>
        <p>⭐ ${review.rating}/5</p>
        <p>${escapeHTML(review.text)}</p>
        <small>${escapeHTML(review.date)}</small>
      </div>
    `).join("")
    : `<p class="empty">No reviews yet.</p>`;
}

/* ADMIN */

function addNewProduct(event) {
  event.preventDefault();

  const name = $("newName").value.trim();
  const brand = $("newBrand").value.trim();
  const price = Number($("newPrice").value);
  const image = $("newImage").value.trim();

  if (!name || !brand || price <= 0) {
    showToast("Enter valid product details.");
    return;
  }

  products.push({
    id: Date.now(),
    name,
    brand,
    price,
    oldPrice: price,
    rating: 4.5,
    display: "Not specified",
    processor: "Not specified",
    camera: "Not specified",
    battery: "Not specified",
    storage: "Not specified",
    image: image || "https://placehold.co/500x500/111a30/00e5ff?text=New+Mobile"
  });

  saveData("mgProducts", products);
  $("addProductForm").reset();

  renderProducts();
  renderAdmin();
  showToast("Product added successfully!");
}

function deleteProduct(id) {
  id = Number(id);

  products = products.filter(p => p.id !== id);
  cart = cart.filter(p => p.id !== id);
  wishlist = wishlist.filter(p => p !== id);
  compareList = compareList.filter(p => p !== id);
  recentlyViewed = recentlyViewed.filter(p => p !== id);

  saveAll();
  renderAll();

  showToast("Product deleted.");
}

function renderAdmin() {
  $("adminProducts").textContent = products.length;
  $("adminOrders").textContent = orders.length;
  $("adminReviews").textContent = reviews.length;

  $("adminProductList").innerHTML = products.map(p => `
    <div class="admin-product">
      <div>
        <strong>${escapeHTML(p.name)}</strong>
        <p>${money(p.price)}</p>
      </div>
      <button data-action="delete-product" data-id="${p.id}">Delete</button>
    </div>
  `).join("");
}

/* SAVE ALL DATA */

function saveAll() {
  saveData("mgProducts", products);
  saveData("mgCart", cart);
  saveData("mgWishlist", wishlist);
  saveData("mgCompare", compareList);
  saveData("mgOrders", orders);
  saveData("mgReviews", reviews);
  saveData("mgRecentlyViewed", recentlyViewed);
}

/* THEME & NAVIGATION */

function setupNavigation() {
  $("menuBtn").addEventListener("click", () => {
    $("navLinks").classList.toggle("open");
  });

  $("navLinks").querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      $("navLinks").classList.remove("open");
    });
  });

  if (localStorage.getItem("mgTheme") === "light") {
    document.body.classList.add("light");
  }

  updateThemeButton();

  $("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light");

    localStorage.setItem(
      "mgTheme",
      document.body.classList.contains("light") ? "light" : "dark"
    );

    updateThemeButton();
  });
}

function updateThemeButton() {
  $("themeBtn").textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
}

/* VOICE SEARCH */

function voiceSearch() {
  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    showToast("Voice search is not supported in this browser.");
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-IN";

  recognition.onresult = event => {
    $("searchInput").value = event.results[0][0].transcript;
    renderProducts();
    $("mobiles").scrollIntoView({ behavior: "smooth" });
  };

  recognition.onerror = () => showToast("Voice search failed.");
  recognition.start();
}

/* CURSOR GLOW */

function setupCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow || window.matchMedia("(pointer:coarse)").matches) return;

  document.addEventListener("mousemove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });
}

/* EVENT LISTENERS */

function setupEvents() {
  $("searchInput").addEventListener("input", renderProducts);
  $("brandFilter").addEventListener("change", renderProducts);
  $("priceFilter").addEventListener("change", renderProducts);
  $("sortFilter").addEventListener("change", renderProducts);

  $("aiFindBtn").addEventListener("click", findBestMobile);
  $("applyCoupon").addEventListener("click", applyCoupon);

  $("clearCompare").addEventListener("click", () => {
    compareList = [];
    saveData("mgCompare", compareList);
    renderCompare();
    renderProducts();
    showToast("Compare list cleared.");
  });

  $("checkoutForm").addEventListener("submit", placeOrder);
  $("reviewForm").addEventListener("submit", submitReview);
  $("addProductForm").addEventListener("submit", addNewProduct);
  $("voiceBtn").addEventListener("click", voiceSearch);

  $("chatForm").addEventListener("submit", event => {
    event.preventDefault();

    const message = $("chatInput").value.trim();
    if (!message) return;

    addChatMessage(message, "user");
    $("chatInput").value = "";
    addChatMessage(getBotReply(message), "bot");
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "add") addToCart(id);
    if (action === "wish") toggleWishlist(id);
    if (action === "compare") toggleCompare(id);
    if (action === "details") openDetails(id);

    if (action === "quantity") {
      changeQuantity(id, Number(button.dataset.amount));
    }

    if (action === "remove-cart") removeFromCart(id);

    if (action === "remove-compare") {
      compareList = compareList.filter(item => item !== id);
      saveData("mgCompare", compareList);
      renderCompare();
      renderProducts();
    }

    if (action === "delete-product") deleteProduct(id);
  });

  document.querySelectorAll(".copyCoupon").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.dataset.code;

      try {
        await navigator.clipboard.writeText(code);
        showToast(code + " copied!");
      } catch {
        $("couponInput").value = code;
        showToast("Coupon copied into coupon box.");
      }
    });
  });
}

/* RENDER EVERYTHING */

function renderAll() {
  renderProducts();
  renderWishlist();
  renderCompare();
  renderOrders();
  renderReviews();
  renderRecentlyViewed();
  renderAdmin();
  updateCart();
}

/* INITIALIZE */

function initWebsite() {
  setupNavigation();
  setupEvents();
  setupCursorGlow();

  renderAll();

  $("year").textContent = new Date().getFullYear();

  if (!$("chatMessages").children.length) {
    addChatMessage(
      "Hello! Welcome to MG MOBILES. How can I help you?",
      "bot"
    );
  }

  console.log("MG MOBILES loaded successfully!");
}

document.addEventListener("DOMContentLoaded", initWebsite);
