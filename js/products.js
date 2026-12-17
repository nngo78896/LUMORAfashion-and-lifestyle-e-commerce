import { CATEGORIES, COLOR_HEX, PRODUCTS, formatCurrency, getProductById } from './data.js';
import { addToCart, openCartDrawer } from './cart.js';
import { isInWishlist, toggleWishlist } from './wishlist.js';

export function createProductCardHTML(product) {
  const focus = product.focus || { pos: 'center', scale: 1, origin: 'center' };
  const inWish = isInWishlist(product.id);
  const tagText = product.isNew ? 'New' : product.isBestSeller ? 'Bestseller' : '';

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card-media">
        ${tagText ? `<span class="product-tag">${tagText}</span>` : ''}
        <button
          type="button"
          class="product-wishlist-btn ${inWish ? 'is-active' : ''}"
          data-wishlist-id="${product.id}"
          aria-pressed="${inWish ? 'true' : 'false'}"
          aria-label="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}"
        >
          <i data-lucide="heart"></i>
        </button>
        <a href="/product.html?id=${product.id}" aria-label="View ${product.name}">
          <div class="media-frame media-frame--4-3">
            <div class="media-zoom-wrap">
              <img
                src="${product.image}"
                alt="${product.name} in ${product.colors[0]}"
                referrerpolicy="no-referrer"
                style="--focus-pos:${focus.pos};--focus-scale:${focus.scale};--focus-origin:${focus.origin};"
                onerror="this.closest('.media-frame').classList.add('is-broken')"
              />
            </div>
            <div class="media-fallback">${product.name}</div>
          </div>
        </a>
        <button
          type="button"
          class="product-quick-add"
          data-quick-add="${product.id}"
        >
          Quick Add
        </button>
      </div>
      <div class="product-card-body">
        <span class="product-card-cat">${product.category}</span>
        <h3 class="product-card-title">
          <a href="/product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-card-price-row">
          <span class="product-price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}

export function initHomepage() {
  const catGrid = document.getElementById('category-grid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(
      (cat) => `
      <a href="/shop.html?category=${encodeURIComponent(cat.slug)}" class="category-card">
        <div class="media-frame media-frame--4-3" style="border:1px solid var(--border-color);">
          <div class="media-zoom-wrap">
            <img
              src="${cat.image}"
              alt="${cat.name} collection"
              referrerpolicy="no-referrer"
              style="--focus-pos:${cat.focus.pos};--focus-scale:${cat.focus.scale};--focus-origin:${cat.focus.origin};"
              onerror="this.closest('.media-frame').classList.add('is-broken')"
            />
          </div>
          <div class="media-fallback">${cat.name}</div>
        </div>
        <div class="category-info">
          <h3 class="category-title">${cat.name}</h3>
          <span class="category-cta">Shop Now <i data-lucide="arrow-right" style="width:14px;height:14px;"></i></span>
        </div>
      </a>
    `
    ).join('');
  }

  const bestGrid = document.getElementById('bestsellers-grid');
  if (bestGrid) {
    const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
    bestGrid.innerHTML = bestSellers.map(createProductCardHTML).join('');
  }

  const newGrid = document.getElementById('new-arrivals-grid');
  if (newGrid) {
    const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    newGrid.innerHTML = newArrivals.map(createProductCardHTML).join('');
  }

  if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();
}

export function initShopPage() {
  const gridEl = document.getElementById('shop-products-grid');
  if (!gridEl) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get('category') || 'All',
    search: params.get('search') || '',
    maxPrice: 150,
    sort: 'featured',
  };

  const searchInput = document.getElementById('shop-search-input');
  const priceSlider = document.getElementById('shop-price-range');
  const priceValEl = document.getElementById('shop-price-val');
  const sortSelect = document.getElementById('shop-sort-select');
  const countEl = document.getElementById('shop-product-count');
  const tabBtns = document.querySelectorAll('[data-filter-category]');

  if (searchInput) searchInput.value = state.search;
  if (priceSlider) priceSlider.value = String(state.maxPrice);
  if (priceValEl) priceValEl.textContent = formatCurrency(state.maxPrice);

  function syncCategoryTabs() {
    tabBtns.forEach((btn) => {
      const cat = btn.getAttribute('data-filter-category');
      btn.classList.toggle('is-active', cat === state.category);
    });
  }

  function renderCatalog() {
    const query = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat = state.category === 'All' || p.category === state.category;
      const matchesPrice = p.price <= state.maxPrice;
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return matchesCat && matchesPrice && matchesSearch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'newest') {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else if (state.sort === 'bestselling') {
      list = [...list].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.rating - a.rating);
    }

    if (countEl) {
      countEl.textContent = `${list.length} ${list.length === 1 ? 'Product' : 'Products'}`;
    }

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No matching pieces found</h3>
          <p>Try adjusting your category filter, price ceiling, or search term.</p>
          <button type="button" id="reset-shop-filters" class="btn btn--primary btn--sm">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-shop-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'All';
          state.search = '';
          state.maxPrice = 150;
          state.sort = 'featured';
          if (searchInput) searchInput.value = '';
          if (priceSlider) priceSlider.value = '150';
          if (priceValEl) priceValEl.textContent = '$150';
          if (sortSelect) sortSelect.value = 'featured';
          syncCategoryTabs();
          renderCatalog();
        });
      }
      return;
    }

    gridEl.innerHTML = list.map(createProductCardHTML).join('');
    if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-filter-category') || 'All';
      syncCategoryTabs();
      renderCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCatalog();
    });
  }

  if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      if (priceValEl) priceValEl.textContent = formatCurrency(state.maxPrice);
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });
  }

  syncCategoryTabs();
  renderCatalog();
}

export function initProductDetailPage(showToast) {
  const rootEl = document.getElementById('pdp-root');
  if (!rootEl) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const product = requestedId ? getProductById(requestedId) : PRODUCTS[0];

  if (!product) {
    rootEl.innerHTML = `
      <div class="empty-state">
        <h3>Product not found</h3>
        <p>The piece you are looking for may have sold out or moved.</p>
        <a href="/shop.html" class="btn btn--primary">Browse All Products</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} — LUMORA`;

  const breadcrumbName = document.getElementById('pdp-breadcrumb-name');
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  let activeSlideIdx = 0;
  let selectedColor = product.colors[0];
  let selectedSize = product.sizes[0];
  let quantity = 1;

  const slides = product.images && product.images.length
    ? product.images
    : [{ src: product.image, alt: product.name, label: 'Studio View', focus: product.focus }];

  function renderPDP() {
    const activeSlide = slides[activeSlideIdx];
    const inWish = isInWishlist(product.id);

    rootEl.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-stage" id="pdp-stage-trigger" role="button" tabindex="0" aria-label="Enlarge product image">
            <div class="media-frame media-frame--4-3">
              <img
                id="pdp-main-img"
                src="${activeSlide.src}"
                alt="${activeSlide.alt}"
                referrerpolicy="no-referrer"
                style="--focus-pos:${activeSlide.focus.pos};--focus-scale:${activeSlide.focus.scale};--focus-origin:${activeSlide.focus.origin};"
                onerror="this.closest('.media-frame').classList.add('is-broken')"
              />
              <div class="media-fallback">${product.name}</div>
            </div>
            <button type="button" class="pdp-zoom-trigger" id="pdp-zoom-btn" aria-label="Zoom image">
              <i data-lucide="zoom-in"></i>
            </button>
          </div>

          <div class="pdp-thumbs">
            ${slides
              .map(
                (slide, idx) => `
              <button
                type="button"
                class="pdp-thumb-btn ${idx === activeSlideIdx ? 'is-active' : ''}"
                data-pdp-slide="${idx}"
                aria-label="View ${slide.label}"
              >
                <div class="media-frame media-frame--4-3">
                  <img
                    src="${slide.src}"
                    alt="${slide.alt}"
                    referrerpolicy="no-referrer"
                    style="--focus-pos:${slide.focus.pos};--focus-scale:${slide.focus.scale};--focus-origin:${slide.focus.origin};"
                    onerror="this.closest('.media-frame').classList.add('is-broken')"
                  />
                  <div class="media-fallback">${slide.label}</div>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="pdp-purchase-module">
          <span class="pdp-category">${product.category}</span>
          <h1 class="pdp-title">${product.name}</h1>

          <div class="pdp-price-rating">
            <div class="pdp-price-wrap">
              <span class="pdp-price">${formatCurrency(product.price)}</span>
              ${product.oldPrice ? `<span class="pdp-old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
            </div>
            <div class="pdp-rating" aria-label="Rated ${product.rating} out of 5">
              <i data-lucide="star"></i>
              <span>${product.rating.toFixed(1)} (${product.reviewCount} reviews)</span>
            </div>
          </div>

          <p class="pdp-description">${product.description}</p>

          <div class="pdp-option-block">
            <div class="pdp-option-header">
              <span>Color</span>
              <span class="pdp-option-selected" id="pdp-color-label">${selectedColor}</span>
            </div>
            <div class="color-swatches">
              ${product.colors
                .map(
                  (col) => `
                <button
                  type="button"
                  class="color-swatch-btn ${col === selectedColor ? 'is-active' : ''}"
                  data-pdp-color="${col}"
                  aria-pressed="${col === selectedColor ? 'true' : 'false'}"
                >
                  <span class="color-dot" style="background-color:${COLOR_HEX[col] || '#C8C0B4'};"></span>
                  <span>${col}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="pdp-option-block">
            <div class="pdp-option-header">
              <span>Size</span>
              <span class="pdp-option-selected" id="pdp-size-label">${selectedSize}</span>
            </div>
            <div class="size-options">
              ${product.sizes
                .map(
                  (sz) => `
                <button
                  type="button"
                  class="size-btn ${sz === selectedSize ? 'is-active' : ''}"
                  data-pdp-size="${sz}"
                  aria-pressed="${sz === selectedSize ? 'true' : 'false'}"
                >
                  ${sz}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="pdp-buy-row">
            <div class="qty-stepper pdp-qty-stepper" aria-label="Quantity selector">
              <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">-</button>
              <span id="pdp-qty-val" class="tabular-nums">${quantity}</span>
              <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" id="pdp-add-cart" class="btn btn--primary">
              Add to Bag — ${formatCurrency(product.price * quantity)}
            </button>
            <button
              type="button"
              id="pdp-wishlist-btn"
              class="pdp-wishlist-toggle ${inWish ? 'is-active' : ''}"
              data-wishlist-id="${product.id}"
              aria-pressed="${inWish ? 'true' : 'false'}"
              aria-label="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}"
            >
              <i data-lucide="heart"></i>
            </button>
          </div>

          <div class="pdp-shipping-note">
            <i data-lucide="truck" style="width:16px;height:16px;flex-shrink:0;"></i>
            <span>Complimentary standard shipping on orders over $100 · Free 30-day returns.</span>
          </div>

          <div class="pdp-accordion">
            <div class="accordion-item is-open">
              <button type="button" class="accordion-trigger" aria-expanded="true">
                <span>Product Details</span>
                <i data-lucide="chevron-down"></i>
              </button>
              <div class="accordion-content">${product.details}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span>Materials &amp; Care</span>
                <i data-lucide="chevron-down"></i>
              </button>
              <div class="accordion-content">${product.materials}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span>Shipping &amp; 30-Day Returns</span>
                <i data-lucide="chevron-down"></i>
              </button>
              <div class="accordion-content">
                Orders placed before 2:00 PM ship the same business day. Enjoy complimentary standard shipping on orders over $100 and effortless returns within 30 days of delivery.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();

    // Gallery thumbnail switching
    rootEl.querySelectorAll('[data-pdp-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSlideIdx = Number(btn.getAttribute('data-pdp-slide'));
        renderPDP();
      });
    });

    // Zoom Lightbox
    const openLightbox = () => {
      const modal = document.getElementById('pdp-lightbox');
      const modalImg = document.getElementById('pdp-lightbox-img');
      if (modal && modalImg) {
        modalImg.src = activeSlide.src;
        modalImg.alt = activeSlide.alt;
        modalImg.style.setProperty('--focus-pos', activeSlide.focus.pos);
        modalImg.style.setProperty('--focus-scale', activeSlide.focus.scale);
        modalImg.style.setProperty('--focus-origin', activeSlide.focus.origin);
        modal.classList.add('is-open');
      }
    };

    const stage = document.getElementById('pdp-stage-trigger');
    const zoomBtn = document.getElementById('pdp-zoom-btn');
    if (stage) {
      stage.addEventListener('click', openLightbox);
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox();
        }
      });
    }
    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox();
      });
    }

    // Color selection
    rootEl.querySelectorAll('[data-pdp-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.getAttribute('data-pdp-color');
        renderPDP();
      });
    });

    // Size selection
    rootEl.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.getAttribute('data-pdp-size');
        renderPDP();
      });
    });

    // Quantity validation
    const decBtn = document.getElementById('pdp-qty-dec');
    const incBtn = document.getElementById('pdp-qty-inc');
    if (decBtn) {
      decBtn.addEventListener('click', () => {
        if (quantity > 1) {
          quantity -= 1;
          renderPDP();
        }
      });
    }
    if (incBtn) {
      incBtn.addEventListener('click', () => {
        if (quantity < 20) {
          quantity += 1;
          renderPDP();
        }
      });
    }

    // Add to Cart
    const addBtn = document.getElementById('pdp-add-cart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const res = addToCart(product.id, selectedColor, selectedSize, quantity);
        if (res) {
          openCartDrawer();
          if (showToast) {
            showToast(`Added ${quantity} × ${product.name} (${selectedColor}, ${selectedSize}) to bag.`);
          }
        }
      });
    }

    // Accordion
    rootEl.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const nextOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
    });
  }

  renderPDP();

  // Lightbox Close
  const lightbox = document.getElementById('pdp-lightbox');
  const lightboxClose = document.getElementById('pdp-lightbox-close');
  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('is-open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('is-open');
    });
  }

  // Related Products
  const relatedGrid = document.getElementById('related-products-grid');
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.id !== product.id)
      .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map(createProductCardHTML).join('');
    if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();
  }
}

export function bindProductCardActions(showToast) {
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wishlist-id]');
    if (wishBtn) {
      const id = wishBtn.getAttribute('data-wishlist-id');
      const added = toggleWishlist(id);
      const product = getProductById(id);
      if (showToast && product) {
        showToast(added ? `${product.name} saved to wishlist.` : `${product.name} removed from wishlist.`);
      }
      return;
    }

    const quickAddBtn = e.target.closest('[data-quick-add]');
    if (quickAddBtn) {
      const id = quickAddBtn.getAttribute('data-quick-add');
      const res = addToCart(id);
      if (res) {
        openCartDrawer();
        if (showToast) {
          showToast(`${res.product.name} (${res.color}, ${res.size}) added to your bag.`);
        }
      }
    }
  });
}
