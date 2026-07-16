const HM = (function () {

  const CART_KEY = "hm_cart";
  const WISHLIST_KEY = "hm_wishlist";
  const USERS_KEY = "hm_users";
  const SESSION_KEY = "hm_current_user";

  // Master product catalog — powers the site search across every page.
  const PRODUCTS = [
    { id: 'home-1', name: 'Classic Denim Jacket', price: 2999, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200', page: 'index' },
    { id: 'home-2', name: 'Elegant Black Dress', price: 2499, img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200', page: 'index' },
    { id: 'home-3', name: 'Kids Hoodie Set', price: 1499, img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1200', page: 'index' },
    { id: 'home-4', name: 'Performance Training Set', price: 3299, img: 'https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200', page: 'index' },
    { id: 'mens-1', name: 'Classic Denim Jacket', price: 2999, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200', page: 'mens' },
    { id: 'mens-2', name: 'Oxford Formal Shirt', price: 1799, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200', page: 'mens' },
    { id: 'mens-3', name: 'Slim Fit Jeans', price: 2199, img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200', page: 'mens' },
    { id: 'mens-4', name: 'Premium Bomber Jacket', price: 3499, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200', page: 'mens' },
    { id: 'mens-5', name: 'Casual Linen Shirt', price: 1599, img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200', page: 'mens' },
    { id: 'mens-6', name: 'Leather Sneakers', price: 2899, img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200', page: 'mens' },
    { id: 'ladies-1', name: 'Elegant Black Dress', price: 2499, img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200', page: 'ladies' },
    { id: 'ladies-2', name: 'Oversized White Shirt', price: 1899, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200', page: 'ladies' },
    { id: 'ladies-3', name: 'High-Rise Denim Jeans', price: 2299, img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200', page: 'ladies' },
    { id: 'ladies-4', name: 'Luxury Handbag', price: 3499, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200', page: 'ladies' },
    { id: 'ladies-5', name: 'Premium Beige Coat', price: 4999, img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200', page: 'ladies' },
    { id: 'ladies-6', name: 'Silk Blouse', price: 2099, img: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1200', page: 'ladies' },
    { id: 'kids-1', name: 'Kids Hoodie Set', price: 1499, img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1200', page: 'kids' },
    { id: 'kids-2', name: 'Kids Winter Jacket', price: 2299, img: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1200', page: 'kids' },
    { id: 'kids-3', name: 'Girls Floral Frock', price: 1299, img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200', page: 'kids' },
    { id: 'kids-4', name: 'Boys Cargo Shorts', price: 999, img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=1200', page: 'kids' },
    { id: 'sports-1', name: 'Training Hoodie', price: 2499, img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200', page: 'sports' },
    { id: 'sports-2', name: 'Performance Training Set', price: 3299, img: 'https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200', page: 'sports' },
    { id: 'sports-3', name: 'Running Jacket', price: 2899, img: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1200', page: 'sports' },
    { id: 'sports-4', name: 'Running Shoes', price: 3199, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200', page: 'sports' },
    { id: 'sale-1', name: 'Premium Bomber Jacket', price: 2449, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200', page: 'sale' },
    { id: 'sale-2', name: 'Premium Beige Coat', price: 3499, img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200', page: 'sale' },
    { id: 'sale-3', name: 'Kids Winter Jacket', price: 1599, img: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1200', page: 'sale' },
    { id: 'sale-4', name: 'Running Jacket', price: 1999, img: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1200', page: 'sale' },
    { id: 'sale-5', name: 'Slim Fit Jeans', price: 1499, img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200', page: 'sale' },
    { id: 'sale-6', name: 'Oversized White Shirt', price: 1199, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200', page: 'sale' }
  ];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // Coerces any legacy/corrupted entry into a safe, fully-numeric shape.
  // This is what stops "NaN" from ever reaching the cart/wishlist UI,
  // no matter what was previously saved in localStorage.
  function sanitizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = raw.id != null ? String(raw.id) : null;
    const name = raw.name ? String(raw.name) : null;
    if (!id || !name) return null;

    let price = typeof raw.price === "string" ? raw.price.replace(/[^0-9.]/g, "") : raw.price;
    price = Number(price);
    if (!Number.isFinite(price) || price < 0) price = 0;

    let qty = Number(raw.qty);
    if (!Number.isFinite(qty) || qty < 1) qty = 1;

    const img = raw.img ? String(raw.img) : "";

    return { id: id, name: name, price: price, img: img, qty: qty };
  }

  function sanitizeList(list, keepQty) {
    if (!Array.isArray(list)) return [];
    const seen = {};
    const clean = [];
    list.forEach(function (raw) {
      const item = sanitizeItem(raw);
      if (!item) return;
      if (!keepQty) delete item.qty;
      if (seen[item.id]) return;
      seen[item.id] = true;
      clean.push(item);
    });
    return clean;
  }

  function getCart() {
    const raw = readJSON(CART_KEY, []);
    const clean = sanitizeList(raw, true);
    // Self-heal: if anything was invalid/NaN, persist the fixed version.
    if (JSON.stringify(clean) !== JSON.stringify(raw)) {
      writeJSON(CART_KEY, clean);
    }
    return clean;
  }

  function saveCart(cart) {
    writeJSON(CART_KEY, sanitizeList(cart, true));
    refreshBadges();
  }

  function getWishlist() {
    const raw = readJSON(WISHLIST_KEY, []);
    const clean = sanitizeList(raw, false);
    if (JSON.stringify(clean) !== JSON.stringify(raw)) {
      writeJSON(WISHLIST_KEY, clean);
    }
    return clean;
  }

  function saveWishlist(list) {
    writeJSON(WISHLIST_KEY, sanitizeList(list, false));
    refreshBadges();
  }

  function getUsers() {
    return readJSON(USERS_KEY, []);
  }

  function saveUsers(users) {
    writeJSON(USERS_KEY, users);
  }

  function getCurrentUser() {
    const email = localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    return getUsers().find(function (u) { return u.email === email; }) || null;
  }

  function setCurrentUser(email) {
    localStorage.setItem(SESSION_KEY, email);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    showToast("You have been logged out");
    setTimeout(function () { window.location.href = "login.html"; }, 500);
  }

  function signup(user) {
    const users = getUsers();
    if (users.find(function (u) { return u.email === user.email; })) {
      return { ok: false, message: "An account with this email already exists." };
    }
    users.push(user);
    saveUsers(users);
    setCurrentUser(user.email);
    return { ok: true };
  }

  function login(email, password) {
    const users = getUsers();
    const found = users.find(function (u) { return u.email === email && u.password === password; });
    if (!found) {
      return { ok: false, message: "Invalid email or password." };
    }
    setCurrentUser(email);
    return { ok: true, user: found };
  }

  function sanitizeProductInput(product) {
    let price = Number(product.price);
    if (!Number.isFinite(price) || price < 0) price = 0;
    return {
      id: String(product.id),
      name: String(product.name || "Product"),
      price: price,
      img: product.img || ""
    };
  }

  function addToCart(product) {
    const clean = sanitizeProductInput(product);
    const cart = getCart();
    const existing = cart.find(function (i) { return i.id === clean.id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: clean.id,
        name: clean.name,
        price: clean.price,
        img: clean.img,
        qty: 1
      });
    }
    saveCart(cart);
    showToast('"' + clean.name + '" added to bag');
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += delta;
    const updated = item.qty <= 0 ? cart.filter(function (i) { return i.id !== id; }) : cart;
    saveCart(updated);
    if (typeof window.renderCartPage === "function") window.renderCartPage();
  }

  function removeFromCart(id) {
    const cart = getCart().filter(function (i) { return i.id !== id; });
    saveCart(cart);
    if (typeof window.renderCartPage === "function") window.renderCartPage();
  }

  function isInWishlist(id) {
    return !!getWishlist().find(function (i) { return i.id === id; });
  }

  function toggleWishlist(product, btn) {
    const clean = sanitizeProductInput(product);
    let list = getWishlist();
    const existing = list.find(function (i) { return i.id === clean.id; });
    if (existing) {
      list = list.filter(function (i) { return i.id !== clean.id; });
      saveWishlist(list);
      if (btn) {
        btn.classList.remove("active");
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
      }
      showToast('"' + clean.name + '" removed from wishlist');
    } else {
      list.push({
        id: clean.id,
        name: clean.name,
        price: clean.price,
        img: clean.img
      });
      saveWishlist(list);
      if (btn) {
        btn.classList.add("active");
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      }
      showToast('"' + clean.name + '" saved to wishlist');
    }
    if (typeof window.renderWishlistPage === "function") window.renderWishlistPage();
  }

  function removeFromWishlist(id) {
    const list = getWishlist().filter(function (i) { return i.id !== id; });
    saveWishlist(list);
    if (typeof window.renderWishlistPage === "function") window.renderWishlistPage();
  }

  function moveWishlistItemToCart(id) {
    const item = getWishlist().find(function (i) { return i.id === id; });
    if (!item) return;
    addToCart(item);
    removeFromWishlist(id);
  }

  function formatPrice(num) {
    let n = Number(num);
    if (!Number.isFinite(n) || n < 0) n = 0;
    return "₹" + n.toLocaleString("en-IN");
  }

  function showToast(message) {
    let toast = document.getElementById("hmToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "hmToast";
      toast.className = "hm-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function refreshBadges() {
    const cartCount = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
    const wishlistCount = getWishlist().length;

    document.querySelectorAll("[data-cart-badge]").forEach(function (el) {
      el.textContent = cartCount;
      el.classList.toggle("d-none", cartCount === 0);
    });

    document.querySelectorAll("[data-wishlist-badge]").forEach(function (el) {
      el.textContent = wishlistCount;
      el.classList.toggle("d-none", wishlistCount === 0);
    });
  }

  function refreshAuthUI() {
    const user = getCurrentUser();
    document.querySelectorAll("[data-account-link]").forEach(function (el) {
      el.setAttribute("href", user ? "profile.html" : "login.html");
      el.setAttribute("title", user ? "My Profile" : "Login");
    });
  }

  function wireProductCards(scope) {
    const root = scope || document;

    root.querySelectorAll("[data-add-cart]").forEach(function (btn) {
      if (btn._hmWired) return;
      btn._hmWired = true;
      btn.addEventListener("click", function () {
        const card = btn.closest("[data-product-id]");
        if (!card) return;
        addToCart({
          id: card.dataset.productId,
          name: card.dataset.name,
          price: Number(card.dataset.price),
          img: card.dataset.img
        });
      });
    });

    root.querySelectorAll("[data-buy-now]").forEach(function (btn) {
      if (btn._hmWired) return;
      btn._hmWired = true;
      btn.addEventListener("click", function () {
        const card = btn.closest("[data-product-id]");
        if (!card) return;
        addToCart({
          id: card.dataset.productId,
          name: card.dataset.name,
          price: Number(card.dataset.price),
          img: card.dataset.img
        });
        window.location.href = "cart.html";
      });
    });

    root.querySelectorAll("[data-toggle-wishlist]").forEach(function (btn) {
      const card = btn.closest("[data-product-id]");
      if (card && isInWishlist(card.dataset.productId)) {
        btn.classList.add("active");
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      }
      if (btn._hmWired) return;
      btn._hmWired = true;
      btn.addEventListener("click", function () {
        if (!card) return;
        toggleWishlist({
          id: card.dataset.productId,
          name: card.dataset.name,
          price: Number(card.dataset.price),
          img: card.dataset.img
        }, btn);
      });
    });

    root.querySelectorAll("[data-filter]").forEach(function (pill) {
      if (pill._hmWired) return;
      pill._hmWired = true;
      pill.addEventListener("click", function () {
        root.querySelectorAll("[data-filter]").forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        const filter = pill.dataset.filter;
        const items = root.querySelectorAll("[data-category]");
        items.forEach(function (item) {
          const show = filter === "all" || item.dataset.category === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  function wireNewsletterForms(scope) {
    const root = scope || document;
    root.querySelectorAll("[data-newsletter-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        showToast("Thanks for subscribing!");
        form.reset();
      });
    });
  }

  /* ============ SEARCH ============ */

  function searchProducts(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(function (p) {
      return p.name.toLowerCase().indexOf(q) !== -1;
    });
  }

  function buildSearchOverlay() {
    if (document.getElementById("hmSearchOverlay")) return;
    const overlay = document.createElement("div");
    overlay.id = "hmSearchOverlay";
    overlay.className = "hm-search-overlay";
    overlay.innerHTML = `
      <div class="hm-search-box">
        <form id="hmSearchForm" autocomplete="off">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="hmSearchInput" placeholder="Search for products, e.g. 'jacket', 'dress', 'jeans'">
          <button type="button" class="hm-search-close" aria-label="Close search"><i class="fa-solid fa-xmark"></i></button>
        </form>
        <div class="hm-search-suggestions" id="hmSearchSuggestions"></div>
      </div>`;
    document.body.appendChild(overlay);

    const input = overlay.querySelector("#hmSearchInput");
    const form = overlay.querySelector("#hmSearchForm");
    const closeBtn = overlay.querySelector(".hm-search-close");
    const suggestions = overlay.querySelector("#hmSearchSuggestions");

    function renderSuggestions() {
      const results = searchProducts(input.value).slice(0, 5);
      if (!input.value.trim()) {
        suggestions.innerHTML = "";
        return;
      }
      if (results.length === 0) {
        suggestions.innerHTML = '<div class="hm-search-empty">No products found</div>';
        return;
      }
      suggestions.innerHTML = results.map(function (p) {
        return `<a class="hm-search-item" href="search.html?q=${encodeURIComponent(p.name)}">
          <img src="${p.img}" alt="${p.name}">
          <span class="hm-search-item-info">
            <strong>${p.name}</strong>
            <em>${formatPrice(p.price)}</em>
          </span>
        </a>`;
      }).join("");
    }

    input.addEventListener("input", renderSuggestions);
    closeBtn.addEventListener("click", toggleSearch);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) toggleSearch();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      window.location.href = "search.html?q=" + encodeURIComponent(q);
    });
  }

  function toggleSearch() {
    buildSearchOverlay();
    const overlay = document.getElementById("hmSearchOverlay");
    const input = document.getElementById("hmSearchInput");
    overlay.classList.toggle("open");
    if (overlay.classList.contains("open")) {
      document.body.style.overflow = "hidden";
      setTimeout(function () { input.focus(); }, 150);
    } else {
      document.body.style.overflow = "";
    }
  }

  /* ============ HERO SLIDER ============ */

  function initSlider(rootSelector) {
    const root = document.querySelector(rootSelector);
    if (!root) return;
    const slides = Array.from(root.querySelectorAll(".slide"));
    const dotsWrap = root.querySelector(".slider-dots");
    if (slides.length === 0) return;

    let current = 0;
    let timer = null;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map(function (_, i) {
        return '<button class="slider-dot' + (i === 0 ? ' active' : '') + '" data-index="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
      }).join("");
    }

    function goTo(index) {
      slides[current].classList.remove("active");
      if (dotsWrap) dotsWrap.children[current].classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("active");
      if (dotsWrap) dotsWrap.children[current].classList.add("active");
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function restart() {
      clearInterval(timer);
      timer = setInterval(next, 5500);
    }

    const nextBtn = root.querySelector(".slider-arrow.next");
    const prevBtn = root.querySelector(".slider-arrow.prev");
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach(function (dot, i) {
        dot.addEventListener("click", function () { goTo(i); restart(); });
      });
    }

    slides[0].classList.add("active");
    restart();
  }

  function init() {
    refreshBadges();
    refreshAuthUI();
    wireProductCards(document);
    wireNewsletterForms(document);
    buildSearchOverlay();
    initSlider(".hero-slider");

    document.addEventListener("keydown", function (e) {
      const overlay = document.getElementById("hmSearchOverlay");
      if (e.key === "Escape" && overlay && overlay.classList.contains("open")) {
        toggleSearch();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    PRODUCTS: PRODUCTS,
    getCart: getCart,
    saveCart: saveCart,
    getWishlist: getWishlist,
    saveWishlist: saveWishlist,
    getUsers: getUsers,
    saveUsers: saveUsers,
    getCurrentUser: getCurrentUser,
    setCurrentUser: setCurrentUser,
    logout: logout,
    signup: signup,
    login: login,
    addToCart: addToCart,
    changeQty: changeQty,
    removeFromCart: removeFromCart,
    isInWishlist: isInWishlist,
    toggleWishlist: toggleWishlist,
    removeFromWishlist: removeFromWishlist,
    moveWishlistItemToCart: moveWishlistItemToCart,
    formatPrice: formatPrice,
    showToast: showToast,
    refreshBadges: refreshBadges,
    refreshAuthUI: refreshAuthUI,
    wireProductCards: wireProductCards,
    wireNewsletterForms: wireNewsletterForms,
    searchProducts: searchProducts,
    toggleSearch: toggleSearch,
    initSlider: initSlider
  };

})();
