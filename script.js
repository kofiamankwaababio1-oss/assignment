// The page reads the product list from products.js.
const products = window.STORE_PRODUCTS;
const basket = readBasket();
let activeCategory = "All";
let searchTerm = "";

function readBasket() {
  try {
    return JSON.parse(localStorage.getItem("daily-basket-cart") || "{}");
  } catch (error) {
    return {};
  }
}

function money(amount) {
  return "GH₵ " + Number(amount).toFixed(2);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const replacements = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    };
    return replacements[character];
  });
}

// Each pair selects one square in images/product-sprite.png.
function productPhoto(product) {
  return '<img class="product-photo" src="' + escapeHTML(product.image) +
    '" alt="' + escapeHTML(product.name) + ' product picture">';
}

function getVisibleProducts() {
  return products.filter(function (product) {
    const categoryMatches = activeCategory === "All" || product.category === activeCategory;
    const searchableText = (product.name + " " + product.brand + " " + product.category).toLowerCase();
    return categoryMatches && searchableText.includes(searchTerm.toLowerCase());
  });
}

function showProducts() {
  const visible = getVisibleProducts();
  const grid = document.getElementById("productGrid");

  grid.innerHTML = visible.map(function (product) {
    return '<article class="product-card">' +
      '<div class="product-art">' + productPhoto(product) +
      '<span class="product-label">' + escapeHTML(product.note) + '</span></div>' +
      '<div class="product-info">' +
      '<div class="product-category">' + escapeHTML(product.category) + ' / ' +
      escapeHTML(product.brand) + '</div>' +
      '<h3 class="product-name">' + escapeHTML(product.name) + '</h3>' +
      '<div class="product-size">' + escapeHTML(product.size) + '</div>' +
      '<div class="product-buy"><span class="product-price">' + money(product.price) +
      ' <small>/ item</small></span>' +
      '<button class="add-button" type="button" data-add="' + escapeHTML(product.id) +
      '">Add</button></div></div></article>';
  }).join("");

  document.getElementById("emptyState").hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  document.getElementById("resultsText").textContent = visible.length
    ? visible.length + " everyday products to browse."
    : "No products match your search.";
}

function saveBasket() {
  localStorage.setItem("daily-basket-cart", JSON.stringify(basket));
  showBasketItems();
}

function addToBasket(productId) {
  basket[productId] = (basket[productId] || 0) + 1;
  saveBasket();
}

function changeQuantity(productId, amount) {
  basket[productId] = (basket[productId] || 0) + amount;
  if (basket[productId] <= 0) delete basket[productId];
  saveBasket();
}

function showBasketItems() {
  const count = Object.values(basket).reduce(function (sum, quantity) {
    return sum + quantity;
  }, 0);
  const cartItems = products.filter(function (product) {
    return basket[product.id] > 0;
  });
  const total = cartItems.reduce(function (sum, product) {
    return sum + product.price * basket[product.id];
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartLines").innerHTML = cartItems.map(function (product) {
    return '<div class="cart-line"><div class="cart-thumb">' + productPhoto(product) + '</div>' +
      '<div><div class="cart-line-name">' + escapeHTML(product.name) + '</div>' +
      '<div class="cart-line-price">' + money(product.price) + ' each</div>' +
      '<div class="qty-controls">' +
      '<button type="button" data-change="-1" data-id="' + product.id + '" aria-label="Remove one">−</button>' +
      '<span>' + basket[product.id] + '</span>' +
      '<button type="button" data-change="1" data-id="' + product.id + '" aria-label="Add one">+</button>' +
      '<button class="remove-line" type="button" data-remove="' + product.id + '">Remove</button>' +
      '</div></div><strong>' + money(product.price * basket[product.id]) + '</strong></div>';
  }).join("");

  const isEmpty = cartItems.length === 0;
  document.getElementById("cartEmpty").hidden = !isEmpty;
  document.getElementById("cartSummary").hidden = isEmpty;
  document.getElementById("cartTotal").textContent = money(total);
}

function openCart() {
  document.getElementById("cartDrawer").hidden = false;
  document.getElementById("cartScrim").hidden = false;
  document.body.classList.add("locked");
}
function closeCart() {
  document.getElementById("cartDrawer").hidden = true;
  document.getElementById("cartScrim").hidden = true;
  document.body.classList.remove("locked");
}
function openModal(id) {
  document.getElementById(id).hidden = false;
  document.body.classList.add("locked");
}
function closeModal(id) {
  document.getElementById(id).hidden = true;
  document.body.classList.remove("locked");
}

document.getElementById("productGrid").addEventListener("click", function (event) {
  const button = event.target.closest("[data-add]");
  if (button) addToBasket(button.dataset.add);
});

document.getElementById("cartLines").addEventListener("click", function (event) {
  const quantityButton = event.target.closest("[data-change]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    changeQuantity(quantityButton.dataset.id, Number(quantityButton.dataset.change));
  }
  if (removeButton) {
    delete basket[removeButton.dataset.remove];
    saveBasket();
  }
});

document.querySelectorAll("[data-category]").forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter-button").forEach(function (filter) {
      filter.classList.toggle("active", filter.dataset.category === activeCategory);
    });
    showProducts();
  });
});

document.querySelectorAll("[data-nav-category]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    activeCategory = link.dataset.navCategory;
    document.querySelectorAll(".filter-button").forEach(function (filter) {
      filter.classList.toggle("active", filter.dataset.category === activeCategory);
    });
    showProducts();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("searchForm").addEventListener("submit", function (event) {
  event.preventDefault();
});
document.getElementById("searchInput").addEventListener("input", function (event) {
  searchTerm = event.target.value.trim();
  showProducts();
});
document.getElementById("clearFilters").addEventListener("click", function () {
  activeCategory = "All";
  searchTerm = "";
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.classList.toggle("active", button.dataset.category === "All");
  });
  showProducts();
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("cartScrim").addEventListener("click", closeCart);
document.querySelectorAll("[data-close-cart]").forEach(function (button) {
  button.addEventListener("click", closeCart);
});

document.getElementById("ownerButton").addEventListener("click", function () {
  openModal("ownerModal");
});
document.querySelectorAll("[data-close-owner]").forEach(function (button) {
  button.addEventListener("click", function () { closeModal("ownerModal"); });
});

document.getElementById("checkoutButton").addEventListener("click", function () {
  closeCart();
  openModal("checkoutModal");
});
document.querySelectorAll("[data-close-checkout]").forEach(function (button) {
  button.addEventListener("click", function () { closeModal("checkoutModal"); });
});
document.getElementById("checkoutForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("formMessage").hidden = false;
  const method = document.getElementById("fulfilmentMethod").value;
  const name = document.getElementById("customerName").value.trim();
  const rawPhone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const messageText = method === "Pickup"
    ? "Hello " + name + "! Your Amazings Grace provision shop order is ready for pickup at the shop."
    : "Hello " + name + "! Your Amazings Grace provision shop order has arrived at " + address + ".";

  document.getElementById("formMessage").textContent = method === "Pickup"
    ? "Pickup preview: your basket is ready for collection."
    : "Delivery preview: your basket has arrived.";

  const digits = rawPhone.replace(/\D/g, "");
  const whatsappNumber = digits.startsWith("233")
    ? digits
    : digits.startsWith("0")
      ? "233" + digits.slice(1)
      : digits;
  const arrivalLink = document.getElementById("arrivalMessageLink");
  arrivalLink.hidden = !whatsappNumber;
  arrivalLink.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(messageText);
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeCart();
    closeModal("ownerModal");
    closeModal("checkoutModal");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const fulfilmentMethod = document.getElementById("fulfilmentMethod");
const addressLabel = document.getElementById("addressLabel");
const customerAddress = document.getElementById("customerAddress");

function updateCheckoutMethod() {
  const isPickup = fulfilmentMethod.value === "Pickup";
  addressLabel.textContent = isPickup ? "Pickup name or reference" : "Delivery area or address";
  customerAddress.placeholder = isPickup ? "Example: Akosua Mensah" : "For example, Adum";
}

fulfilmentMethod.addEventListener("change", updateCheckoutMethod);
showProducts();
showBasketItems();
