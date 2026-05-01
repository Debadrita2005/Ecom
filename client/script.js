const API = "http://localhost:5000";

let cart = [];
let allProducts = [];

// Load products
async function loadProducts() {
  const res = await fetch(`${API}/products`);
  allProducts = await res.json();
  displayProducts(allProducts);
}

// Display products
function displayProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
  <img src="${p.image}" alt="${p.name}" />
  <h3>${p.name}</h3>
  <p class="price">₹${p.price}</p>
  <p>⭐⭐⭐⭐☆</p>
  <button class="add-btn" onclick="addToCart(${p.id}, '${p.category}')">
    Add to Cart
  </button>
`;

    container.appendChild(div);
  });
}

// Search
function searchProducts() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}

// Filter
function filterCategory(category) {
  if (category === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Add to cart
function addToCart(id, category) {
  const product = allProducts.find(p => p.id === id);
  cart.push(product);

  document.getElementById("cart-count").innerText = cart.length;
  renderCart();
  loadRecommendations(category);
}

// Cart
function renderCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartList.appendChild(li);
  });
}

// Remove
function removeFromCart(index) {
  cart.splice(index, 1);
  document.getElementById("cart-count").innerText = cart.length;
  renderCart();
}

// Recommendations
async function loadRecommendations(category) {
  const res = await fetch(`${API}/recommend/${category}`);
  const data = await res.json();

  const container = document.getElementById("recommendations");
  container.innerHTML = "";

  data.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="https://via.placeholder.com/150" />
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
    `;

    container.appendChild(div);
  });
}

loadProducts();