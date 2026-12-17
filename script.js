
/* =====================================================
   MG MOBILES - ULTIMATE AI PRO
   Complete JavaScript
   HTML + CSS + JavaScript
===================================================== */

"use strict";

/* ===============================
   1. STORAGE SYSTEM
================================ */

const STORAGE = {
  products: "mgProducts",
  cart: "mgCart",
  wishlist: "mgWishlist",
  compare: "mgCompare",
  orders: "mgOrders",
  reviews: "mgReviews",
  recently: "mgRecentlyViewed",
  theme: "mgTheme"
};

function getData(key, fallback = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.warn("Storage read error:", key, error);
    return fallback;
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Storage save error:", key, error);
    showToast("Unable to save data. Storage may be full.");
    return false;
  }
}

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, value) {
  const element = getElement(id);
  if (element) element.textContent = value;
}

function formatPrice(price) {
  return "₹" + Number(price || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* ===============================
   2. DEFAULT PRODUCTS
================================ */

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
    image: "https://placehold.co/500x500/111827/ffffff?text=iPhone+16+Pro+Max",
    description: "Premium Apple flagship smartphone.",
    stock: 10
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
    image: "https://placehold.co/500x500/1e293b/ffffff?text=Samsung+S25",
    description: "Powerful Samsung flagship smartphone.",
    stock: 12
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
    image: "https://placehold.co/500x500/7f1d1d/ffffff?text=OnePlus+13",
    description: "Fast performance and premium design.",
    stock: 15
  },
  {
    id: 4,
    name: "Google Pixel 9 Pro",
    brand: "Google",
    price: 99999,
    oldPrice: 109999,
    rating: 4.8,
    display: "6.3-inch OLED",
    processor: "Google Tensor G4",
    camera: "50MP",
    battery: "4700mAh",
    storage: "256GB",
    image: "https://placehold.co/500x500/334155/ffffff?text=Pixel+9+Pro",
    description: "Excellent camera and smart features.",
    stock: 8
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
    image: "https://placehold.co/500x500/1e3a8a/ffffff?text=iPhone+15",
    description: "Reliable Apple smartphone.",
    stock: 20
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
    image: "https://placehold.co/500x500/475569/ffffff?text=Galaxy+A55",
    description: "Great everyday Samsung smartphone.",
    stock: 18
  },
  {
    id: 7,
    name: "Redmi Note 14",
    brand: "Redmi",
    price: 17999,
    oldPrice: 19999,
    rating: 4.4,
    display: "6.67-inch AMOLED",
    processor: "Dimensity Series",
    camera: "50MP",
    battery: "5110mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/7c2d12/ffffff?text=Redmi+Note+14",
    description: "Affordable smartphone for daily use.",
    stock: 25
  },
  {
    id: 8,
    name: "Vivo T3x",
    brand: "Vivo",
    price: 13999,
    oldPrice: 15999,
    rating: 4.3,
    display: "6.72-inch LCD",
    processor: "Snapdragon 6 Gen 1",
    camera: "50MP",
    battery: "6000mAh",
    storage: "128GB",
    image: "https://placehold.co/500x500/164e63/ffffff?text=Vivo+T3x",
    description: "Budget smartphone with a large battery.",
    stock: 30
  }
];

let products = getData(STORAGE.products, defaultProducts);
let cart = getData(STORAGE.cart);
let wishlist = getData(STORAGE.wishlist);
let compare = getData(STORAGE.compare);
let orders = getData(STORAGE.orders);
let reviews = getData(STORAGE.reviews);
let recentlyViewed = getData(STORAGE.recently);

let activeCoupon = "";
let discountAmount = 0;

/* Normalize saved data */
if (!Array.isArray(products) || products.length === 0) {
  products = [...defaultProducts];
  saveData(STORAGE.products, products);
}

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(wishlist)) wishlist = [];
if (!Array.isArray(compare)) compare = [];
if (!Array.isArray(orders)) orders = [];
if (!Array.isArray(reviews)) reviews = [];
if (!Array.isArray(recentlyViewed)) recentlyViewed = [];

/* ===============================
   3. TOAST NOTIFICATION
================================ */

function showToast(message) {
  let toast = getElement("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* ===============================
   4. PRODUCT DISPLAY
================================ */

function renderProducts(list = products) {
  const grid = getElement("productGrid");
  if (!grid) return;

  setText("resultCount", `${list.length} Products Found`);

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No Products Found</h3>
        <p>Try another search or filter.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(product => {
    const safeName = escapeHTML(product.name);
    const safeBrand = escapeHTML(product.brand);
    const safeImage = escapeHTML(product.image || "");
    const safeDescription = escapeHTML(product.description || "");

    return `
      <div class="product-card" data-product-id="${product.id}">

        <div class="product-image">
          <img
            src="${safeImage}"
            alt="${safeName}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/500x500/1e293b/ffffff?text=MG+MOBILES';"
          >
        </div>

        <div class="product-info">
          <span class="product-brand">${safeBrand}</span>

          <h3>${safeName}</h3>

          <p class="product-rating">
            ⭐ ${Number(product.rating || 0).toFixed(1)}
          </p>

          <h3 class="product-price">
            ${formatPrice(product.price)}
          </h3>

          ${
            product.oldPrice
              ? `<del>${formatPrice(product.oldPrice)}</del>`
              : ""
          }

          <p>${safeDescription}</p>

          <div class="product-actions">
            <button data-action="add-cart" data-id="${product.id}">
              Add to Cart
            </button>

            <button data-action="wishlist" data-id="${product.id}">
              ♥
            </button>

            <button data-action="compare" data-id="${product.id}">
              Compare
            </button>

            <button data-action="details" data-id="${product.id}">
              Details
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* ===============================
   5. SEARCH AND FILTER
================================ */

function filterProducts() {
  const search = (
    getElement("searchInput")?.value || ""
  ).toLowerCase().trim();

  const brand = getElement("brandFilter")?.value || "";
  const price = getElement("priceFilter")?.value || "";
  const sort = getElement("sortFilter")?.value || "";

  let result = [...products];

  if (search) {
    result = result.filter(product =>
      `${product.name} ${product.brand} ${product.processor}`
        .toLowerCase()
        .includes(search)
    );
  }

  if (brand) {
    result = result.filter(product => product.brand === brand);
  }

  if (price) {
    if (price === "under10000") {
      result = result.filter(p => p.price < 10000);
    } else if (price === "10000-20000") {
      result = result.filter(p => p.price >= 10000 && p.price <= 20000);
    } else if (price === "20000-50000") {
      result = result.filter(p => p.price > 20000 && p.price <= 50000);
    } else if (price === "50000-100000") {
      result = result.filter(p => p.price > 50000 && p.price <= 100000);
    } else if (price === "above100000") {
      result = result.filter(p => p.price > 100000);
    }
  }

  if (sort === "low-high") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sort === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(result);
}

/* ===============================
   6. CART SYSTEM
================================ */

function addToCart(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveData(STORAGE.cart, cart);
  renderCart();
  showToast("Product added to cart!");
}

function updateQuantity(id, change) {
  const item = cart.find(p => p.id === Number(id));
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== Number(id));
  }

  saveData(STORAGE.cart, cart);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  saveData(STORAGE.cart, cart);
  renderCart();
  showToast("Product removed!");
}

function getCartItems() {
  return cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return null;

    return {
      ...product,
      quantity: item.quantity
    };
  }).filter(Boolean);
}

function getCartTotal() {
  return getCartItems().reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

function renderCart() {
  const container = getElement("cartItems");
  const items = getCartItems();

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  setText("cartCount", count);
  setText("cartTotal", formatPrice(getCartTotal()));

  if (container) {
    if (!items.length) {
      container.innerHTML = "<p>Your cart is empty.</p>";
    } else {
      container.innerHTML = items.map(item => `
        <div class="cart-item">
          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.name)}"
            onerror="this.style.display='none'"
          >

          <div>
            <h3>${escapeHTML(item.name)}</h3>
            <p>${formatPrice(item.price)}</p>

            <button data-action="decrease" data-id="${item.id}">−</button>

            <span>${item.quantity}</span>

            <button data-action="increase" data-id="${item.id}">+</button>

            <button data-action="remove-cart" data-id="${item.id}">
              Remove
            </button>
          </div>
        </div>
      `).join("");
    }
  }

  updateCheckoutTotal();
}

/* ===============================
   7. COUPON SYSTEM
================================ */

function applyCoupon() {
  const input = getElement("couponInput");
  const code = (input?.value || "").trim().toUpperCase();

  const total = getCartTotal();

  if (!total) {
    showToast("Add products to cart first.");
    return;
  }

  if (code === "MG10") {
    discountAmount = Math.min(total * 0.10, 5000);
  } else if (code === "SAVE500" && total >= 5000) {
    discountAmount = 500;
  } else if (code === "WELCOME" && total >= 10000) {
    discountAmount = 1000;
  } else {
    discountAmount = 0;
    activeCoupon = "";
    showToast("Invalid coupon or minimum order not reached.");
    updateCheckoutTotal();
    return;
  }

  activeCoupon = code;
  showToast("Coupon applied successfully!");
  updateCheckoutTotal();
}

function updateCheckoutTotal() {
  const total = getCartTotal();
  const finalTotal = Math.max(0, total - discountAmount);

  setText("discountAmount", formatPrice(discountAmount));
  setText("checkoutTotal", formatPrice(finalTotal));
  setText("cartTotal", formatPrice(total));
}

/* ===============================
   8. WISHLIST
================================ */

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist!");
  }

  saveData(STORAGE.wishlist, wishlist);
  renderWishlist();
}

function renderWishlist() {
  const container = getElement("wishlistItems");
  if (!container) return;

  const items = products.filter(p => wishlist.includes(p.id));

  if (!items.length) {
    container.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  container.innerHTML = items.map(product => `
    <div class="wishlist-item">
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        onerror="this.style.display='none'"
      >
      <h3>${escapeHTML(product.name)}</h3>
      <p>${formatPrice(product.price)}</p>
      <button data-action="add-cart" data-id="${product.id}">
        Add to Cart
      </button>
      <button data-action="wishlist" data-id="${product.id}">
        Remove
      </button>
    </div>
  `).join("");
}

/* ===============================
   9. COMPARE PRODUCTS
================================ */

function toggleCompare(id) {
  id = Number(id);

  if (compare.includes(id)) {
    compare = compare.filter(item => item !== id);
    showToast("Removed from compare.");
  } else {
    if (compare.length >= 3) {
      showToast("Maximum 3 products can be compared.");
      return;
    }

    compare.push(id);
    showToast("Added to comparison!");
  }

  saveData(STORAGE.compare, compare);
  renderCompare();
}

function renderCompare() {
  const container = getElement("compareItems");
  if (!container) return;

  const items = products.filter(p => compare.includes(p.id));

  if (!items.length) {
    container.innerHTML = "<p>Select products to compare.</p>";
    return;
  }

  container.innerHTML = `
    <div class="compare-table">
      <table>
        <tr>
          <th>Feature</th>
          ${items.map(p => `<th>${escapeHTML(p.name)}</th>`).join("")}
        </tr>
        <tr>
          <td>Price</td>
          ${items.map(p => `<td>${formatPrice(p.price)}</td>`).join("")}
        </tr>
        <tr>
          <td>Brand</td>
          ${items.map(p => `<td>${escapeHTML(p.brand)}</td>`).join("")}
        </tr>
        <tr>
          <td>Display</td>
          ${items.map(p => `<td>${escapeHTML(p.display || "-")}</td>`).join("")}
        </tr>
        <tr>
          <td>Processor</td>
          ${items.map(p => `<td>${escapeHTML(p.processor || "-")}</td>`).join("")}
        </tr>
        <tr>
          <td>Camera</td>
          ${items.map(p => `<td>${escapeHTML(p.camera || "-")}</td>`).join("")}
        </tr>
        <tr>
          <td>Battery</td>
          ${items.map(p => `<td>${escapeHTML(p.battery || "-")}</td>`).join("")}
        </tr>
        <tr>
          <td>Rating</td>
          ${items.map(p => `<td>⭐ ${p.rating}</td>`).join("")}
        </tr>
      </table>
    </div>
  `;

  container.innerHTML += `
    <button data-action="clear-compare">Clear Comparison</button>
  `;
}

/* ===============================
   10. PRODUCT DETAILS
================================ */

function showProductDetails(id) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;

  recentlyViewed = [
    product.id,
    ...recentlyViewed.filter(item => item !== product.id)
  ].slice(0, 6);

  saveData(STORAGE.recently, recentlyViewed);
  renderRecentlyViewed();

  const details = `
${product.name}

Brand: ${product.brand}
Price: ${formatPrice(product.price)}
Rating: ${product.rating}
Display: ${product.display || "-"}
Processor: ${product.processor || "-"}
Camera: ${product.camera || "-"}
Battery: ${product.battery || "-"}
Storage: ${product.storage || "-"}

${product.description || ""}
`;

  alert(details);
}

/* ===============================
   11. RECENTLY VIEWED
================================ */

function renderRecentlyViewed() {
  const container = getElement("recentlyViewed");
  if (!container) return;

  const items = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  if (!items.length) {
    container.innerHTML = "<p>No recently viewed products.</p>";
    return;
  }

  container.innerHTML = items.map(product => `
    <div class="recent-item">
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        onerror="this.style.display='none'"
      >
      <h4>${escapeHTML(product.name)}</h4>
      <p>${formatPrice(product.price)}</p>
      <button data-action="details" data-id="${product.id}">
        View
      </button>
    </div>
  `).join("");
}

/* ===============================
   12. AI MOBILE FINDER
================================ */

function findMyMobile() {
  const budget = Number(getElement("aiBudget")?.value || 0);
  const usage = getElement("aiUsage")?.value || "daily";
  const result = getElement("aiResult");

  if (!result) return;

  if (!budget || budget <= 0) {
    result.innerHTML = "<p>Please enter your budget.</p>";
    return;
  }

  let matches = products.filter(p => p.price <= budget);

  if (!matches.length) {
    result.innerHTML = `
      <p>No matching mobile found within your budget.</p>
      <p>Try increasing your budget.</p>
    `;
    return;
  }

  matches.sort((a, b) => {
    if (usage === "camera") {
      return b.rating - a.rating;
    }

    if (usage === "gaming") {
      const scoreA = Number(a.price) + Number(a.stock || 0);
      const scoreB = Number(b.price) + Number(b.stock || 0);
      return scoreB - scoreA;
    }

    return a.price - b.price;
  });

  const selected = matches[0];

  result.innerHTML = `
    <div class="ai-recommendation">
      <h3>Recommended Mobile</h3>

      <img
        src="${escapeHTML(selected.image)}"
        alt="${escapeHTML(selected.name)}"
        onerror="this.style.display='none'"
      >

      <h3>${escapeHTML(selected.name)}</h3>
      <p>${formatPrice(selected.price)}</p>
      <p>⭐ ${selected.rating}</p>

      <button data-action="add-cart" data-id="${selected.id}">
        Add to Cart
      </button>

      <p>
        Recommendation based on your budget and selected usage.
        Please compare specifications before purchasing.
      </p>
    </div>
  `;
}

/* ===============================
   13. SHOPPING ASSISTANT
================================ */

function addChatMessage(message, type = "bot") {
  const container = getElement("chatMessages");
  if (!container) return;

  const bubble = document.createElement("div");
  bubble.className = `chat-message ${type}`;
  bubble.textContent = message;

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function assistantReply(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! Welcome to MG MOBILES. How can I help you?";
  }

  if (text.includes("iphone")) {
    return "We have iPhone 16 Pro Max and iPhone 15. Check our Mobiles section!";
  }

  if (text.includes("samsung")) {
    return "We have Samsung Galaxy S25 and Galaxy A55.";
  }

  if (text.includes("camera")) {
    return "You can compare camera specifications in our Compare section.";
  }

  if (text.includes("gaming")) {
    return "For gaming, compare processor, battery and display before choosing.";
  }

  if (text.includes("cart")) {
    return "Open the Cart section to view your selected products.";
  }

  if (text.includes("price") || text.includes("budget")) {
    return "Use our AI Mobile Finder to explore products within your budget.";
  }

  if (text.includes("delivery") || text.includes("order")) {
    return "Your demo orders can be viewed in the Orders section.";
  }

  if (text.includes("offer") || text.includes("coupon")) {
    return "Try MG10, SAVE500 or WELCOME at checkout. Terms apply.";
  }

  return "I can help with mobiles, prices, camera, gaming, cart and offers. What would you like to know?";
}

function handleChat(event) {
  event.preventDefault();

  const input = getElement("chatInput");
  if (!input) return;

  const message = input.value.trim();
  if (!message) return;

  addChatMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    addChatMessage(assistantReply(message), "bot");
  }, 300);
}

/* ===============================
   14. CHECKOUT AND ORDERS
================================ */

function checkout(event) {
  if (event) event.preventDefault();

  const items = getCartItems();

  if (!items.length) {
    showToast("Your cart is empty.");
    return;
  }

  const name = getElement("customerName")?.value.trim() || "";
  const phone = getElement("customerPhone")?.value.trim() || "";
  const address = getElement("customerAddress")?.value.trim() || "";

  if (!name || !phone || !address) {
    showToast("Please fill all delivery details.");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    showToast("Enter a valid 10-digit mobile number.");
    return;
  }

  const order = {
    id: "MG" + Date.now(),
    date: new Date().toLocaleString("en-IN"),
    customer: {
      name,
      phone,
      address
    },
    products: items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    })),
    subtotal: getCartTotal(),
    discount: discountAmount,
    total: Math.max(0, getCartTotal() - discountAmount),
    status: "Order Placed"
  };

  orders.unshift(order);

  if (!saveData(STORAGE.orders, orders)) {
    orders.shift();
    return;
  }

  cart = [];
  discountAmount = 0;
  activeCoupon = "";

  saveData(STORAGE.cart, cart);

  renderCart();
  renderOrders();

  const form = getElement("checkoutForm");
  if (form) form.reset();

  showToast("Demo order placed successfully!");

  alert(
    "Order placed successfully!\n\n" +
    "Order ID: " + order.id +
    "\nTotal: " + formatPrice(order.total) +
    "\n\nThis is a demo order. No real payment was processed."
  );
}

function renderOrders() {
  const container = getElement("ordersList");
  if (!container) return;

  if (!orders.length) {
    container.innerHTML = "<p>No orders found.</p>";
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <h3>Order ID: ${escapeHTML(order.id)}</h3>
      <p>Date: ${escapeHTML(order.date)}</p>
      <p>Customer: ${escapeHTML(order.customer?.name || "")}</p>
      <p>Total: ${formatPrice(order.total)}</p>
      <p>Status: ${escapeHTML(order.status)}</p>

      <h4>Products</h4>

      ${order.products.map(item => `
        <p>
          ${escapeHTML(item.name)}
          × ${item.quantity}
        </p>
      `).join("")}
    </div>
  `).join("");
}

/* ===============================
   15. CUSTOMER REVIEWS
================================ */

function submitReview(event) {
  if (event) event.preventDefault();

  const name = getElement("reviewName")?.value.trim() || "";
  const message = getElement("reviewMessage")?.value.trim() || "";
  const rating = Number(getElement("reviewRating")?.value || 5);

  if (!name || !message) {
    showToast("Please enter your name and review.");
    return;
  }

  if (rating < 1 || rating > 5) {
    showToast("Please select a valid rating.");
    return;
  }

  reviews.unshift({
    id: Date.now(),
    name,
    message,
    rating,
    date: new Date().toLocaleDateString("en-IN")
  });

  saveData(STORAGE.reviews, reviews);
  renderReviews();

  const form = getElement("reviewForm");
  if (form) form.reset();

  showToast("Thank you for your review!");
}

function renderReviews() {
  const container = getElement("reviewsList");
  if (!container) return;

  if (!reviews.length) {
    container.innerHTML = "<p>No reviews yet. Be the first!</p>";
    return;
  }

  container.innerHTML = reviews.map(review => `
    <div class="review-card">
      <h3>${escapeHTML(review.name)}</h3>
      <p>${"⭐".repeat(review.rating)}</p>
      <p>${escapeHTML(review.message)}</p>
      <small>${escapeHTML(review.date)}</small>
    </div>
  `).join("");
}

/* ===============================
   16. ADMIN PRODUCT MANAGEMENT
================================ */

function addAdminProduct(event) {
  if (event) event.preventDefault();

  const name = getElement("adminProductName")?.value.trim() || "";
  const brand = getElement("adminProductBrand")?.value.trim() || "";
  const price = Number(getElement("adminProductPrice")?.value || 0);
  const image = getElement("adminProductImage")?.value.trim() || "";
  const description = getElement("adminProductDescription")?.value.trim() || "";

  if (!name || !brand || price <= 0) {
    showToast("Enter valid product details.");
    return;
  }

  const product = {
    id: Date.now(),
    name,
    brand,
    price,
    oldPrice: 0,
    rating: 4.5,
    display: "Not specified",
    processor: "Not specified",
    camera: "Not specified",
    battery: "Not specified",
    storage: "Not specified",
    image: image || "https://placehold.co/500x500/1e293b/ffffff?text=MG+MOBILES",
    description,
    stock: 10
  };

  products.push(product);

  if (!saveData(STORAGE.products, products)) {
    products.pop();
    return;
  }

  renderAll();

  const form = getElement("adminProductForm");
  if (form) form.reset();

  showToast("Product added successfully!");
}

function deleteAdminProduct(id) {
  id = Number(id);

  products = products.filter(p => p.id !== id);
  cart = cart.filter(p => p.id !== id);
  wishlist = wishlist.filter(p => p !== id);
  compare = compare.filter(p => p !== id);

  saveData(STORAGE.products, products);
  saveData(STORAGE.cart, cart);
  saveData(STORAGE.wishlist, wishlist);
  saveData(STORAGE.compare, compare);

  renderAll();
  showToast("Product deleted.");
}

function renderAdmin() {
  const container = getElement("adminProductList");

  setText("adminProductCount", products.length);
  setText("adminOrderCount", orders.length);
  setText("adminRevenue", formatPrice(
    orders.reduce((total, order) => total + Number(order.total || 0), 0)
  ));

  if (!container) return;

  container.innerHTML = products.map(product => `
    <div class="admin-product">
      <span>${escapeHTML(product.name)}</span>
      <span>${formatPrice(product.price)}</span>

      <button data-action="delete-product" data-id="${product.id}">
        Delete
      </button>
    </div>
  `).join("");
}

/* NOTE:
   This admin panel is a local demo only.
   It has no secure login or server-side database.
*/

/* ===============================
   17. THEME SYSTEM
================================ */

function setupTheme() {
  const savedTheme = localStorage.getItem(STORAGE.theme) || "dark";

  document.body.classList.toggle(
    "light",
    savedTheme === "light"
  );
}

function toggleTheme() {
  document.body.classList.toggle("light");

  const theme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  localStorage.setItem(STORAGE.theme, theme);
}

/* ===============================
   18. MOBILE NAVIGATION
================================ */

function setupNavigation() {
  const menu = getElement("menuToggle");
  const nav = getElement("navLinks");

  if (!menu || !nav) return;

  menu.addEventListener("click", () => {
    nav.classList.toggle("active");
    menu.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menu.classList.remove("active");
    });
  });
}

/* ===============================
   19. VOICE SEARCH
================================ */

function startVoiceSearch() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showToast("Voice search is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.interimResults = false;

  recognition.onstart = () => {
    showToast("Listening...");
  };

  recognition.onresult = event => {
    const text = event.results[0][0].transcript;

    const input = getElement("searchInput");

    if (input) {
      input.value = text;
      filterProducts();
    }
  };

  recognition.onerror = () => {
    showToast("Voice search could not start.");
  };

  recognition.start();
}

/* ===============================
   20. COUPON COPY
================================ */

function copyCoupon(code) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(code)
      .then(() => showToast("Coupon copied: " + code))
      .catch(() => showToast("Unable to copy coupon."));
  } else {
    showToast("Coupon: " + code);
  }
}

/* ===============================
   21. EVENT DELEGATION
================================ */

function setupEvents() {

  /* Product search */
  getElement("searchInput")?.addEventListener(
    "input",
    filterProducts
  );

  getElement("brandFilter")?.addEventListener(
    "change",
    filterProducts
  );

  getElement("priceFilter")?.addEventListener(
    "change",
    filterProducts
  );

  getElement("sortFilter")?.addEventListener(
    "change",
    filterProducts
  );

  /* AI Finder */
  getElement("findMobileBtn")?.addEventListener(
    "click",
    findMyMobile
  );

  /* Chat */
  getElement("chatForm")?.addEventListener(
    "submit",
    handleChat
  );

  /* Checkout */
  getElement("checkoutForm")?.addEventListener(
    "submit",
    checkout
  );

  /* Review */
  getElement("reviewForm")?.addEventListener(
    "submit",
    submitReview
  );

  /* Admin */
  getElement("adminProductForm")?.addEventListener(
    "submit",
    addAdminProduct
  );

  /* Coupon */
  getElement("applyCoupon")?.addEventListener(
    "click",
    applyCoupon
  );

  /* Theme */
  getElement("themeToggle")?.addEventListener(
    "click",
    toggleTheme
  );

  /* Voice */
  getElement("voiceSearch")?.addEventListener(
    "click",
    startVoiceSearch
  );

  /* Product and other buttons */
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    switch (action) {
      case "add-cart":
        addToCart(id);
        break;

      case "increase":
        updateQuantity(id, 1);
        break;

      case "decrease":
        updateQuantity(id, -1);
        break;

      case "remove-cart":
        removeFromCart(id);
        break;

      case "wishlist":
        toggleWishlist(id);
        break;

      case "compare":
        toggleCompare(id);
        break;

      case "details":
        showProductDetails(id);
        break;

      case "delete-product":
        if (confirm("Delete this product?")) {
          deleteAdminProduct(id);
        }
        break;

      case "clear-compare":
        compare = [];
        saveData(STORAGE.compare, compare);
        renderCompare();
        break;

      case "copy-coupon":
        copyCoupon(button.dataset.code || "MG10");
        break;
    }
  });
}

/* ===============================
   22. RENDER EVERYTHING
================================ */

function renderAll() {
  renderProducts();
  renderCart();
  renderWishlist();
  renderCompare();
  renderOrders();
  renderReviews();
  renderRecentlyViewed();
  renderAdmin();
}

/* ===============================
   23. INITIALIZE WEBSITE
================================ */

function initWebsite() {
  try {
    setupTheme();
    setupNavigation();
    setupEvents();
    renderAll();

    console.log("MG MOBILES ULTIMATE AI PRO loaded!");
    showToast("Welcome to MG MOBILES!");
  } catch (error) {
    console.error("Website initialization error:", error);
    showToast("Website loading issue. Check console.");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initWebsite);
} else {
  initWebsite();
}
