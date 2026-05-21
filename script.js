const API_URL = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("productsContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

let allProducts = [];
let cart = [];

// Fetch Products
async function fetchProducts() {
  try {
    message.innerText = "Loading...";

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();

    allProducts = data;

    displayProducts(allProducts);

    message.innerText = "";

  } catch (error) {
    message.innerText = "Error Fetching Data";
    console.log(error);
  }
}

// Display Products
function displayProducts(products) {

  productsContainer.innerHTML = "";

  products.forEach((product) => {

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">

      <h3>${product.title.slice(0, 20)}...</h3>

      <p>${product.description.slice(0, 50)}...</p>

      <div class="price">$${product.price}</div>

      <div class="btn-group">
        <button class="add-btn" onclick="addToCart(${product.id})">
          Add To Cart
        </button>

        <button class="remove-btn" onclick="removeFromCart(${product.id})">
          Remove
        </button>
      </div>
    `;

    productsContainer.appendChild(card);
  });
}

// Search Feature
searchInput.addEventListener("input", () => {

  const searchValue = searchInput.value.toLowerCase();

  const filteredProducts = allProducts.filter((product) =>
    product.title.toLowerCase().includes(searchValue)
  );

  displayProducts(filteredProducts);
});

// Category Filter
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const category = button.dataset.category;

    if (category === "all") {
      displayProducts(allProducts);
    } else {

      const filteredCategory = allProducts.filter(
        (product) => product.category === category
      );

      displayProducts(filteredCategory);
    }
  });
});

// Add To Cart
function addToCart(id) {

  const product = allProducts.find((item) => item.id === id);

  cart.push(product);

  updateCart();
}

// Remove From Cart
function removeFromCart(id) {

  const index = cart.findIndex((item) => item.id === id);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  updateCart();
}

// Update Cart
function updateCart() {

  cartCount.innerText = cart.length;

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {

    total += item.price;

    const div = document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `
      <span>${item.title.slice(0, 20)}...</span>
      <span>$${item.price}</span>
    `;

    cartItems.appendChild(div);
  });

  totalPrice.innerText = `Total = $${total.toFixed(2)}`;
}

// Initial Fetch
fetchProducts();