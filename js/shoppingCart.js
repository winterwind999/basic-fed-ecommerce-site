// @ts-check

/** @namespace ShoppingCart */
const ShoppingCart = {};

/**
 * @typedef {object} Product
 * @property {number} id
 * @property {string} name
 * @property {number} price
 * @property {string} icon
 */

/**
 * @typedef {object} Cart
 * @property {number} id
 * @property {string} name
 * @property {number} price
 * @property {string} icon
 * @property {number} quantity
 */

/** @type {Cart[]} */
let cart = [];

/** @type {Product[]} */
const products = [
  {
    id: 1,
    name: "Cotton T-Shirt Plain Basic Tee Unisex",
    price: 89,
    icon: "👕",
  },
  {
    id: 2,
    name: "Phone Case Transparent Shockproof Cover",
    price: 49,
    icon: "📱",
  },
  {
    id: 3,
    name: "Lipstick Matte Long Lasting Waterproof",
    price: 129,
    icon: "💄",
  },
  {
    id: 4,
    name: "Running Shoes Comfortable Sports Sneakers",
    price: 399,
    icon: "👟",
  },
  {
    id: 5,
    name: "Wireless Earbuds Bluetooth 5.0 Earphones",
    price: 299,
    icon: "🎧",
  },
  {
    id: 6,
    name: "Smart Watch Fitness Tracker Heart Rate",
    price: 599,
    icon: "⌚",
  },
  {
    id: 7,
    name: "Instant Noodles Pack of 10 Assorted Flavors",
    price: 199,
    icon: "🍜",
  },
  {
    id: 8,
    name: "Shampoo Anti-Dandruff Hair Care 500ml",
    price: 149,
    icon: "🧴",
  },
  {
    id: 9,
    name: "Backpack Large Capacity School Bag Travel",
    price: 349,
    icon: "🎒",
  },
  {
    id: 10,
    name: "Sunglasses UV Protection Polarized Lens",
    price: 199,
    icon: "🕶️",
  },
  {
    id: 11,
    name: "Stuffed Toy Plush Bear Soft Huggable Gift",
    price: 249,
    icon: "🧸",
  },
  {
    id: 12,
    name: "Notebook Set A5 Ruled Pages Pack of 5",
    price: 99,
    icon: "📚",
  },
  {
    id: 13,
    name: "LED Flashlight Rechargeable High Power",
    price: 299,
    icon: "🔦",
  },
  {
    id: 14,
    name: "Tea Set Ceramic Teapot with 4 Cups",
    price: 449,
    icon: "🍵",
  },
  {
    id: 15,
    name: "Mop with Bucket Spin Dry Cleaning Set",
    price: 399,
    icon: "🧹",
  },
  {
    id: 16,
    name: "Art Supplies Set Paint Brushes Canvas",
    price: 599,
    icon: "🎨",
  },
  {
    id: 17,
    name: "Extension Cord 3 Outlets 2 USB Ports",
    price: 249,
    icon: "🔌",
  },
  {
    id: 18,
    name: "Hand Sanitizer 500ml Antibacterial Gel",
    price: 89,
    icon: "🧴",
  },
];

/**
 * @memberof Cart
 * @description Add to Cart
 * @param {number} productId
 */
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return;
  }

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
    alert(`${existingItem.name} (${existingItem.quantity}) added to cart`);
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
    alert(`${product.name} (1) added to cart`);
  }

  updateCart();
}

/**
 * @memberof Cart
 * @description Update Cart Badge */
function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.querySelector(".cart-badge");
  if (badge) {
    badge.textContent = `${totalItems}`;
  }
}

/** @description Update Cart UI */
function updateCart() {
  updateCartBadge();
  renderCartItems();
  updateCartTotals();
}

/** @description Render Cart Items */
function renderCartItems() {
  const container = document.getElementById("cartItemsContainer");
  const itemCount = document.getElementById("cartItemCount");

  if (!container || !itemCount) {
    return;
  }

  itemCount.textContent = `${cart.length}`;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <div class="cart-empty-text">Your cart is empty</div>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-image">${item.icon}</div>
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">₱${item.price}</div>
            <div class="cart-item-controls">
              <div class="quantity-control">
                <button class="quantity-btn decrease-qty" data-id="${item.id}" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn increase-qty" data-id="${item.id}">+</button>
              </div>
              <button class="remove-item" data-id="${item.id}">🗑️</button>
            </div>
          </div>
        </div>
      `,
    )
    .join("");

  // Add event listeners
  container.querySelectorAll(".increase-qty").forEach((btn) => {
    const htmlBtn = /** @type {HTMLButtonElement} */ (btn);
    htmlBtn.addEventListener("click", () => {
      if (htmlBtn.dataset.id) {
        increaseQuantity(Number.parseInt(htmlBtn.dataset.id));
      }
    });
  });

  container.querySelectorAll(".decrease-qty").forEach((btn) => {
    const htmlBtn = /** @type {HTMLButtonElement} */ (btn);
    htmlBtn.addEventListener("click", () => {
      if (htmlBtn.dataset.id) {
        decreaseQuantity(Number.parseInt(htmlBtn.dataset.id));
      }
    });
  });

  container.querySelectorAll(".remove-item").forEach((btn) => {
    const htmlBtn = /** @type {HTMLButtonElement} */ (btn);
    htmlBtn.addEventListener("click", () => {
      if (htmlBtn.dataset.id) {
        removeItem(Number.parseInt(htmlBtn.dataset.id));
      }
    });
  });
}

/**
 * @description Increase Quantity
 * @param {number} productId
 */
function increaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity++;
    updateCart();
  }
}

/**
 * @description Decrease Quantity
 * @param {number} productId
 */
function decreaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);
  if (item && item.quantity > 1) {
    item.quantity--;
    updateCart();
  }
}

/**
 * @description Remove Item
 * @param {number} productId
 */
function removeItem(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

/** @description Update Cart Totals */
function updateCartTotals() {
  const totalItemsHTML = document.getElementById("totalItems");
  const vatAmountHTML = document.getElementById("vatAmount");
  const shippingAmountHTML = document.getElementById("shippingAmount");
  const subtotalAmountHTML = document.getElementById("subtotalAmount");
  const totalAmountHTML = document.getElementById("totalAmount");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (
    !totalItemsHTML ||
    !vatAmountHTML ||
    !shippingAmountHTML ||
    !subtotalAmountHTML ||
    !totalAmountHTML ||
    !(checkoutBtn instanceof HTMLButtonElement)
  ) {
    return;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const vatAmount = subtotal * 0.05;
  const shippingAmount = subtotal * 0.1;
  const total = subtotal - vatAmount - shippingAmount;

  totalItemsHTML.textContent = `${totalItems}`;
  vatAmountHTML.textContent = vatAmount.toFixed(2);
  shippingAmountHTML.textContent = shippingAmount.toFixed(2);
  subtotalAmountHTML.textContent = subtotal.toFixed(2);
  totalAmountHTML.textContent = total.toFixed(2);

  checkoutBtn.disabled = cart.length === 0;
}

/** @description Open Cart Sidebar */
function openCart() {
  document.getElementById("cartSidebar")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("active");
  document.body.style.overflow = "hidden";
}

/** @description Close Cart Sidebar */
function closeCart() {
  document.getElementById("cartSidebar")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("active");
  document.body.style.overflow = "auto";
}

/**
 * @description Register the product ids to the add to cart buttons
 * and add all of the event listeners
 */
document.addEventListener("DOMContentLoaded", () => {
  // Register the product ids to the add to cart buttons

  const productCards = document.querySelectorAll(".product-add-to-cart");
  productCards.forEach((card, index) => {
    const htmlCard = /** @type {HTMLElement} */ (card);
    if (index < products.length) {
      htmlCard.dataset.productId = products[index].id.toString();
    }
  });

  // Cart icon click
  document.querySelector(".cart-icon")?.addEventListener("click", openCart);

  // Close cart button
  document.getElementById("closeCart")?.addEventListener("click", closeCart);

  // Overlay click
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);

  // Product add to cart clicks
  document.querySelectorAll(".product-add-to-cart").forEach((card) => {
    const htmlCard = /** @type {HTMLElement} */ (card);
    htmlCard.addEventListener("click", () => {
      if (htmlCard.dataset.productId) {
        const productId = Number.parseInt(htmlCard.dataset.productId);
        if (productId) {
          addToCart(productId);
        }
      }
    });
  });

  // Checkout button
  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    if (cart.length > 0) {
      alert(
        "Proceeding to checkout!\n\nTotal: ₱" +
          document.getElementById("totalAmount")?.textContent,
      );
    }
  });
});
