const products = [
  {
    id: "breaker-kit",
    name: "AFCI/GFCI Breaker Kit",
    description: "Dual-function protection for kitchen, bath, and renovation circuits.",
    price: 68.5,
    tag: "Power",
    image: "https://externalassets.unilogcorp.com/ASSETS/IMAGES/ITEMS/ORIGINAL_HIGHRES/EATON_BRLAFGF120.jpg",
    imageAlt: "Eaton dual-function AFCI/GFCI circuit breaker"
  },
  {
    id: "load-center",
    name: "200A Main Load Center",
    description: "Convertible indoor panel with a main breaker and room for expansion.",
    price: 248,
    tag: "Power",
    image: "https://images.thdstatic.com/productImages/6d419695-28d5-4233-8ee3-6b59364613c6/svn/square-d-breaker-boxes-hom2040m200pcvp-64_600.jpg",
    imageAlt: "Square D 200A main load center electrical panel"
  },
  {
    id: "surge-protector",
    name: "Whole-Home Surge Protector",
    description: "Type 2 surge protection for service panels and sensitive equipment.",
    price: 94.5,
    tag: "Power",
    image: "https://images.thdstatic.com/productImages/582cc272-9ad8-47ac-9492-877d5f07e7d7/svn/siemens-whole-house-surge-protectors-fs100-64_600.jpg",
    imageAlt: "Siemens whole house surge protection device"
  },
  {
    id: "gfci-receptacle",
    name: "20A GFCI Receptacle",
    description: "Weather-resistant ground-fault protection with self-test indicator.",
    price: 22.75,
    tag: "Power",
    image: "https://cdn11.bigcommerce.com/s-ohbdogo4vt/products/15460/images/15757/GUAC2-E_a__50339.1689719027.386.513.jpg?c=1",
    imageAlt: "20A GFCI receptacle outlet"
  },
  {
    id: "led-work-light",
    name: "Dimmable LED Work Light",
    description: "Adjustable task fixture with warm-to-cool light and a compact base.",
    price: 79,
    tag: "Lighting",
    image: "https://images.thdstatic.com/productImages/a09d6ee6-2f12-40fa-8f96-a5b39c92725f/svn/husky-work-lights-el2206-64_600.jpg",
    imageAlt: "Rechargeable LED work light"
  },
  {
    id: "recessed-light",
    name: "4 in. Slim Recessed Light",
    description: "Selectable-color LED downlight with junction box and trim included.",
    price: 31.5,
    tag: "Lighting",
    image: "https://images.thdstatic.com/productImages/6a5ad9ed-8e58-412a-8fb4-179cdc82fdaf/svn/white-halo-canless-recessed-lighting-rls4099fs1ewhdmr-64_600.jpg",
    imageAlt: "Halo 4 inch slim canless LED downlight"
  },
  {
    id: "emergency-light",
    name: "LED Emergency Light",
    description: "Battery-backed twin-head fixture for reliable egress illumination.",
    price: 46.25,
    tag: "Lighting",
    image: "https://images.thdstatic.com/productImages/b0cb1691-c529-4ec2-94de-16c1a8ad6bf4/svn/ahfiwaso-emergency-exit-lights-27cph003258-64_600.jpg",
    imageAlt: "LED twin head emergency light"
  },
  {
    id: "under-cabinet-kit",
    name: "Under-Cabinet Light Kit",
    description: "Linkable LED bars with dimmer, connectors, and mounting hardware.",
    price: 54.99,
    tag: "Lighting",
    image: "https://images.thdstatic.com/productImages/a4f66b24-79e6-4cfc-91ed-526f640724c9/svn/white-feit-electric-under-cabinet-bar-lights-ucl24-5cct-64_600.jpg",
    imageAlt: "Feit Electric under cabinet LED light bar"
  },
  {
    id: "wire-roll",
    name: "12/2 NM-B Wire Roll",
    description: "250 ft copper branch-circuit cable for residential installs.",
    price: 142.75,
    tag: "Wire",
    image: "https://images.thdstatic.com/productImages/9007f829-7b2d-47d1-bf0d-d5097c10cd94/svn/southwire-nm-wires-28827469-64_600.jpg",
    imageAlt: "Southwire 250 ft 12/2 NM-B Romex wire"
  },
  {
    id: "thhn-wire",
    name: "THHN Copper Building Wire",
    description: "500 ft stranded copper conductor for conduit runs and control panels.",
    price: 119.5,
    tag: "Wire",
    image: "https://images.thdstatic.com/productImages/4b7c024d-a237-467e-b5ac-5fcb4082fafe/svn/southwire-thhn-wires-11587305-64_600.jpg",
    imageAlt: "Southwire THHN copper building wire"
  },
  {
    id: "mc-cable",
    name: "12/2 MC Cable Coil",
    description: "Armored cable for commercial branch circuits and fast rough-ins.",
    price: 186,
    tag: "Wire",
    image: "https://images.thdstatic.com/productImages/eddfdaa2-9266-442a-a2c7-a2e2f2097623/svn/southwire-armored-cables-69114752-64_600.jpg",
    imageAlt: "Southwire 12/2 MC metal clad cable"
  },
  {
    id: "conduit-kit",
    name: "PVC Conduit & Fittings Kit",
    description: "Schedule 40 conduit, couplings, straps, and sweeps for clean runs.",
    price: 84.25,
    tag: "Wire",
    image: "https://images.thdstatic.com/productImages/b94371a0-9e1d-49b6-8871-e6664ea4d795/svn/southwire-conduit-58308202-64_600.jpg",
    imageAlt: "PVC conduit fittings kit with couplings and elbows"
  },
  {
    id: "tester",
    name: "Clamp Meter Pro",
    description: "True RMS clamp meter with voltage, continuity, and temperature testing.",
    price: 89.99,
    tag: "Tools",
    image: "https://images.thdstatic.com/productImages/de5e4e36-355f-4015-8870-97a55b4a9bcb/svn/klein-tools-clamp-meters-cl600-64_600.jpg",
    imageAlt: "Klein Tools digital clamp meter"
  },
  {
    id: "insulated-driver-set",
    name: "Insulated Driver Set",
    description: "1000V-rated screwdrivers with precision tips and a durable carrying case.",
    price: 64.5,
    tag: "Tools",
    image: "https://images.thdstatic.com/productImages/b8dce275-eccd-5a2d-89b1-d26c27b6e511/svn/wiha-screwdriver-sets-32197-64_600.jpg",
    imageAlt: "Wiha insulated screwdriver set"
  },
  {
    id: "wire-stripper",
    name: "Self-Adjusting Wire Stripper",
    description: "Fast, clean stripping and crimping for common residential wire sizes.",
    price: 37.99,
    tag: "Tools",
    image: "https://images.thdstatic.com/productImages/976a5792-2b3c-4059-9d9b-4d7bbbeeb212/svn/klein-tools-wire-strippers-11061-64_600.jpg",
    imageAlt: "Klein Tools self-adjusting wire stripper"
  },
  {
    id: "non-contact-tester",
    name: "Non-Contact Voltage Tester",
    description: "Pocket tester with audible alert and integrated LED work light.",
    price: 24.5,
    tag: "Tools",
    image: "https://images.thdstatic.com/productImages/64973f7e-1c11-4aaa-a07b-e1752e7bf405/svn/klein-tools-voltage-testers-et40-64_600.jpg",
    imageAlt: "Klein Tools voltage tester"
  }
];

// User Authentication Functions
function getCurrentUser() {
  try {
    const user = JSON.parse(localStorage.getItem("electrical-mall-user") || "null");
    return user;
  } catch {
    return null;
  }
}

function isLoggedIn() {
  return getCurrentUser() !== null;
}

function loginUser(email, password, remember = false) {
  // Get existing users
  const users = JSON.parse(localStorage.getItem("electrical-mall-users") || "[]");
  
  // Find user with matching email
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return { success: false, message: "User not found. Please check your email or create an account." };
  }
  
  // Check password (in a real app, this would be hashed)
  if (user.password !== password) {
    return { success: false, message: "Incorrect password. Please try again." };
  }
  
  // Login successful
  const userData = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone
  };
  
  localStorage.setItem("electrical-mall-user", JSON.stringify(userData));
  
  if (remember) {
    localStorage.setItem("electrical-mall-remember", "true");
  } else {
    localStorage.removeItem("electrical-mall-remember");
  }
  
  return { success: true, user: userData };
}

function registerUser(name, email, password, phone) {
  // Get existing users
  const users = JSON.parse(localStorage.getItem("electrical-mall-users") || "[]");
  
  // Check if email already exists
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "An account with this email already exists. Please login instead." };
  }
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name: name,
    email: email,
    password: password, // In a real app, this should be hashed
    phone: phone,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem("electrical-mall-users", JSON.stringify(users));
  
  // Auto-login after registration
  const userData = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone
  };
  
  localStorage.setItem("electrical-mall-user", JSON.stringify(userData));
  
  return { success: true, user: userData };
}

function logoutUser() {
  localStorage.removeItem("electrical-mall-user");
  localStorage.removeItem("electrical-mall-remember");
  
  // Redirect to home page
  window.location.href = "index.html";
}

function updateUserInterface() {
  const user = getCurrentUser();
  const authLinks = document.querySelectorAll(".auth-link");
  const userDisplayName = document.querySelector(".user-display-name");
  
  // Update navigation links based on auth status
  document.querySelectorAll(".nav-links").forEach(nav => {
    let loginLink = nav.querySelector('a[href="login.html"]');
    let ordersLink = nav.querySelector('a[href="orders.html"]');
    
    if (user) {
      // User is logged in
      if (loginLink) {
        loginLink.textContent = "Logout";
        loginLink.href = "#";
        loginLink.classList.add("auth-link");
        loginLink.addEventListener("click", (e) => {
          e.preventDefault();
          logoutUser();
        });
      }
      
      // Show orders link
      if (ordersLink) {
        ordersLink.style.display = "";
      }
    } else {
      // User is not logged in
      if (loginLink) {
        loginLink.textContent = "Login";
        loginLink.href = "login.html";
        loginLink.classList.remove("auth-link");
      }
      
      // Hide orders link
      if (ordersLink) {
        ordersLink.style.display = "none";
      }
    }
  });
  
  // Update user display name if exists
  if (userDisplayName && user) {
    userDisplayName.textContent = user.name;
  }
}

// Protect checkout page - require login
function protectCheckoutPage() {
  if (!window.location.pathname.includes('checkout.html')) return;
  
  if (!isLoggedIn()) {
    alert('Please login to continue with checkout');
    window.location.href = 'login.html';
  }
}

// Protect orders page - require login
function protectOrdersPage() {
  if (!window.location.pathname.includes('orders.html')) return;
  
  if (!isLoggedIn()) {
    alert('Please login to view your orders');
    window.location.href = 'login.html';
  }
}

// Login form handler
function initializeLoginForm() {
  const loginForm = document.getElementById("login-form");
  const loginStatus = document.getElementById("login-status");
  
  if (!loginForm) return;
  
  // Check if already logged in
  if (isLoggedIn()) {
    window.location.href = "index.html";
    return;
  }
  
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const email = formData.get("email")?.toString().trim();
    const password = formData.get("password")?.toString();
    const remember = formData.get("remember") === "on";
    
    if (!email || !password) {
      if (loginStatus) {
        loginStatus.className = "status-banner error";
        loginStatus.textContent = "Please fill in all fields.";
      }
      return;
    }
    
    const result = loginUser(email, password, remember);
    
    if (result.success) {
      if (loginStatus) {
        loginStatus.className = "status-banner";
        loginStatus.textContent = "Login successful! Redirecting...";
      }
      
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      if (loginStatus) {
        loginStatus.className = "status-banner error";
        loginStatus.textContent = result.message;
      }
    }
  });
}

// Registration form handler
function initializeRegisterForm() {
  const registerForm = document.getElementById("register-form");
  const registerStatus = document.getElementById("register-status");
  
  if (!registerForm) return;
  
  // Check if already logged in
  if (isLoggedIn()) {
    window.location.href = "index.html";
    return;
  }
  
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const formData = new FormData(registerForm);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const password = formData.get("password")?.toString();
    const confirmPassword = formData.get("confirmPassword")?.toString();
    const phone = formData.get("phone")?.toString().trim();
    const terms = formData.get("terms") === "on";
    
    // Validation
    if (!name || !email || !password || !confirmPassword || !phone) {
      if (registerStatus) {
        registerStatus.className = "status-banner error";
        registerStatus.textContent = "Please fill in all fields.";
      }
      return;
    }
    
    if (password !== confirmPassword) {
      if (registerStatus) {
        registerStatus.className = "status-banner error";
        registerStatus.textContent = "Passwords do not match.";
      }
      return;
    }
    
    if (password.length < 6) {
      if (registerStatus) {
        registerStatus.className = "status-banner error";
        registerStatus.textContent = "Password must be at least 6 characters.";
      }
      return;
    }
    
    if (!terms) {
      if (registerStatus) {
        registerStatus.className = "status-banner error";
        registerStatus.textContent = "Please agree to the terms and conditions.";
      }
      return;
    }
    
    const result = registerUser(name, email, password, phone);
    
    if (result.success) {
      if (registerStatus) {
        registerStatus.className = "status-banner";
        registerStatus.textContent = "Account created successfully! Redirecting...";
      }
      
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      if (registerStatus) {
        registerStatus.className = "status-banner error";
        registerStatus.textContent = result.message;
      }
    }
  });
}

const money = new Intl.NumberFormat("en-GH", {
  style: "currency",
  currency: "GHS",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const cart = readCart();
let activeCategory = "all";

const productGrid = document.querySelector("#product-grid");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const checkoutItems = document.querySelector("#checkout-items");
const checkoutTotal = document.querySelector("#checkout-total");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const searchInput = document.querySelector("#site-search");
const themeToggle = document.querySelector("#theme-toggle");
const checkoutStatus = document.querySelector("#checkout-status");
const checkoutForm = document.querySelector("#checkout-form");
const paymentMethod = document.querySelector("#payment-method");
const mobileMoneyFields = document.querySelector("#mobile-money-fields");

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("electrical-mall-cart") || "[]");
    return new Map(saved.map(([id, value]) => [id, value]));
  } catch {
    return new Map();
  }
}

function saveCart() {
  localStorage.setItem("electrical-mall-cart", JSON.stringify([...cart.entries()]));
}

function getCartItems() {
  return [...cart.values()];
}

function getCartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const items = getCartItems();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = getCartTotal();

  if (cartCount) cartCount.textContent = count;
  if (cartTotal) cartTotal.textContent = money.format(total);
  if (checkoutTotal) checkoutTotal.textContent = money.format(total);

  if (cartItems) {
    cartItems.innerHTML = items.length
      ? items.map(item => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <span>${item.quantity} x ${money.format(item.price)}</span>
          </div>
          <div class="cart-controls">
            <button class="icon-button quantity-btn" data-add="${item.id}" aria-label="Add one more ${item.name}" type="button">
              <i data-lucide="plus"></i>
            </button>
            <button class="icon-button quantity-btn" data-remove="${item.id}" aria-label="Remove one ${item.name}" type="button">
              <i data-lucide="minus"></i>
            </button>
          </div>
        </div>
      `).join("")
      : '<p class="empty-state">Your cart is empty.</p>';

    cartItems.querySelectorAll("[data-remove]").forEach(button => {
      button.addEventListener("click", () => removeFromCart(button.dataset.remove));
    });

    cartItems.querySelectorAll("[data-add]").forEach(button => {
      button.addEventListener("click", () => addToCart(button.dataset.add, false));
    });
  }

  if (checkoutItems) {
    checkoutItems.innerHTML = items.length
      ? items.map(item => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <span>${item.quantity} x ${money.format(item.price)}</span>
          </div>
          <div class="cart-controls">
            <button class="icon-button quantity-btn" data-add="${item.id}" aria-label="Add one more ${item.name}" type="button">
              <i data-lucide="plus"></i>
            </button>
            <button class="icon-button quantity-btn" data-remove="${item.id}" aria-label="Remove one ${item.name}" type="button">
              <i data-lucide="minus"></i>
            </button>
          </div>
        </div>
      `).join("")
      : '<p class="empty-state">Your cart is empty.</p>';

    checkoutItems.querySelectorAll("[data-remove]").forEach(button => {
      button.addEventListener("click", () => removeFromCart(button.dataset.remove));
    });

    checkoutItems.querySelectorAll("[data-add]").forEach(button => {
      button.addEventListener("click", () => addToCart(button.dataset.add, false));
    });
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function addToCart(id, openCartDrawer = true) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const current = cart.get(id) || { ...product, quantity: 0 };
  current.quantity += 1;
  cart.set(id, current);
  saveCart();
  renderCart();
  if (openCartDrawer) openCart();
}

function removeFromCart(id) {
  const current = cart.get(id);
  if (!current) return;

  current.quantity -= 1;
  if (current.quantity <= 0) {
    cart.delete(id);
  }
  saveCart();
  renderCart();
}

function getCartQuantity(id) {
  const item = cart.get(id);
  return item ? item.quantity : 0;
}

function getFilteredProducts() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  return products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.tag.toLowerCase() === activeCategory;
    const matchesSearch = `${product.name} ${product.description} ${product.tag}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts(list = getFilteredProducts()) {
  if (!productGrid) return;

  productGrid.innerHTML = list.length
    ? list.map(product => {
      const quantity = getCartQuantity(product.id);
      return `
      <article class="product-card">
        <img src="${product.image}" alt="${product.imageAlt}" loading="lazy">
        <div>
          <span class="pill">${product.tag}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
        </div>
        <div class="product-meta">
          <span class="price">${money.format(product.price)}</span>
          ${quantity > 0 ? `
            <div class="product-quantity">
              <button class="quantity-btn" data-remove="${product.id}" type="button" aria-label="Remove one">
                <i data-lucide="minus"></i>
              </button>
              <span class="quantity-display">${quantity}</span>
              <button class="quantity-btn" data-add="${product.id}" type="button" aria-label="Add one">
                <i data-lucide="plus"></i>
              </button>
            </div>
          ` : `
            <button class="button primary" data-add="${product.id}" type="button">Add</button>
          `}
        </div>
      </article>
    `}).join("")
    : '<div class="empty-state">No products match that filter yet.</div>';

  productGrid.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => addToCart(button.dataset.add, false));
  });

  productGrid.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => removeFromCart(button.dataset.remove));
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  syncOverlay();
}

function closeCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  syncOverlay();
}

function syncOverlay() {
  if (!overlay) return;
  overlay.classList.toggle("open", Boolean(cartDrawer?.classList.contains("open")));
}

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  if (themeToggle) {
    themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}"></i>`;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  }
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("electrical-mall-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
  applyTheme(isDark);
  
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const newIsDark = !document.body.classList.contains("dark");
      applyTheme(newIsDark);
      localStorage.setItem("electrical-mall-theme", newIsDark ? "dark" : "light");
    });
  }
}

function updateProductUrl() {
  if (!productGrid) return;
  const params = new URLSearchParams();
  const query = searchInput?.value.trim();
  if (query) params.set("q", query);
  if (activeCategory !== "all") params.set("category", activeCategory);
  const queryString = params.toString();
  window.history.replaceState({}, "", `products.html${queryString ? `?${queryString}` : ""}`);
}

function setActiveCategory(category) {
  activeCategory = ["all", "power", "lighting", "wire", "tools"].includes(category) ? category : "all";
  const categorySelect = document.querySelector("#category-select");
  if (categorySelect) categorySelect.value = activeCategory;
  document.querySelectorAll("#filter-chips .chip").forEach(button => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function initializeSiteSearch() {
  if (!searchInput) return;
  searchInput.placeholder = productGrid ? "Search products" : "Search products and press Enter";

  searchInput.addEventListener("input", () => {
    if (!productGrid) return;
    renderProducts(getFilteredProducts());
    updateProductUrl();
  });

  searchInput.addEventListener("keydown", event => {
    if (event.key !== "Enter" || productGrid) return;
    event.preventDefault();
    const query = searchInput.value.trim();
    window.location.assign(`products.html${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  });
}

function initializeProductsPage() {
  const params = new URLSearchParams(window.location.search);
  if (searchInput) searchInput.value = params.get("q") || "";
  setActiveCategory(params.get("category") || "all");

  const chips = document.querySelectorAll("#filter-chips .chip");
  chips.forEach(button => {
    button.addEventListener("click", () => {
      setActiveCategory(button.dataset.category);
      renderProducts(getFilteredProducts());
      updateProductUrl();
    });
  });

  const categorySelect = document.querySelector("#category-select");
  if (categorySelect) {
    categorySelect.addEventListener("change", event => {
      setActiveCategory(event.target.value);
      renderProducts(getFilteredProducts());
      updateProductUrl();
    });
  }

  renderProducts(getFilteredProducts());
}

function initializeCheckoutPage() {
  if (!checkoutForm) return;

  renderCart();

  const togglePaymentFields = () => {
    const isMobileMoney = paymentMethod?.value === "mobile-money";
    if (mobileMoneyFields) {
      mobileMoneyFields.style.display = isMobileMoney ? "block" : "none";
    }
    const nonMobileButton = document.querySelector("#non-mobile-money-button");
    if (nonMobileButton) {
      nonMobileButton.style.display = isMobileMoney ? "none" : "block";
    }
  };

  paymentMethod?.addEventListener("change", togglePaymentFields);
  togglePaymentFields();

  let mobileMoneySession = null;

  const initiatePaymentBtn = document.querySelector("#initiate-payment-btn");
  const verifyPaymentBtn = document.querySelector("#verify-payment-btn");
  const paymentConfirmationStep = document.querySelector("#payment-confirmation-step");

  if (initiatePaymentBtn) {
    initiatePaymentBtn.addEventListener("click", async event => {
      event.preventDefault();
      const formData = new FormData(checkoutForm);
      const mobileNumber = formData.get("mobileNumber")?.toString().trim();
      const network = formData.get("network");
      const total = getCartTotal();

      if (!mobileNumber) {
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner error";
          checkoutStatus.textContent = "Please enter your Mobile Money number.";
        }
        return;
      }

      try {
        const response = await fetch('/api/mobile-money/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mobileNumber, amount: total, network })
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to initiate payment');
        }

        mobileMoneySession = result.sessionId;
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner";
          checkoutStatus.textContent = `✅ Your reference code is: ${result.referenceCode}. Enter it below to complete payment.`;
        }
        if (paymentConfirmationStep) {
          paymentConfirmationStep.style.display = "block";
          const refInput = document.querySelector("input[name='reference']");
          if (refInput) {
            refInput.placeholder = result.referenceCode;
            refInput.focus();
          }
        }
      } catch (error) {
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner error";
          checkoutStatus.textContent = error.message || 'Could not initiate payment.';
        }
      }
    });
  }

  if (verifyPaymentBtn) {
    verifyPaymentBtn.addEventListener("click", async event => {
      event.preventDefault();
      if (!mobileMoneySession) {
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner error";
          checkoutStatus.textContent = "Payment session not found. Try sending the prompt again.";
        }
        return;
      }

      const formData = new FormData(checkoutForm);
      const referenceCode = formData.get("reference")?.toString().trim();

      if (!referenceCode) {
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner error";
          checkoutStatus.textContent = "Please enter the confirmation code.";
        }
        return;
      }

      try {
        const verifyResponse = await fetch('/api/mobile-money/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: mobileMoneySession, referenceCode })
        });
        const verifyResult = await verifyResponse.json();

        if (!verifyResponse.ok || !verifyResult.success) {
          throw new Error(verifyResult.message || 'Invalid confirmation code');
        }

        const items = getCartItems();
        if (!items.length) {
          throw new Error('Cart is empty.');
        }

        const order = {
          customer: Object.fromEntries(formData.entries()),
          items,
          total: getCartTotal(),
          payment: 'mobile-money',
          paymentDetails: {
            network: formData.get("network"),
            mobileNumber: formData.get("mobileNumber"),
            reference: referenceCode,
            transactionId: verifyResult.transactionId
          },
          createdAt: new Date().toISOString()
        };

        const checkoutResponse = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order)
        });
        const checkoutResult = await checkoutResponse.json();

        if (!checkoutResponse.ok || !checkoutResult.success) {
          throw new Error(checkoutResult.message || 'Checkout failed');
        }

        const orders = JSON.parse(localStorage.getItem("electrical-mall-orders") || "[]");
        orders.unshift({ ...order, id: checkoutResult.orderId, status: 'confirmed' });
        localStorage.setItem("electrical-mall-orders", JSON.stringify(orders));

        // Store order details for success page
        const successOrderData = {
          orderId: checkoutResult.orderId,
          items: items,
          total: getCartTotal(),
          paymentMethod: 'Mobile Money',
          date: new Date().toISOString()
        };
        localStorage.setItem("electrical-mall-last-order", JSON.stringify(successOrderData));

        cart.clear();
        saveCart();
        renderCart();
        checkoutForm.reset();
        mobileMoneySession = null;
        if (paymentConfirmationStep) {
          paymentConfirmationStep.style.display = "none";
        }
        
        // Redirect to payment success page
        window.location.href = 'payment-success.html';
      } catch (error) {
        if (checkoutStatus) {
          checkoutStatus.className = "status-banner error";
          checkoutStatus.textContent = error.message || 'Payment verification failed.';
        }
      }
    });
  }

  checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();
    const payment = paymentMethod?.value || "cash";

    if (payment === "mobile-money") {
      return;
    }

    const items = getCartItems();

    if (!items.length) {
      if (checkoutStatus) {
        checkoutStatus.className = "status-banner error";
        checkoutStatus.textContent = "Your cart is empty. Add products before checkout.";
      }
      return;
    }

    const formData = new FormData(checkoutForm);
    const order = {
      customer: Object.fromEntries(formData.entries()),
      items,
      total: getCartTotal(),
      payment,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Checkout failed');
      }

      const orders = JSON.parse(localStorage.getItem("electrical-mall-orders") || "[]");
      orders.unshift({ ...order, id: result.orderId, status: 'confirmed' });
      localStorage.setItem("electrical-mall-orders", JSON.stringify(orders));

      // Store order details for success page
      const successOrderData = {
        orderId: result.orderId,
        items: items,
        total: getCartTotal(),
        paymentMethod: payment === 'cash' ? 'Cash on Pickup' : 'Paystack',
        date: new Date().toISOString()
      };
      localStorage.setItem("electrical-mall-last-order", JSON.stringify(successOrderData));

      cart.clear();
      saveCart();
      renderCart();
      checkoutForm.reset();
      
      // Redirect to payment success page
      window.location.href = 'payment-success.html';
    } catch (error) {
      if (checkoutStatus) {
        checkoutStatus.className = "status-banner error";
        checkoutStatus.textContent = error.message || 'Checkout could not be completed.';
      }
    }
  });
}

function initializePaymentSuccessPage() {
  const orderItemsContainer = document.getElementById("success-order-items");
  const orderTotalElement = document.getElementById("success-order-total");
  const orderIdElement = document.getElementById("order-id");
  const orderDateElement = document.getElementById("order-date");
  const paymentMethodElement = document.getElementById("payment-method");

  if (!orderItemsContainer) return;

  try {
    const orderData = JSON.parse(localStorage.getItem("electrical-mall-last-order") || "null");
    
    if (!orderData) {
      orderItemsContainer.innerHTML = '<p class="empty-state">No order details found.</p>';
      return;
    }

    // Display order items
    if (orderData.items && orderData.items.length > 0) {
      orderItemsContainer.innerHTML = orderData.items.map(item => `
        <div class="order-item">
          <span>${item.name}</span>
          <span>${item.quantity} x ${money.format(item.price)}</span>
        </div>
      `).join("");
    } else {
      orderItemsContainer.innerHTML = '<p class="empty-state">No items in this order.</p>';
    }

    // Display order total
    if (orderTotalElement) {
      orderTotalElement.textContent = money.format(orderData.total || 0);
    }

    // Display order details
    if (orderIdElement) {
      orderIdElement.textContent = orderData.orderId || '-';
    }

    if (orderDateElement) {
      const date = new Date(orderData.date);
      orderDateElement.textContent = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    }

    if (paymentMethodElement) {
      paymentMethodElement.textContent = orderData.paymentMethod || '-';
    }

    // Clear the stored order data after displaying
    localStorage.removeItem("electrical-mall-last-order");
  } catch (error) {
    console.error("Error loading order details:", error);
    orderItemsContainer.innerHTML = '<p class="empty-state">Error loading order details.</p>';
  }
}

function initializePaystackCheckout() {
  if (!checkoutForm) return;

  const paymentButton = document.querySelector("#paystack-pay-button");
  const paymentContainer = document.querySelector("#paystack-payment");
  const cashButton = document.querySelector("#non-mobile-money-button");

  const setStatus = (message, isError = false) => {
    if (!checkoutStatus) return;
    checkoutStatus.className = isError ? "status-banner error" : "status-banner";
    checkoutStatus.textContent = message;
  };

  const readPaymentResponse = async response => {
    const responseText = await response.text();
    try {
      return JSON.parse(responseText);
    } catch {
      throw new Error("The payment server is unavailable. Run 'npm start' and open http://localhost:3000/checkout.html instead of using a static preview server.");
    }
  };

  const togglePaymentMethod = () => {
    const isPaystack = paymentMethod?.value === "paystack";
    if (paymentContainer) paymentContainer.style.display = isPaystack ? "block" : "none";
    if (cashButton) cashButton.style.display = isPaystack ? "none" : "block";
  };

  paymentMethod?.addEventListener("change", togglePaymentMethod);
  togglePaymentMethod();

  const verifyReturnedPayment = async () => {
    const reference = new URLSearchParams(window.location.search).get("reference");
    if (!reference) return;

    setStatus("Verifying your Paystack payment…");
    try {
      const response = await fetch("/api/paystack/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference })
      });
      const result = await readPaymentResponse(response);
      if (!response.ok || !result.success) throw new Error(result.message || "Payment could not be verified.");

      cart.clear();
      saveCart();
      renderCart();
      checkoutForm.reset();
      window.history.replaceState({}, document.title, "checkout.html");
      setStatus(`Payment confirmed. Order ${result.orderId} has been placed.`);
    } catch (error) {
      setStatus(error.message || "Payment could not be verified.", true);
    }
  };

  paymentButton?.addEventListener("click", async () => {
    if (!checkoutForm.reportValidity()) return;
    const items = getCartItems();
    if (!items.length) return setStatus("Your cart is empty. Add products before checkout.", true);

    paymentButton.disabled = true;
    setStatus("Connecting you to Paystack…");
    try {
      const formData = new FormData(checkoutForm);
      const response = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: Object.fromEntries(formData.entries()), items })
      });
      const result = await readPaymentResponse(response);
      if (!response.ok || !result.success || !result.authorizationUrl) {
        throw new Error(result.message || "Could not start Paystack checkout.");
      }
      window.location.assign(result.authorizationUrl);
    } catch (error) {
      paymentButton.disabled = false;
      setStatus(error.message || "Could not start Paystack checkout.", true);
    }
  });

  checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (paymentMethod?.value === "paystack") return;
    if (!checkoutForm.reportValidity()) return;
    const items = getCartItems();
    if (!items.length) return setStatus("Your cart is empty. Add products before checkout.", true);

    try {
      const formData = new FormData(checkoutForm);
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: Object.fromEntries(formData.entries()), items, total: getCartTotal(), payment: "cash" })
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Checkout failed.");
      cart.clear();
      saveCart();
      renderCart();
      checkoutForm.reset();
      setStatus(`Order ${result.orderId} placed successfully. We will contact you for pickup.`);
    } catch (error) {
      setStatus(error.message || "Checkout could not be completed.", true);
    }
  });

  verifyReturnedPayment();
}

function initializeOrdersPage() {
  const ordersContainer = document.querySelector("#orders-container");
  if (!ordersContainer) return;

  // Try to get orders from localStorage first (client-side orders)
  let orders = JSON.parse(localStorage.getItem("electrical-mall-orders") || "[]");

  // If no local orders, try to fetch from server
  if (orders.length === 0) {
    fetch('/api/orders')
      .then(response => response.json())
      .then(data => {
        if (data.orders && data.orders.length > 0) {
          orders = data.orders;
          renderOrders(orders);
        } else {
          ordersContainer.innerHTML = '<div class="empty-state">No orders found. Start shopping to see your order history here.</div>';
        }
      })
      .catch(error => {
        console.error('Failed to fetch orders:', error);
        ordersContainer.innerHTML = '<div class="empty-state">Unable to load orders. Please try again later.</div>';
      });
  } else {
    renderOrders(orders);
  }

  // Clear orders functionality
  const clearOrdersBtn = document.getElementById("clear-orders-btn");
  if (clearOrdersBtn) {
    clearOrdersBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear your entire order history? This action cannot be undone.")) {
        localStorage.removeItem("electrical-mall-orders");
        orders = [];
        renderOrders(orders);
      }
    });
  }

  function renderOrders(ordersToRender) {
    if (ordersToRender.length === 0) {
      ordersContainer.innerHTML = '<div class="empty-state">No orders found. Start shopping to see your order history here.</div>';
      return;
    }

    ordersContainer.innerHTML = ordersToRender.map(order => {
      const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      
      const statusClass = order.status === 'confirmed' ? 'status-confirmed' : 
                         order.status === 'pending_payment' ? 'status-pending' : 'status-other';
      
      const statusLabel = order.status === 'confirmed' ? 'Confirmed' : 
                         order.status === 'pending_payment' ? 'Pending Payment' : order.status;

      const itemsList = order.items.map(item => 
        `<div class="order-item">
          <span class="item-name">${item.name}</span>
          <span class="item-quantity">x${item.quantity}</span>
          <span class="item-price">${money.format(item.price)}</span>
        </div>`
      ).join('');

      return `
        <article class="order-card">
          <div class="order-header">
            <div>
              <span class="order-id">${order.id}</span>
              <span class="order-date">${orderDate}</span>
            </div>
            <span class="order-status ${statusClass}">${statusLabel}</span>
          </div>
          <div class="order-items">
            ${itemsList}
          </div>
          <div class="order-footer">
            <div class="order-payment">
              <span class="payment-method">${order.payment === 'mobile-money' ? 'Mobile Money' : 'Cash on Pickup'}</span>
              ${order.paymentDetails && order.paymentDetails.mobileNumber ? 
                `<span class="payment-details">${order.paymentDetails.network} - ${order.paymentDetails.mobileNumber}</span>` : ''}
            </div>
            <div class="order-total">
              <span>Total</span>
              <strong>${money.format(order.total)}</strong>
            </div>
          </div>
        </article>
      `;
    }).join('');

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

function initializeContactForm() {
  const contactForm = document.querySelector("#contact-form");
  const contactStatus = document.querySelector("#contact-status");
  if (!contactForm || !contactStatus) return;

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    contactStatus.textContent = "Thank you. Your enquiry has been recorded for this demonstration.";
    contactForm.reset();
  });
}

function initializePage() {
  initializeTheme();
  renderCart();
  initializeSiteSearch();

  if (productGrid) {
    initializeProductsPage();
  }

  initializePaystackCheckout();
  initializeOrdersPage();
  initializeContactForm();
  initializePaymentSuccessPage();
  initializeLoginForm();
  initializeRegisterForm();
  updateUserInterface();
  protectCheckoutPage();
  protectOrdersPage();

  const cartOpenButton = document.querySelector("#cart-open");
  const cartCloseButton = document.querySelector("#cart-close");
  if (cartOpenButton) cartOpenButton.addEventListener("click", openCart);
  if (cartCloseButton) cartCloseButton.addEventListener("click", closeCart);

  if (overlay) {
    overlay.addEventListener("click", closeCart);
  }

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => removeFromCart(button.dataset.remove));
  });

  const clearCartButton = document.querySelector("#clear-cart");
  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      cart.clear();
      saveCart();
      renderCart();
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
    }
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePage, { once: true });
} else {
  initializePage();
}
