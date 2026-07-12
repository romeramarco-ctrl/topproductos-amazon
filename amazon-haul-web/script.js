const products = [
  {
    name: 'Anker 45W USB-C Charger',
    price: 29.99,
    rating: '★ 4.8 • 1,872 reviews',
    badge: 'Best seller',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    description: 'Fast charging for phones, tablets and laptops.',
    link: 'https://www.amazon.com/s?k=Anker+45W+USB-C+Charger'
  },
  {
    name: 'Echo Dot Smart Speaker',
    price: 49.99,
    rating: '★ 4.7 • 98,600 reviews',
    badge: 'Hot deal',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=800&q=80',
    description: 'Alexa voice assistant with crisp sound and smart controls.',
    link: 'https://www.amazon.com/s?k=Echo+Dot+smart+speaker'
  },
  {
    name: 'Bamboo Cutting Board Set',
    price: 24.50,
    rating: '★ 4.9 • 4,320 reviews',
    badge: 'Editors pick',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
    description: 'A beautiful kitchen essential for daily meal prep.',
    link: 'https://www.amazon.com/s?k=bamboo+cutting+board+set'
  },
  {
    name: 'Memory Foam Pillow',
    price: 39.90,
    rating: '★ 4.6 • 12,100 reviews',
    badge: 'Top rated',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Supports your neck and improves sleep comfort.',
    link: 'https://www.amazon.com/s?k=memory+foam+pillow'
  },
  {
    name: 'Hydro Flask Bottle',
    price: 34.95,
    rating: '★ 4.8 • 22,300 reviews',
    badge: 'Trending',
    category: 'wellness',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Insulated bottle for workouts, travel and daily hydration.',
    link: 'https://www.amazon.com/s?k=Hydro+Flask+bottle'
  },
  {
    name: 'USB-C to HDMI Cable',
    price: 19.99,
    rating: '★ 4.7 • 7,450 reviews',
    badge: 'New',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    description: 'Connect your laptop or phone to any HDMI display.',
    link: 'https://www.amazon.com/s?k=USB-C+to+HDMI+cable'
  }
];

const searchInput = document.getElementById('search');
const searchBtn = document.getElementById('search-btn');
const productGrid = document.getElementById('products');
const categoryButtons = document.querySelectorAll('.cat-btn');

let activeCategory = 'all';

function renderProducts(filter = '') {
  const query = filter.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.length
    ? visibleProducts.map((product) => `
        <article class="product-card">
          <a href="${product.link}" target="_blank" rel="noopener noreferrer">
            <img class="product-image" src="${product.image}" alt="${product.name}" />
          </a>
          <span class="product-badge">${product.badge}</span>
          <h3>${product.name}</h3>
          <p class="product-meta">${product.description}</p>
          <div class="price">$${product.price.toFixed(2)}</div>
          <div class="prime">Prime delivery</div>
          <div class="product-actions">
            <a class="buy-btn" href="${product.link}" target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
          </div>
        </article>
      `).join('')
    : '<p class="empty-state">No products match your search.</p>';
}

renderProducts();

searchBtn.addEventListener('click', () => {
  renderProducts(searchInput.value);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    renderProducts(searchInput.value);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
});

searchInput.addEventListener('input', (event) => {
  renderProducts(event.target.value);
});

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    categoryButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    renderProducts(searchInput.value);
  });
});
