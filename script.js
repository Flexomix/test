let cart = JSON.parse(localStorage.getItem('cart')) || [];

async function loadProducts() {
  const res = await fetch('products.json');
  const products = await res.json();
  renderProducts(products);
  setupFilters(products);
}

function renderProducts(products) {
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${p.price} ₽</p>
      <button onclick="addToCart(${p.id})">В корзину</button>
    `;
    list.appendChild(div);
  });
}

function addToCart(id) {
  cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
}

function setupFilters(products) {
  const search = document.getElementById('search');
  const category = document.getElementById('category');

  function filter() {
    const term = search.value.toLowerCase();
    const cat = category.value;
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(term) &&
      (cat === '' || p.category === cat)
    );
    renderProducts(filtered);
  }

  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
}

loadProducts();
updateCartCount();