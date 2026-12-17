import { PRODUCTS, formatCurrency } from './data.js';
import { addToCart, openCartDrawer } from './cart.js';

const WISHLIST_KEY = 'lumora_wishlist';

export function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  updateWishlistUI();
}

export function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

export function toggleWishlist(productId) {
  const list = getWishlist();
  const exists = list.includes(productId);
  const next = exists ? list.filter((id) => id !== productId) : [...list, productId];
  saveWishlist(next);
  return !exists;
}

export function removeFromWishlist(productId) {
  const next = getWishlist().filter((id) => id !== productId);
  saveWishlist(next);
}

export function updateWishlistCounters() {
  const count = getWishlist().length;
  document.querySelectorAll('.wishlist-count').forEach((el) => {
    el.textContent = String(count);
    el.classList.toggle('is-empty', count === 0);
  });

  document.querySelectorAll('[data-wishlist-id]').forEach((btn) => {
    const id = btn.getAttribute('data-wishlist-id');
    const active = isInWishlist(id);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
  });
}

export function renderWishlistPage(onToast) {
  const container = document.getElementById('wishlist-page-container');
  if (!container) return;

  const ids = getWishlist();
  const savedProducts = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  const countLabel = document.getElementById('wishlist-count-label');
  if (countLabel) {
    countLabel.textContent = `${savedProducts.length} ${savedProducts.length === 1 ? 'Saved Piece' : 'Saved Pieces'}`;
  }

  if (savedProducts.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your wishlist is empty</h3>
        <p>Save your favorite silhouettes while browsing to revisit them anytime.</p>
        <a href="/shop.html" class="btn btn--primary">Explore Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-grid">
      ${savedProducts
        .map((product) => {
          const focus = product.focus || { pos: 'center', scale: 1, origin: 'center' };
          return `
            <article class="product-card" data-product-id="${product.id}">
              <div class="product-card-media">
                <a href="/product.html?id=${product.id}" aria-label="${product.name}">
                  <div class="media-frame media-frame--4-3">
                    <div class="media-zoom-wrap">
                      <img
                        src="${product.image}"
                        alt="${product.name}"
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
                  class="product-wishlist-btn is-active"
                  data-wishlist-remove="${product.id}"
                  aria-label="Remove ${product.name} from wishlist"
                >
                  <i data-lucide="x"></i>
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
                <button
                  type="button"
                  class="btn btn--primary btn--sm btn--full"
                  style="margin-top:0.85rem;"
                  data-wishlist-move="${product.id}"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();

  container.querySelectorAll('[data-wishlist-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-wishlist-remove');
      removeFromWishlist(id);
      renderWishlistPage(onToast);
      if (onToast) onToast('Removed from wishlist.');
    });
  });

  container.querySelectorAll('[data-wishlist-move]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-wishlist-move');
      const added = addToCart(id);
      if (added) {
        openCartDrawer();
        if (onToast) onToast(`${added.product.name} added to your bag.`);
      }
    });
  });
}

export function updateWishlistUI() {
  updateWishlistCounters();
}
