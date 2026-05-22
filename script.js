const products = [
  ["Purifying Oat Cleanser", "Cleansers", 2299, "Gentle creamy cleanser for calm, soft skin.", "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=80"],
  ["Rosewater Gel Wash", "Cleansers", 2599, "A fresh gel wash with rosewater and aloe.", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"],
  ["Milky Coconut Balm", "Cleansers", 2899, "Melts makeup and sunscreen without tightness.", "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80"],
  ["Velvet Cloud Moisturizer", "Moisturizers", 4299, "Cloud-soft hydration with ceramides.", "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80"],
  ["Deep Hydration Cream", "Moisturizers", 3999, "Rich comfort cream for a dewy finish.", "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=80"],
  ["Peptide Rich Butter", "Moisturizers", 4899, "Firming night cream with peptide care.", "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=700&q=80"],
  ["Vitamin C Glow Drops", "Serums", 4599, "Brightening serum for daily radiance.", "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80"],
  ["Hyaluronic Acid Plump", "Serums", 3499, "Hydrating serum for juicy, bouncy skin.", "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=80"],
  ["Retinol Night Renewal", "Serums", 4999, "Smooth texture and support evening renewal.", "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=700&q=80"],
  ["Dew Shield SPF 50", "Sunscreens", 2799, "Invisible daily sunscreen with soft glow.", "https://images.unsplash.com/photo-1629198735660-e39ea93f5c18?auto=format&fit=crop&w=700&q=80"],
  ["Rose Clay Mask", "Face Masks", 2399, "A gentle clay ritual for clear-looking skin.", "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=700&q=80"],
  ["Honey Sleep Mask", "Face Masks", 3199, "Overnight glow mask for soft mornings.", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80"]
].map((p, i) => ({
  id: i + 1,
  name: p[0],
  category: p[1],
  price: p[2],
  desc: p[3],
  img: p[4]
}));

const categories = ["Cleansers", "Moisturizers", "Serums", "Sunscreens", "Face Masks"];

let activeCat = "all";
let cartData = JSON.parse(localStorage.getItem("blushCart")) || [];

const categoryGrid = document.getElementById("categoryGrid");
const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceLabel = document.getElementById("priceLabel");

const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");

const cartPanel = document.getElementById("cart");
const cartCount = document.getElementById("cartCount");
const bagItems = document.getElementById("bagItems");
const cartItems = document.getElementById("cartItems");
const subtotal = document.getElementById("subtotal");
const shipping = document.getElementById("shipping");
const total = document.getElementById("total");

const productModal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalCat = document.getElementById("modalCat");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalAdd = document.getElementById("modalAdd");

const formatPrice = n => "₹" + n.toLocaleString("en-IN");

function renderCategories() {
  categoryGrid.innerHTML = categories.map(category => {
    const product = products.find(item => item.category === category);

    return `
      <article class="category-card" onclick="setCategory('${category}')">
        <img loading="lazy" src="${product.img}" alt="${category}">
        <h3>${category}</h3>
        <p>${category === "Serums" ? "Targeted rituals for radiance." : "Soft beauty for every day."}</p>
      </article>
    `;
  }).join("");
}

function renderProducts() {
  const searchText = searchInput.value.toLowerCase();
  const maxPrice = Number(priceRange.value);

  const filteredProducts = products.filter(product =>
    (activeCat === "all" || product.category === activeCat) &&
    product.price <= maxPrice &&
    product.name.toLowerCase().includes(searchText)
  );

  productCount.textContent = `${filteredProducts.length} products`;

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <span class="tag">${product.category}</span>
      <img loading="lazy" src="${product.img}" alt="${product.name}" onclick="openProduct(${product.id})">
      <p class="rating">★ 4.8 · 128 reviews</p>
      <h3>${product.name}</h3>
      <p class="price">${formatPrice(product.price)}</p>
      <button class="btn" onclick="addToCart(${product.id})">Add to bag</button>
    </article>
  `).join("");
}

function setCategory(category) {
  activeCat = category;

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  renderProducts();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
}

function openProduct(id) {
  const product = products.find(item => item.id === id);

  modalImg.src = product.img;
  modalImg.alt = product.name;
  modalCat.textContent = product.category;
  modalName.textContent = product.name;
  modalDesc.textContent = product.desc;
  modalPrice.textContent = formatPrice(product.price);

  modalAdd.onclick = () => addToCart(id);

  productModal.classList.add("show");
}

function closeProduct() {
  productModal.classList.remove("show");
}

function addToCart(id) {
  const existingItem = cartData.find(item => item.id === id);

  if (existingItem) {
    existingItem.qty++;
  } else {
    cartData.push({ id: id, qty: 1 });
  }

  saveCart();
  toggleCart(true);
}

function changeQty(id, amount) {
  const item = cartData.find(cartItem => cartItem.id === id);

  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cartData = cartData.filter(cartItem => cartItem.id !== id);
  }

  saveCart();
}

function saveCart() {
  localStorage.setItem("blushCart", JSON.stringify(cartData));
  renderCart();
}

function renderCart() {
  const cartCountValue = cartData.reduce((sum, item) => sum + item.qty, 0);

  cartCount.textContent = cartCountValue;
  bagItems.textContent = cartCountValue;

  if (cartData.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-item">
        <div></div>
        <div>
          <h3>Your bag is empty</h3>
          <p>Add a ritual to begin.</p>
        </div>
      </div>
    `;
  } else {
    cartItems.innerHTML = cartData.map(item => {
      const product = products.find(productItem => productItem.id === item.id);

      return `
        <div class="cart-item">
          <img src="${product.img}" alt="${product.name}">
          <div>
            <p class="eyebrow">${product.category}</p>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <div class="qty">
              <button onclick="changeQty(${item.id}, -1)">−</button>
              ${item.qty}
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotalAmount = cartData.reduce((sum, item) => {
    const product = products.find(productItem => productItem.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  const shippingCost = subtotalAmount > 2999 || subtotalAmount === 0 ? 0 : 99;

  subtotal.textContent = formatPrice(subtotalAmount);
  shipping.textContent = shippingCost === 0 ? "Free" : formatPrice(shippingCost);
  total.textContent = formatPrice(subtotalAmount + shippingCost);
}

function toggleCart(force) {
  if (force === true) {
    cartPanel.classList.add("show");
  } else if (force === false) {
    cartPanel.classList.remove("show");
  } else {
    cartPanel.classList.toggle("show");
  }
}

function checkout() {
  if (cartData.length === 0) {
    alert("Your bag is empty.");
    return;
  }

  alert("Thank you! Your mock checkout is complete.");

  cartData = [];
  saveCart();
  toggleCart(false);
}

menuBtn.onclick = () => {
  nav.classList.toggle("show");
};

cartBtn.onclick = () => {
  toggleCart();
};

searchBtn.onclick = () => {
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => searchInput.focus(), 400);
};

priceRange.oninput = () => {
  priceLabel.textContent = priceRange.value;
  renderProducts();
};

searchInput.oninput = () => {
  renderProducts();
};

document.querySelectorAll(".filter").forEach(button => {
  button.onclick = () => setCategory(button.dataset.category);
});

productModal.addEventListener("click", event => {
  if (event.target === productModal) {
    closeProduct();
  }
});

renderCategories();
renderProducts();
renderCart();